import * as React from "react";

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

    const load = () => Promise.all([import("three"), import("../workshop/workshop3d")]).then(([THREE, { createWorkshopScene }]) => {
      if (disposed) return;

      const width = mount.clientWidth || 640;
      const height = mount.clientHeight || 420;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x14181f);
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
      camera.position.set(0.15, 0.75, 4.9);
      camera.lookAt(0, -0.25, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.querySelector("img")?.remove();
      mount.appendChild(renderer.domElement);

      const workshop = createWorkshopScene(THREE);
      scene.add(workshop.group);

      let tiltX = 0;
      let tiltY = 0;
      const onMove = (event: MouseEvent) => {
        const rect = mount.getBoundingClientRect();
        tiltY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
        tiltX = ((event.clientY - rect.top) / rect.height - 0.5) * 0.3;
      };
      mount.addEventListener("mousemove", onMove);

      const clock = new THREE.Clock();
      let frameId = 0;
      const render = () => {
        const t = clock.getElapsedTime();
        workshop.update(t);
        workshop.group.rotation.y += (tiltY * 0.55 - workshop.group.rotation.y) * 0.05;
        workshop.group.rotation.x += (tiltX * 0.3 - workshop.group.rotation.x) * 0.05;
        renderer.render(scene, camera);
      };
      const animate = () => {
        if (inView && !document.hidden) render();
        frameId = requestAnimationFrame(animate);
      };
      if (reduced) {
        workshop.update(0);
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
        workshop.dispose();
        renderer.dispose();
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      };
    }).catch(() => { /* keep the still plate as the no-WebGL fallback */ });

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

  return (
    <div ref={mountRef} className="folio-3d" aria-hidden="true">
      <img src="/art/workbench-still.webp" alt="" width="746" height="510" loading="lazy" decoding="async" />
    </div>
  );
}
