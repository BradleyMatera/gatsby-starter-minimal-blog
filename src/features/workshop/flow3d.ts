/* Signal-flow diorama — painterly NPR Three.js scene.
   A workbench "packet line": an S3 bucket feeds a Lambda pylon which
   stores into a DynamoDB drum; occasional packets divert down a drop
   chute into an SQS dead-letter tray. Same idiom as workshop3d.ts:
   toon ramps, inverted-hull ink, painted canvas textures, emissive
   only where light is literal (packets, LEDs, the λ glyph). */

import type * as THREE_NS from "three";
type T = typeof THREE_NS;

export interface FlowScene {
  group: THREE_NS.Group;
  update: (elapsed: number) => void;
  dispose: () => void;
}

const INK = 0x1d2430;
const EMIT = 0x5fe3d0;
const AMBER = 0xffb46b;
const COPPER = "#b06a2a";
const ENAMEL = "#e3d9c4";
const HOUSING_DARK = "#4a4f43";
const METAL = "#4f6a6a";
const PLATE = "#102635"; // matches .folio-flow figure bg

/* ---------- procedural painted texture (same recipe as workshop3d) ---------- */
function paintedTexture(
  THREE: T,
  base: string,
  strokeLight: string,
  strokeDark: string,
  size = 256,
  strokes = 800,
  dir = 0.35,
) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < strokes; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 6 + Math.random() * 26;
    const ang = dir + (Math.random() - 0.5) * 0.9;
    ctx.strokeStyle = Math.random() < 0.5 ? strokeLight : strokeDark;
    ctx.globalAlpha = 0.05 + Math.random() * 0.1;
    ctx.lineWidth = 1 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Small punched label plate — mono text on ink, like a shelf tag. */
function labelTexture(THREE: T, text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 40;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = PLATE;
  ctx.fillRect(0, 0, 128, 40);
  ctx.strokeStyle = "rgba(95,227,208,0.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(3, 3, 122, 34);
  ctx.fillStyle = "#bfe9e0";
  ctx.font = "600 18px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 64, 21);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Lambda glyph plate — emissive λ on dark glass. */
function lambdaTexture(THREE: T) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#0d1a20";
  ctx.fillRect(0, 0, 96, 96);
  ctx.strokeStyle = "rgba(95,227,208,0.35)";
  ctx.strokeRect(5, 5, 86, 86);
  ctx.fillStyle = "rgba(95,227,208,0.95)";
  ctx.font = "700 56px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("λ", 48, 52);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function toonRamp(THREE: T, steps: number[]) {
  const data = new Uint8Array(steps.flatMap(v => [v, v, v, 255]));
  const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  tex.needsUpdate = true;
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  return tex;
}

function inkOutline(THREE: T, mesh: THREE_NS.Mesh, scale = 1.035, opacity = 0.85) {
  const mat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide, transparent: true, opacity });
  const outline = new THREE.Mesh(mesh.geometry, mat);
  outline.scale.setScalar(scale);
  outline.position.copy(mesh.position);
  outline.rotation.copy(mesh.rotation);
  return outline;
}

function roundedBox(THREE: T, w: number, h: number, d: number, r = 0.04, seg = 3) {
  const geo = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const pos = geo.attributes.position;
  const half = new THREE.Vector3(w / 2 - r, h / 2 - r, d / 2 - r);
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const inner = new THREE.Vector3(
      Math.max(-half.x, Math.min(half.x, v.x)),
      Math.max(-half.y, Math.min(half.y, v.y)),
      Math.max(-half.z, Math.min(half.z, v.z)),
    );
    const delta = v.clone().sub(inner);
    if (delta.lengthSq() > 0) pos.setXYZ(i, inner.x + delta.x * (r / delta.length()), inner.y + delta.y * (r / delta.length()), inner.z + delta.z * (r / delta.length()));
  }
  geo.computeVertexNormals();
  return geo;
}

/* ---------- the flow diorama ---------- */

