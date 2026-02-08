"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useRef, useState } from "react";

type ThreeWindow = Window & { THREE?: any };
type HeroMode = "fallback" | "three";
type ThreeLike = any;

export default function HeroThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<HeroMode>("fallback");

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return;
    }

    let cancelled = false;

    const isThreeLike = (candidate: any) =>
      Boolean(candidate?.Scene && candidate?.WebGLRenderer);

    const waitForGlobal = async (timeoutMs = 2500) => {
      const endAt = Date.now() + timeoutMs;

      while (!(window as ThreeWindow).THREE && Date.now() < endAt && !cancelled) {
        await new Promise((resolve) => window.setTimeout(resolve, 50));
      }

      const maybeThree = (window as ThreeWindow).THREE;
      return isThreeLike(maybeThree) ? maybeThree : null;
    };

    const withTimeout = async <T,>(promise: Promise<T>, timeoutMs: number) => {
      return await Promise.race([
        promise,
        new Promise<null>((resolve) => window.setTimeout(() => resolve(null), timeoutMs)),
      ]);
    };

    const loadScript = async (src: string, timeoutMs = 12000) => {
      const existing = document.querySelector<HTMLScriptElement>(
        `script[data-three-src="${src}"]`,
      );

      if (existing) {
        if (existing.getAttribute("data-loaded") === "true") {
          return;
        }

        await withTimeout(
          new Promise<void>((resolve, reject) => {
            existing.addEventListener("load", () => resolve(), { once: true });
            existing.addEventListener("error", () => reject(), { once: true });
          }),
          timeoutMs,
        );
        return;
      }

      await withTimeout(
        new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = src;
          script.async = true;
          script.defer = true;
          script.dataset.threeSrc = src;
          script.onload = () => {
            script.setAttribute("data-loaded", "true");
            resolve();
          };
          script.onerror = () => reject();
          document.head.appendChild(script);
        }),
        timeoutMs,
      );
    };

    const loadThreeModule = async (
      src: string,
      timeoutMs = 12000,
    ): Promise<ThreeLike | null> => {
      try {
        const imported = await withTimeout(
          import(
            /* webpackIgnore: true */
            src
          ).then((module) => module.default ?? module),
          timeoutMs,
        );

        return isThreeLike(imported) ? imported : null;
      } catch {
        return null;
      }
    };

    const ensureThree = async () => {
      const fromGlobal = await waitForGlobal(1200);
      if (fromGlobal) {
        return fromGlobal;
      }

      const moduleCandidates = [
        "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.min.js",
        "https://unpkg.com/three@0.161.0/build/three.module.js",
      ];

      for (const url of moduleCandidates) {
        const loaded = await loadThreeModule(url, 12000);
        if (loaded) {
          return loaded;
        }
      }

      const scriptCandidates = [
        "https://cdnjs.cloudflare.com/ajax/libs/three.js/r161/three.min.js",
        "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.min.js",
        "https://unpkg.com/three@0.161.0/build/three.min.js",
      ];

      for (const url of scriptCandidates) {
        try {
          await loadScript(url, 12000);
        } catch {
          continue;
        }

        const fromScript = await waitForGlobal(3000);
        if (fromScript) {
          return fromScript;
        }
      }

      return null;
    };

    const initThree = (THREE: ThreeLike) => {
      try {
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x081223, 0.06);

        const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
        camera.position.set(0, 0.2, 8.2);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.domElement.className = "hero-three-canvas";
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0x97bcff, 0.58));

        const coolLight = new THREE.PointLight(0x63e7ff, 20, 28, 2);
        coolLight.position.set(3.3, 2.5, 4.5);
        scene.add(coolLight);

        const warmLight = new THREE.PointLight(0xffab74, 16, 28, 2);
        warmLight.position.set(-3.2, -2, 4.2);
        scene.add(warmLight);

        const coreGroup = new THREE.Group();
        scene.add(coreGroup);

        const core = new THREE.Mesh(
          new THREE.TorusKnotGeometry(1.28, 0.35, 220, 30, 2, 3),
          new THREE.MeshPhysicalMaterial({
            color: 0x76e8ff,
            roughness: 0.1,
            metalness: 0.42,
            transmission: 0.18,
            thickness: 0.28,
            emissive: 0x11253e,
            emissiveIntensity: 1.1,
          }),
        );
        coreGroup.add(core);

        const wireShell = new THREE.Mesh(
          new THREE.IcosahedronGeometry(2.12, 1),
          new THREE.MeshBasicMaterial({
            color: 0xaed7ff,
            wireframe: true,
            transparent: true,
            opacity: 0.26,
          }),
        );
        coreGroup.add(wireShell);

        const orbit = new THREE.Mesh(
          new THREE.TorusGeometry(2.48, 0.03, 16, 240),
          new THREE.MeshBasicMaterial({
            color: 0xffc7a0,
            transparent: true,
            opacity: 0.45,
          }),
        );
        orbit.rotation.x = Math.PI / 2.45;
        coreGroup.add(orbit);

        const dustGeometry = new THREE.BufferGeometry();
        const dustCount = 800;
        const positions = new Float32Array(dustCount * 3);

        for (let i = 0; i < dustCount * 3; i += 3) {
          const radius = 3 + Math.random() * 7;
          const angle = Math.random() * Math.PI * 2;
          positions[i] = Math.cos(angle) * radius;
          positions[i + 1] = (Math.random() - 0.5) * 5.4;
          positions[i + 2] = Math.sin(angle) * radius;
        }

        dustGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

        const dust = new THREE.Points(
          dustGeometry,
          new THREE.PointsMaterial({
            color: 0xe2f5ff,
            size: 0.02,
            transparent: true,
            opacity: 0.72,
          }),
        );
        scene.add(dust);

        let pointerX = 0;
        let pointerY = 0;

        const onPointerMove = (event: PointerEvent) => {
          const viewportX = event.clientX / window.innerWidth;
          const viewportY = event.clientY / window.innerHeight;
          pointerX = (viewportX - 0.5) * 2;
          pointerY = (viewportY - 0.5) * 2;
        };

        const setSize = () => {
          const width = mount.clientWidth;
          const height = mount.clientHeight;
          if (!width || !height) {
            return;
          }

          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };

        const resizeObserver = new ResizeObserver(setSize);
        resizeObserver.observe(mount);
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        setSize();

        const clock = new THREE.Clock();
        let frame = 0;

        const render = () => {
          const elapsed = clock.getElapsedTime();

          core.rotation.x = elapsed * 0.28;
          core.rotation.y = elapsed * 0.36;
          wireShell.rotation.y = -elapsed * 0.16;
          wireShell.rotation.x = elapsed * 0.12;
          orbit.rotation.z = elapsed * 0.34;
          dust.rotation.y = elapsed * 0.05;

          camera.position.x += (pointerX * 0.75 - camera.position.x) * 0.04;
          camera.position.y += (-pointerY * 0.52 - camera.position.y) * 0.04;
          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
          frame = window.requestAnimationFrame(render);
        };

        render();

        return () => {
          window.cancelAnimationFrame(frame);
          resizeObserver.disconnect();
          window.removeEventListener("pointermove", onPointerMove);

          scene.traverse((object: any) => {
            if (object.geometry) {
              object.geometry.dispose();
            }
            if (object.material) {
              if (Array.isArray(object.material)) {
                object.material.forEach((material: any) => material.dispose());
              } else {
                object.material.dispose();
              }
            }
          });

          renderer.dispose();
          if (mount.contains(renderer.domElement)) {
            mount.removeChild(renderer.domElement);
          }
        };
      } catch {
        return undefined;
      }
    };

    const createFallbackCanvas = () => {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) {
        return undefined;
      }

      canvas.className = "hero-fallback-canvas";
      mount.appendChild(canvas);

      let width = 0;
      let height = 0;
      let dpr = 1;
      let pointerX = 0;
      let pointerY = 0;

      const stars = Array.from({ length: 90 }, () => ({
        x: Math.random(),
        y: Math.random(),
        size: 0.4 + Math.random() * 1.8,
        twinkle: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.7,
      }));

      const setSize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = mount.clientWidth;
        height = mount.clientHeight;
        if (!width || !height) {
          return;
        }

        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const onPointerMove = (event: PointerEvent) => {
        pointerX = event.clientX / window.innerWidth - 0.5;
        pointerY = event.clientY / window.innerHeight - 0.5;
      };

      const resizeObserver = new ResizeObserver(setSize);
      resizeObserver.observe(mount);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      setSize();

      const start = performance.now();
      let frame = 0;

      const drawGlow = (
        x: number,
        y: number,
        radius: number,
        inner: string,
        outer: string,
      ) => {
        const gradient = context.createRadialGradient(x, y, radius * 0.15, x, y, radius);
        gradient.addColorStop(0, inner);
        gradient.addColorStop(1, outer);
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      };

      const drawPolygon = (x: number, y: number, radius: number, sides: number, phase: number) => {
        context.beginPath();
        for (let i = 0; i <= sides; i += 1) {
          const angle = phase + (i / sides) * Math.PI * 2;
          const px = x + Math.cos(angle) * radius;
          const py = y + Math.sin(angle) * radius * 0.62;
          if (i === 0) {
            context.moveTo(px, py);
          } else {
            context.lineTo(px, py);
          }
        }
        context.stroke();
      };

      const renderFallback = () => {
        const elapsed = (performance.now() - start) / 1000;

        context.clearRect(0, 0, width, height);

        const bgGradient = context.createLinearGradient(0, 0, width, height);
        bgGradient.addColorStop(0, "rgba(12, 26, 48, 0.9)");
        bgGradient.addColorStop(1, "rgba(18, 35, 65, 0.92)");
        context.fillStyle = bgGradient;
        context.fillRect(0, 0, width, height);

        const shiftX = pointerX * 28;
        const shiftY = pointerY * 24;

        drawGlow(
          width * 0.28 + Math.sin(elapsed * 0.7) * 18 + shiftX,
          height * 0.3 + Math.cos(elapsed * 0.9) * 16 + shiftY,
          width * 0.24,
          "rgba(110, 225, 255, 0.3)",
          "rgba(110, 225, 255, 0)",
        );

        drawGlow(
          width * 0.74 + Math.cos(elapsed * 0.55) * 22 - shiftX,
          height * 0.66 + Math.sin(elapsed * 0.8) * 20 - shiftY,
          width * 0.26,
          "rgba(255, 187, 136, 0.24)",
          "rgba(255, 187, 136, 0)",
        );

        context.strokeStyle = "rgba(170, 212, 255, 0.42)";
        context.lineWidth = 1.2;
        drawPolygon(
          width * 0.62 - shiftX * 0.25,
          height * 0.46 - shiftY * 0.25,
          width * 0.1,
          6,
          elapsed * 0.8,
        );
        drawPolygon(
          width * 0.62 - shiftX * 0.18,
          height * 0.46 - shiftY * 0.2,
          width * 0.15,
          6,
          -elapsed * 0.5,
        );

        context.globalCompositeOperation = "lighter";
        stars.forEach((star, index) => {
          const twinkle = 0.45 + 0.55 * Math.sin(elapsed * star.speed + star.twinkle + index);
          context.fillStyle = `rgba(226, 244, 255, ${0.14 + twinkle * 0.5})`;
          context.beginPath();
          context.arc(
            star.x * width + Math.sin(elapsed * 0.22 + index) * 2,
            star.y * height + Math.cos(elapsed * 0.19 + index) * 2,
            star.size,
            0,
            Math.PI * 2,
          );
          context.fill();
        });
        context.globalCompositeOperation = "source-over";

        context.strokeStyle = "rgba(170, 212, 255, 0.18)";
        context.lineWidth = 1;
        for (let ring = 0; ring < 3; ring += 1) {
          const radius = width * (0.14 + ring * 0.08);
          context.beginPath();
          context.ellipse(
            width * 0.63 - shiftX * 0.35,
            height * 0.46 - shiftY * 0.35,
            radius,
            radius * 0.5,
            elapsed * (0.15 + ring * 0.1),
            0,
            Math.PI * 2,
          );
          context.stroke();
        }

        frame = window.requestAnimationFrame(renderFallback);
      };

      renderFallback();

      return () => {
        window.cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        if (mount.contains(canvas)) {
          mount.removeChild(canvas);
        }
      };
    };

    const fallbackCleanup = createFallbackCanvas();
    let threeCleanup: (() => void) | undefined;

    ensureThree().then((THREE) => {
      if (!THREE || cancelled) {
        return;
      }

      const teardown = initThree(THREE);

      if (cancelled) {
        teardown?.();
        return;
      }

      if (!teardown) {
        return;
      }

      threeCleanup = teardown;
      setMode("three");
      fallbackCleanup?.();
    });

    return () => {
      cancelled = true;
      threeCleanup?.();
      fallbackCleanup?.();
    };
  }, []);

  return (
    <div className={`hero-three-wrap is-${mode}`} ref={mountRef} aria-hidden>
      <div className="hero-three-fallback" />
    </div>
  );
}
