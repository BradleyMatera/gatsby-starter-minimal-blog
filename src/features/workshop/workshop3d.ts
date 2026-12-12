/* Workshop diorama — painterly NPR Three.js scene.
   Style rules: docs/art-direction/PRODUCTION-BIBLE.md §2–§6.
   - Toon shading via GradientMap ramps (per-material, not one flat shader)
   - Ink contours via inverted-hull outlines
   - Painted surfaces via procedural CanvasTexture strokes (directional, not noise)
   - Warm key + cyan emissive accents; cyan is literal light only */

import type * as THREE_NS from "three";
type T = typeof THREE_NS;

export interface WorkshopScene {
  group: THREE_NS.Group;
  update: (elapsed: number) => void;
  dispose: () => void;
}

/* ---------- palette (environment palette, bible §3) ---------- */
const INK = 0x1d2430;
const DESK_WOOD = "#8a6b4a";
const HOUSING = "#e3d9c4"; // warm enamel
const HOUSING_DARK = "#4a4f43";
const COPPER = "#b06a2a";
const PAPER = "#ece5d7";
const SCREEN = "#0d1a20";
const EMIT = 0x5fe3d0;
const AMBER = 0xffb46b;

/* ---------- procedural painted textures ---------- */

/** Directional stroke-noise — painterly tonal variation, not photographic grain. */
function paintedTexture(
  THREE: T,
  base: string,
  strokeLight: string,
  strokeDark: string,
  size = 256,
  strokes = 900,
  dir = 0.35, // primary stroke direction (radians-ish bias)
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

/** Terminal screen — live dashboard. The canvas is redrawn on a throttle
   inside update(): scrolling log rows, blinking cursor, walking chart. */
function screenTexture(THREE: T) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const rows: number[][] = Array.from({ length: 5 }, () =>
    Array.from({ length: 8 }, () => 6 + Math.random() * 22));
  let phase = 0;
  let wave: number[] = [140, 150, 144, 158, 149, 162, 152];

  const draw = (t: number) => {
    ctx.fillStyle = SCREEN;
    ctx.fillRect(0, 0, 256, 192);
    ctx.strokeStyle = "rgba(95,227,208,0.25)";
    ctx.lineWidth = 1;
    for (let y = 24; y < 192; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    // header bar
    ctx.fillStyle = "rgba(95,227,208,0.9)";
    ctx.fillRect(8, 8, 90, 8);
    ctx.fillStyle = "rgba(95,227,208,0.5)";
    ctx.fillRect(104, 8, 40, 8);
    // text rows — shift a row every few ticks to fake a scrolling log
    phase += 1;
    if (phase % 3 === 0) {
      rows.shift();
      rows.push(Array.from({ length: 8 }, () => 6 + Math.random() * 22));
    }
    rows.forEach((row, r) => {
      const y = 34 + r * 14;
      let x = 10;
      row.forEach(w => {
        if (x < 240) {
          ctx.fillStyle = `rgba(95,227,208,${0.25 + (w / 28) * 0.5})`;
          ctx.fillRect(x, y, Math.min(w, 240 - x), 5);
          x += w + 5;
        }
      });
    });
    // blinking block cursor on the last row
    if (Math.sin(t * 5.2) > -0.2) {
      ctx.fillStyle = "rgba(95,227,208,0.95)";
      const lastRowWidth = rows[rows.length - 1].reduce((a, w) => a + w + 5, 10);
      ctx.fillRect(Math.min(lastRowWidth, 236), 89, 9, 7);
    }
    // walking chart
    if (phase % 4 === 0) { wave = [...wave.slice(1), 140 + Math.random() * 24]; }
    ctx.strokeStyle = "rgba(255,180,107,0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(12, wave[0]);
    wave.forEach((y, i) => ctx.lineTo(12 + i * 34, y));
    ctx.stroke();
    // scanline vignette
    const grad = ctx.createLinearGradient(0, 0, 0, 192);
    grad.addColorStop(0, "rgba(0,0,0,0.15)");
    grad.addColorStop(0.5, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 192);
    tex.needsUpdate = true;
  };
  draw(0);
  return { tex, draw };
}

/** Paper tag face. */
function tagTexture(THREE: T) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = "#6b6249";
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, 116, 116);
  ctx.fillStyle = "#6b6249";
  ctx.font = "700 15px monospace";
  ctx.fillText("ORDERS", 24, 52);
  ctx.fillText("REPORT", 24, 76);
  ctx.beginPath(); ctx.arc(64, 22, 7, 0, Math.PI * 2); ctx.stroke(); // punched hole
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------- helpers ---------- */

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
  // Cheap "rounded" look: bevelled box via segments + vertex smoothing is overkill;
  // use a scaled extrude-free approach: BoxGeometry + outline does the silhouette work.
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