export function createFlowScene(THREE: T): FlowScene {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <G extends { dispose: () => void }>(g: G): G => { disposables.push(g); return g; };

  const ramp3 = track(toonRamp(THREE, [90, 150, 210, 255]));
  const rampSoft = track(toonRamp(THREE, [60, 120, 180, 235]));

  const metalTex = track(paintedTexture(THREE, METAL, "#6d8a8a", "#3a5050", 256, 800, 0.05));
  const enamelTex = track(paintedTexture(THREE, ENAMEL, "#f4ecdc", "#b8ab8e", 256, 700, 1.2));
  const wallTex = track(paintedTexture(THREE, "#12293a", "#1b3a4d", "#0a1b28", 256, 900, 1.0));

  const matMetal = track(new THREE.MeshToonMaterial({ map: metalTex, gradientMap: ramp3 }));
  const matEnamel = track(new THREE.MeshToonMaterial({ map: enamelTex, gradientMap: ramp3 }));
  const matCopper = track(new THREE.MeshToonMaterial({ color: COPPER, gradientMap: ramp3 }));
  const matDark = track(new THREE.MeshToonMaterial({ color: HOUSING_DARK, gradientMap: ramp3 }));
  const matWall = track(new THREE.MeshToonMaterial({ map: wallTex, gradientMap: rampSoft }));
  const matEmit = track(new THREE.MeshBasicMaterial({ color: EMIT }));
  const matAmber = track(new THREE.MeshBasicMaterial({ color: AMBER }));

  const add = (mesh: THREE_NS.Mesh, parent: THREE_NS.Object3D = group, outlineScale = 0) => {
    parent.add(mesh);
    if (outlineScale > 0) {
      mesh.geometry.computeBoundingBox();
      const bb = mesh.geometry.boundingBox!;
      const thin = Math.min(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z) < 0.15;
      if (!thin) parent.add(inkOutline(THREE, mesh, outlineScale));
    }
    return mesh;
  };

  /* --- backdrop plate + bench rail -------------------------------------- */
  const wall = add(new THREE.Mesh(track(roundedBox(THREE, 7.6, 2.6, 0.14, 0.05)), matWall), group);
  wall.position.set(0, 0.15, -0.75);
  const bench = add(new THREE.Mesh(track(roundedBox(THREE, 7.4, 0.16, 1.1, 0.05)), matDark), group);
  bench.position.set(0, -0.82, 0);

  /* --- node: S3 bucket --------------------------------------------------- */
  const s3 = new THREE.Group();
  const bucket = add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.3, 0.21, 0.5, 18, 1, true)), matMetal), s3, 1.03);
  bucket.position.y = 0.25;
  const rim = add(new THREE.Mesh(track(new THREE.TorusGeometry(0.3, 0.028, 8, 24)), matCopper), s3, 1.06);
  rim.position.y = 0.5;
  rim.rotation.x = Math.PI / 2;
  const bottom = new THREE.Mesh(track(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 18)), matMetal);
  bottom.position.y = 0.01;
  s3.add(bottom);
  // feeder chute mouth pointing right
  const chute = add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.06, 0.09, 0.5, 10)), matCopper), s3, 1.04);
  chute.position.set(0.42, 0.18, 0);
  chute.rotation.z = Math.PI / 2 - 0.25;
  s3.position.set(-2.9, -0.74, 0);
  group.add(s3);

  /* --- node: Lambda pylon ------------------------------------------------ */
  const lambda = new THREE.Group();
  const pylon = add(new THREE.Mesh(track(roundedBox(THREE, 0.55, 0.85, 0.4, 0.06)), matEnamel), lambda, 1.025);
  pylon.position.y = 0.1;
  const glyphTex = track(lambdaTexture(THREE));
  const glyph = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.34, 0.34)),
    track(new THREE.MeshBasicMaterial({ map: glyphTex })),
  );
  glyph.position.set(0, 0.18, 0.21);
  lambda.add(glyph);
  const glyphGlow = new THREE.PointLight(0x77e3d7, 1.6, 1.8, 1.9);
  glyphGlow.position.set(0, 0.2, 0.4);
  lambda.add(glyphGlow);
  // piston that fires when a packet arrives
  const piston = add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.09, 0.11, 0.22, 12)), matCopper), lambda, 1.04);
  piston.position.set(0, 0.62, 0);
  lambda.position.set(-0.85, -0.74, 0);
  group.add(lambda);

  /* --- node: DynamoDB drum ------------------------------------------------ */
  const dynamo = new THREE.Group();
  const discYs = [0, 0.16, 0.32];
  discYs.forEach((y, i) => {
    const disc = add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.34, 0.34, 0.13, 24)), i === 2 ? matCopper : matMetal), dynamo, 1.025);
    disc.position.y = y + 0.08;
  });
  const dynLedMat = track(new THREE.MeshBasicMaterial({ color: EMIT }));
  const dynLed = new THREE.Mesh(track(new THREE.SphereGeometry(0.032, 8, 8)), dynLedMat);
  dynLed.position.set(0.2, 0.52, 0.3);
  dynamo.add(dynLed);
  dynamo.position.set(1.75, -0.74, 0);
  group.add(dynamo);

  /* --- node: SQS dead-letter tray ------------------------------------------ */
  const sqs = new THREE.Group();
  const tray = add(new THREE.Mesh(track(roundedBox(THREE, 0.66, 0.16, 0.5, 0.03)), matCopper), sqs, 1.02);
  tray.position.y = 0.05;
  // raised tray walls
  [-0.3, 0.3].forEach(x => {
    const side = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.18, 0.5)), matCopper);
    side.position.set(x, 0.18, 0);
    sqs.add(side);
  });
  const sqsLedMat = track(new THREE.MeshBasicMaterial({ color: AMBER }));
  const sqsLed = new THREE.Mesh(track(new THREE.SphereGeometry(0.03, 8, 8)), sqsLedMat);
  sqsLed.position.set(0, 0.24, 0.28);
  sqs.add(sqsLed);
  sqs.position.set(0.55, -0.74, 0.36);
  group.add(sqs);

  /* --- conduit rails ------------------------------------------------------ */
  const railMat = matDark;
  const mkRail = (x1: number, x2: number, y: number, z = 0) => {
    const len = x2 - x1;
    const rail = new THREE.Mesh(track(new THREE.CylinderGeometry(0.022, 0.022, len, 8)), railMat);
    rail.rotation.z = Math.PI / 2;
    rail.position.set((x1 + x2) / 2, y, z);
    group.add(rail);
    [-0.09, 0.09].forEach(dz => {
      const par = new THREE.Mesh(track(new THREE.CylinderGeometry(0.022, 0.022, len, 8)), railMat);
      par.rotation.z = Math.PI / 2;
      par.position.set((x1 + x2) / 2, y - 0.07, dz * 0.5);
      group.add(par);
    });
  };
  mkRail(-2.45, -1.15, -0.5);   // S3 → Lambda
  mkRail(-0.55, 1.4, -0.5);     // Lambda → Dynamo
  // drop chute to SQS tray — curved pipe
  const dropCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.25, -0.52, 0),
    new THREE.Vector3(0.42, -0.58, 0.18),
    new THREE.Vector3(0.55, -0.64, 0.34),
  ]);
  const dropTube = new THREE.Mesh(track(new THREE.TubeGeometry(dropCurve, 16, 0.03, 8)), matCopper);
  group.add(dropTube);

  /* --- shelf labels ------------------------------------------------------- */
  const mkLabel = (text: string, x: number, y: number, z: number) => {
    const tex = track(labelTexture(THREE, text));
    const plate = new THREE.Mesh(
      track(new THREE.PlaneGeometry(0.56, 0.175)),
      track(new THREE.MeshBasicMaterial({ map: tex })),
    );
    plate.position.set(x, y, z);
    group.add(plate);
    return plate;
  };
  mkLabel("S3", -2.9, -0.42, 0.42);
  mkLabel("LAMBDA", -0.85, -0.42, 0.42);
  mkLabel("DYNAMODB", 1.75, -0.42, 0.42);
  mkLabel("SQS", 0.55, -0.4, 0.66);

  /* --- packets ------------------------------------------------------------ */
  // u in [0,1] across the whole trip; u<0.5 rides S3→Lambda, else Lambda→Dynamo.
  // Every 4th packet is "failed": amber, takes the drop chute to the tray.
  type Packet = { mesh: THREE_NS.Mesh; offset: number; fail: boolean };
  const packets: Packet[] = [];
  const packetGeo = track(new THREE.SphereGeometry(0.068, 10, 10));
  for (let i = 0; i < 4; i++) {
    const fail = i === 3;
    const m = new THREE.Mesh(packetGeo, fail ? matAmber : matEmit);
    group.add(m);
    packets.push({ mesh: m, offset: i * 0.28, fail });
  }
  const glow = new THREE.PointLight(0x77e3d7, 1.4, 1.6, 2);
  group.add(glow);

  const posOnPath = (u: number, fail: boolean, out: THREE_NS.Vector3) => {
    if (u < 0.5) {
      // S3 mouth → Lambda face
      const k = u / 0.5;
      out.set(-2.42 + k * 1.24, -0.5 + Math.sin(k * Math.PI) * 0.06, 0);
    } else if (!fail) {
      // Lambda → Dynamo
      const k = (u - 0.5) / 0.5;
      out.set(-0.58 + k * 2.0, -0.5 + Math.sin(k * Math.PI) * 0.05, 0);
    } else {
      // Lambda → drop chute → SQS tray
      const k = Math.min((u - 0.5) / 0.42, 1);
      const mid = new THREE.Vector3(-0.58 + Math.min(k, 0.45) / 0.45 * 0.83, -0.5, 0);
      if (k < 0.45) out.copy(mid);
      else {
        const dk = (k - 0.45) / 0.55;
        dropCurve.getPoint(dk, out);
        out.y -= dk * 0.02;
      }
    }
    return out;
  };

  /* --- lighting rig -------------------------------------------------------- */
  group.add(new THREE.HemisphereLight(0xd9e2dc, 0x1c2624, 0.8));
  const key = new THREE.DirectionalLight(0xffd9ae, 1.35);
  key.position.set(-3, 4, 3.5);
  group.add(key);
  const rimLight = new THREE.DirectionalLight(0x77e3d7, 0.45);
  rimLight.position.set(3, 1.2, -2);
  group.add(rimLight);

  /* --- animation ----------------------------------------------------------- */
  const tmp = new THREE.Vector3();
  let pistonT = -10;
  let dynHit = -10;
  let trayHit = -10;
  const update = (t: number) => {
    packets.forEach((p, i) => {
      const speed = 0.16;
      const span = p.fail ? 0.92 : 1;
      const u = ((t * speed + p.offset) % 1) / 1 * (span / 1);
      posOnPath(u, p.fail, tmp);
      p.mesh.position.copy(tmp);
      // hop into the tray at the end of a failed run
      if (p.fail && u > 0.9) p.mesh.scale.setScalar(Math.max(0.25, 1 - (u - 0.9) * 8));
      else p.mesh.scale.setScalar(1);
      // node hits
      if (u > 0.48 && u < 0.52 && i === 0) pistonT = t;
      if (!p.fail && u > 0.97 && u < 1) dynHit = t;
      if (p.fail && u > 0.88) trayHit = t;
      if (i === 0) glow.position.copy(tmp).z += 0.15;
    });
    // Lambda piston dip + glyph flash on packet arrival
    const dp = Math.max(0, 1 - (t - pistonT) * 4);
    piston.position.y = 0.62 - Math.sin(Math.min(dp, 1) * Math.PI) * 0.09;
    glyphGlow.intensity = 1.4 + dp * 2.6 + Math.sin(t * 3.3) * 0.15;
    // Dynamo LED pulse on store
    const dd = Math.max(0, 1 - (t - dynHit) * 3);
    dynLedMat.color.setHex(dd > 0.4 ? EMIT : (Math.sin(t * 4.5) > 0.3 ? EMIT : 0x16342f));
    // SQS tray LED blinks amber briefly after a drop
    const dt = Math.max(0, 1 - (t - trayHit) * 2);
    sqsLedMat.color.setHex(dt > 0.3 ? AMBER : 0x2e2016);
    // bucket wobble — packets tip out of the chute
    s3.rotation.z = Math.sin(t * 0.8) * 0.012;
  };

  const dispose = () => disposables.forEach(d => d.dispose());
  return { group, update, dispose };
}
