import * as React from "react";

const NODES: [number, number, number][] = [
  [-1.6, 0.15, 0],
  [-0.35, 0.55, 0.35],
  [1.1, 0.2, -0.2],
  [0.45, -0.75, 0.15],
];
const EDGES: [number, number][] = [[0, 1], [1, 2], [1, 3]];

export default function FolioScene() {
  const mountRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let disposed = false;
    let teardown: (() => void) | undefined;
    let inView = false;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(entries => {
      inView = entries[0]?.isIntersecting ?? false;
    }, { threshold: 0.05 });
    observer.observe(mount);

    import("three").then(THREE => {
      if (disposed) return;

      const width = mount.clientWidth || 320;
      const height = mount.clientHeight || 220;
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "#4a7c3a";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
      camera.position.set(0, 0.15, 4.4);
      camera.lookAt(0, 0, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const nodeMaterial = new THREE.MeshStandardMaterial({ color: new THREE.Color(accent), roughness: 0.4, metalness: 0.15, flatShading: true });
      const nodeGeometry = new THREE.IcosahedronGeometry(0.16, 0);
      NODES.forEach(pos => {
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        node.position.set(...pos);
        group.add(node);
      });

      const lineMaterial = new THREE.LineBasicMaterial({ color: new THREE.Color(accent), transparent: true, opacity: 0.55 });
      EDGES.forEach(([a, b]) => {
        const points = [new THREE.Vector3(...NODES[a]), new THREE.Vector3(...NODES[b])];
        group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMaterial));
      });

      const shellGeometry = new THREE.IcosahedronGeometry(1.55, 1);
      const shell = new THREE.Mesh(shellGeometry, new THREE.MeshBasicMaterial({ color: 0x888888, wireframe: true, transparent: true, opacity: 0.12 }));
      group.add(shell);

      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 1.1);
      key.position.set(3, 4, 5);
      scene.add(key);

      let tiltX = 0;
      let tiltY = 0;
      const onMove = (event: MouseEvent) => {
        const rect = mount.getBoundingClientRect();
        tiltY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.9;
        tiltX = ((event.clientY - rect.top) / rect.height - 0.5) * 0.7;
      };
      mount.addEventListener("mousemove", onMove);

      let frameId = 0;
      const render = () => {
        group.rotation.y += (tiltY - group.rotation.y) * 0.04 + 0.0035;
        group.rotation.x += (tiltX - group.rotation.x) * 0.04;
        renderer.render(scene, camera);
      };
      const animate = () => {
        if (inView && !document.hidden) render();
        frameId = requestAnimationFrame(animate);
      };
      if (reduced) {
        renderer.render(scene, camera);
      } else {
        animate();
      }

      const onResize = () => {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reduced) renderer.render(scene, camera);
      };
      window.addEventListener("resize", onResize);

      teardown = () => {
        cancelAnimationFrame(frameId);
        mount.removeEventListener("mousemove", onMove);
        window.removeEventListener("resize", onResize);
        nodeGeometry.dispose();
        shellGeometry.dispose();
        nodeMaterial.dispose();
        lineMaterial.dispose();
        renderer.dispose();
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      };
    }).catch(() => {});

    return () => {
      disposed = true;
      observer.disconnect();
      teardown?.();
    };
  }, []);

  return <div ref={mountRef} className="folio-3d" aria-hidden="true" />;
}