/* ---------- the diorama ---------- */

export function createWorkshopScene(THREE: T): WorkshopScene {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <G extends { dispose: () => void }>(g: G): G => { disposables.push(g); return g; };

  const ramp3 = track(toonRamp(THREE, [90, 150, 210, 255]));
  const rampSoft = track(toonRamp(THREE, [60, 120, 180, 235]));

  const deskTex = track(paintedTexture(THREE, DESK_WOOD, "#a5855f", "#5f4630", 256, 1100, 0.15));
  deskTex.repeat.set(2, 1);
  const enamelTex = track(paintedTexture(THREE, HOUSING, "#f4ecdc", "#b8ab8e", 256, 700, 1.2));
  const metalTex = track(paintedTexture(THREE, "#4f6a6a", "#6d8a8a", "#3a5050", 256, 800, 0.05));
  const paperTex = track(paintedTexture(THREE, PAPER, "#f7f2e6", "#c9bfa9", 128, 300, 1.5));

  const matDesk = track(new THREE.MeshToonMaterial({ map: deskTex, gradientMap: rampSoft }));
  const matEnamel = track(new THREE.MeshToonMaterial({ map: enamelTex, gradientMap: ramp3 }));
  const matMetal = track(new THREE.MeshToonMaterial({ map: metalTex, gradientMap: ramp3 }));
  const matCopper = track(new THREE.MeshToonMaterial({ color: COPPER, gradientMap: ramp3 }));
  const matDark = track(new THREE.MeshToonMaterial({ color: HOUSING_DARK, gradientMap: ramp3 }));
  const matPaper = track(new THREE.MeshToonMaterial({ map: paperTex, gradientMap: rampSoft }));

  const add = (mesh: THREE_NS.Mesh, parent: THREE_NS.Object3D = group, outlineScale = 0) => {
    parent.add(mesh);
    if (outlineScale > 0) {
      // Inverted-hull ink on a nearly-flat slab blacks its whole silhouette —
      // the outline rim balloons far beyond the surface. Only outline volumes.
      mesh.geometry.computeBoundingBox();
      const bb = mesh.geometry.boundingBox!;
      const thin = Math.min(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z) < 0.15;
      if (!thin) parent.add(inkOutline(THREE, mesh, outlineScale));
    }
    return mesh;
  };

  /* desk slab */
  const desk = add(new THREE.Mesh(track(roundedBox(THREE, 4.6, 0.22, 2.6, 0.06)), matDesk), group);
  desk.position.set(0, -1.05, 0);

  /* --- retro terminal ------------------------------------------------ */
  const terminal = new THREE.Group();
  const shell = add(new THREE.Mesh(track(roundedBox(THREE, 1.5, 1.15, 1.0, 0.09)), matEnamel), terminal, 1.02);
  shell.position.y = 0.05;
  // bezel + screen
  const bezel = add(new THREE.Mesh(track(roundedBox(THREE, 1.06, 0.82, 0.1, 0.04)), matDark), terminal, 1.02);
  bezel.position.set(0, 0.14, 0.5);
  const screenPaint = screenTexture(THREE);
  track(screenPaint.tex);
  const screen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.9, 0.66)),
    track(new THREE.MeshBasicMaterial({ map: screenPaint.tex })),
  );
  screen.position.set(0, 0.14, 0.56);
  terminal.add(screen);
  // screen glow
  const screenGlow = new THREE.PointLight(0x77e3d7, 2.2, 3.2, 1.8);
  screenGlow.position.set(0, 0.14, 0.85);
  terminal.add(screenGlow);
  // stand + base
  const neck = add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.16, 0.22, 0.22, 12)), matEnamel), terminal, 1.03);
  neck.position.set(0, -0.66, -0.05);
  const foot = add(new THREE.Mesh(track(roundedBox(THREE, 0.9, 0.12, 0.7, 0.04)), matEnamel), terminal, 1.02);
  foot.position.set(0, -0.78, -0.02);
  // power LED
  const ledMat = track(new THREE.MeshBasicMaterial({ color: EMIT }));
  const led = new THREE.Mesh(track(new THREE.SphereGeometry(0.035, 8, 8)), ledMat);
  led.position.set(0.58, -0.34, 0.51);
  terminal.add(led);
  // vents
  for (let i = 0; i < 5; i++) {
    const v = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.02, 0.6)), matDark);
    v.position.set(-0.72, 0.35 - i * 0.09, -0.1);
    terminal.add(v);
  }
  terminal.position.set(-0.85, -0.2, 0.15);
  terminal.rotation.y = 0.28;
  group.add(terminal);

  /* --- server stack --------------------------------------------------- */
  const stack = new THREE.Group();
  const leds: THREE_NS.Mesh[] = [];
  const rackYs = [0, 0.34, 0.68];
  rackYs.forEach((y, i) => {
    const unit = add(new THREE.Mesh(track(roundedBox(THREE, 1.15, 0.3, 0.85, 0.05)), matMetal), stack, 1.025);
    unit.position.y = y;
    // vent slots
    for (let s = 0; s < 6; s++) {
      const slot = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.14, 0.02)), matDark);
      slot.position.set(-0.44 + s * 0.11, y, 0.43);
      stack.add(slot);
    }
    // status LEDs
    for (let l = 0; l < 3; l++) {
      const m = new THREE.MeshBasicMaterial({ color: l === 2 && i === 1 ? AMBER : EMIT });
      disposables.push(m);
      const dot = new THREE.Mesh(track(new THREE.SphereGeometry(0.028, 8, 8)), m);
      dot.position.set(0.34 + l * 0.1, y, 0.44);
      stack.add(dot);
      leds.push(dot);
    }
  });
  // copper accent strip + feet
  const strip = add(new THREE.Mesh(track(new THREE.BoxGeometry(1.17, 0.05, 0.87)), matCopper), stack, 1.01);
  strip.position.y = 0.9;
  stack.position.set(0.95, -0.78, -0.25);
  stack.rotation.y = -0.22;
  group.add(stack);

  /* --- pendant lamp (warm key source, visible prop) ------------------- */
  const pendant = new THREE.Group();
  const cord = new THREE.Mesh(track(new THREE.CylinderGeometry(0.012, 0.012, 1.4, 6)), matDark);
  cord.position.y = 0.9;
  pendant.add(cord);
  const shade = add(new THREE.Mesh(track(new THREE.ConeGeometry(0.34, 0.3, 24, 1, true)), matCopper), pendant, 1.03);
  shade.position.y = 0.15;
  const bulb = new THREE.Mesh(track(new THREE.SphereGeometry(0.06, 10, 10)), track(new THREE.MeshBasicMaterial({ color: AMBER })));
  bulb.position.y = 0.02;
  pendant.add(bulb);
  const warm = new THREE.PointLight(0xffb46b, 9, 5.5, 1.9);
  warm.position.y = -0.05;
  pendant.add(warm);
  pendant.position.set(0.25, 1.7, 0.4);
  group.add(pendant);

  /* --- paper stack + hanging tag -------------------------------------- */
  const paper = add(new THREE.Mesh(track(roundedBox(THREE, 0.62, 0.09, 0.45, 0.02)), matPaper), group, 1.02);
  paper.position.set(-1.75, -0.9, 0.55);
  paper.rotation.y = 0.35;
  const mug = add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.12, 0.1, 0.24, 16)), matCopper), group, 1.03);
  mug.position.set(1.95, -0.82, 0.4);
  const handle = new THREE.Mesh(track(new THREE.TorusGeometry(0.08, 0.02, 8, 16, Math.PI)), matCopper);
  handle.position.set(2.07, -0.8, 0.4);
  handle.rotation.z = -Math.PI / 2;
  group.add(handle);

  const tagTex = track(tagTexture(THREE));
  const tag = new THREE.Group();
  const tagMesh = new THREE.Mesh(track(new THREE.PlaneGeometry(0.34, 0.34)), track(new THREE.MeshToonMaterial({ map: tagTex, side: THREE.DoubleSide, gradientMap: rampSoft })));
  tag.add(tagMesh);
  const tagCord = new THREE.Mesh(track(new THREE.CylinderGeometry(0.006, 0.006, 0.5, 4)), matDark);
  tagCord.position.y = 0.42;
  tag.add(tagCord);
  tag.position.set(-1.9, -0.1, 0.6);
  tag.rotation.y = 0.4;
  group.add(tag);

  /* --- backdrop wall (depth separation, dark sage panel) --------------- */
  const wallTex = track(paintedTexture(THREE, "#22302b", "#2e4038", "#17211d", 256, 800, 1.1));
  const wall = add(new THREE.Mesh(
    track(roundedBox(THREE, 5.6, 4.4, 0.16, 0.05)),
    track(new THREE.MeshToonMaterial({ map: wallTex, gradientMap: rampSoft })),
  ), group);
  wall.position.set(0, 0.1, -1.45);

  /* --- reference books + rolled blueprints ----------------------------- */
  const bookColors = [matCopper, matMetal, matPaper];
  bookColors.forEach((mat, i) => {
    const book = add(new THREE.Mesh(track(roundedBox(THREE, 0.52, 0.09, 0.38, 0.02)), mat), group, 1.025);
    book.position.set(-1.55 + (i % 2) * 0.04, -0.9 + i * 0.1, -0.55 - i * 0.02);
    book.rotation.y = 0.22 - i * 0.14;
  });
  // blueprint rolls leaning on the wall
  for (let i = 0; i < 2; i++) {
    const roll = add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.055, 0.055, 0.95, 10)), matPaper), group, 1.04);
    roll.position.set(1.7 + i * 0.16, -0.52, -0.85 - i * 0.05);
    roll.rotation.z = 0.22 - i * 0.3;
    roll.rotation.x = -0.12;
  }

  /* --- atmosphere: dust motes in the lamp cone + mug steam ------------- */
  const moteCount = 70;
  const moteGeo = track(new THREE.BufferGeometry());
  const motePos = new Float32Array(moteCount * 3);
  const moteSeed = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 2.4 + 0.25;
    motePos[i * 3 + 1] = Math.random() * 2.4 - 0.9;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 1.4 + 0.3;
    moteSeed[i] = Math.random() * Math.PI * 2;
  }
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const moteMat = track(new THREE.PointsMaterial({ color: 0xffd9ae, size: 0.022, transparent: true, opacity: 0.55, sizeAttenuation: true, depthWrite: false }));
  group.add(new THREE.Points(moteGeo, moteMat));

  const steamCount = 14;
  const steamGeo = track(new THREE.BufferGeometry());
  const steamPos = new Float32Array(steamCount * 3);
  for (let i = 0; i < steamCount; i++) {
    steamPos[i * 3] = 1.95;
    steamPos[i * 3 + 1] = -0.7 + Math.random() * 0.6;
    steamPos[i * 3 + 2] = 0.4;
  }
  steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPos, 3));
  const steamMat = track(new THREE.PointsMaterial({ color: 0xdde4dd, size: 0.05, transparent: true, opacity: 0.4, sizeAttenuation: true, depthWrite: false }));
  group.add(new THREE.Points(steamGeo, steamMat));

  /* --- lighting rig (bible §4) ---------------------------------------- */
  group.add(new THREE.HemisphereLight(0xd9e2dc, 0x2a2420, 0.85));
  const key = new THREE.DirectionalLight(0xffd9ae, 1.5);
  key.position.set(-3.5, 4.5, 3);
  group.add(key);
  const rim = new THREE.DirectionalLight(0x77e3d7, 0.5);
  rim.position.set(3, 1.5, -2.5);
  group.add(rim);

  /* --- animation ------------------------------------------------------ */
  let lastPaint = -1;
  const update = (t: number) => {
    // LED chase on the stack
    leds.forEach((dot, i) => {
      const m = dot.material as THREE_NS.MeshBasicMaterial;
      const on = Math.sin(t * 2.4 + i * 1.7) > -0.35;
      m.color.setHex(on ? (i === 5 ? AMBER : EMIT) : 0x1a2f2c);
    });
    // pendant sway + tag drift
    pendant.rotation.z = Math.sin(t * 0.7) * 0.035;
    tag.rotation.z = Math.sin(t * 0.9 + 1.2) * 0.06;
    // live terminal repaint (~8fps is enough for a painted screen)
    if (t - lastPaint > 0.12) {
      screenPaint.draw(t);
      lastPaint = t;
    }
    // screen shimmer
    screenGlow.intensity = 2.1 + Math.sin(t * 3.1) * 0.25 + Math.sin(t * 11.7) * 0.08;
    ledMat.color.setHex(Math.sin(t * 4.2) > 0 ? EMIT : 0x123832);
    // dust motes drift in the lamp cone
    const mp = moteGeo.attributes.position as THREE_NS.BufferAttribute;
    for (let i = 0; i < moteCount; i++) {
      const y = mp.getY(i) + 0.0011;
      mp.setY(i, y > 1.5 ? -0.9 : y);
      mp.setX(i, mp.getX(i) + Math.sin(t * 0.5 + moteSeed[i]) * 0.0011);
    }
    mp.needsUpdate = true;
    // mug steam rises and fades
    const sp = steamGeo.attributes.position as THREE_NS.BufferAttribute;
    for (let i = 0; i < steamCount; i++) {
      const y = sp.getY(i) + 0.0035 + i * 0.00012;
      sp.setY(i, y > -0.05 ? -0.7 : y);
      sp.setX(i, 1.95 + Math.sin(t * 1.4 + i) * 0.05);
    }
    sp.needsUpdate = true;
  };

  const dispose = () => disposables.forEach(d => d.dispose());

  return { group, update, dispose };
}
