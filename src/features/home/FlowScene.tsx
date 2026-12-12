import * as React from "react";

export default function FlowScene({ children }: { children?: React.ReactNode }) {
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

    const load = () => Promise.all([import("three"), import("../workshop/flow3d")]).then(([THREE, { createFlowScene }]) => {
      if (disposed) return;

      const width = mount.clientWidth || 640;
      const height = mount.clientHeight || 240;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x102635);
      const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 50);
      camera.position.set(-0.1, 0.5, 4.2);
      camera.lookAt(-0.25, -0.52, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.querySelector("svg")?.remove();
      mount.appendChild(renderer.domElement);

      const flow = createFlowScene(THREE);
      scene.add(flow.group);

      let tiltY = 0;
      const onMove = (event: MouseEvent) => {
        const rect = mount.getBoundingClientRect();
        tiltY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.22;
      };
      mount.addEventListener("mousemove", onMove);

      const clock = new THREE.Clock();
      let frameId = 0;
      const render = () => {
        const t = clock.getElapsedTime();
        flow.update(t);
        flow.group.rotation.y += (tiltY - flow.group.rotation.y) * 0.06;
        renderer.render(scene, camera);
      };
      const animate = () => {
        if (inView && !document.hidden) render();
        frameId = requestAnimationFrame(animate);
      };
      if (reduced) {
        flow.update(0.5);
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
        flow.dispose();
        renderer.dispose();
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      };
    }).catch(() => { /* keep the SVG diagram as the no-WebGL fallback */ });

    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const idleWindow = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let idleId = 0;
    let timeoutId = 0;
    if (!saveData) {
      if (typeof idleWindow.requestIdleCallback === "function") idleId = idleWindow.requestIdleCallback(load, { timeout: 5000 });
      else timeoutId = window.setTimeout(load, 1500);
    }

    return () => {
      disposed = true;
      observer.disconnect();
      if (idleId) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      teardown?.();
    };
  }, []);

  return <div ref={mountRef} className="folio-3d folio-flow-3d">{children}</div>;
}
