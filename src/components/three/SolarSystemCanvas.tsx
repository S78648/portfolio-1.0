"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SOLAR_BODIES, type CelestialId } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";
import {
  CORONA_FRAGMENT_SHADER,
  CORONA_VERTEX_SHADER,
  PLANET_FRAGMENT_SHADER,
  PLANET_VERTEX_SHADER,
  SATURN_RING_FRAGMENT_SHADER,
  SATURN_RING_VERTEX_SHADER,
  STAR_FRAGMENT_SHADER,
  STAR_VERTEX_SHADER,
  SUN_FRAGMENT_SHADER,
  SUN_VERTEX_SHADER,
} from "@/components/three/solarShaders";

const KIND_INDEX: Record<string, number> = {
  sun: 0,
  rocky: 1,
  venus: 2,
  earth: 3,
  mars: 4,
  jupiter: 5,
  saturn: 6,
  neptune: 7,
};

export default function SolarSystemCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { signalRef, openPlanetPanel, setHoveredBody } = useScene();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 220);

    // Camera spherical orbit state (Overview)
    const camSpherical = {
      radius: isMobile ? 28 : 22.5,
      theta: 0.35,
      phi: 1.06,
    };
    const targetSpherical = { ...camSpherical };
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const desiredLook = new THREE.Vector3(0, 0, 0);
    const desiredCamPos = new THREE.Vector3();

    // Scale orbit radii slightly down on narrow mobile screens
    const orbitScale = isMobile ? 0.8 : 1.0;

    // 1. Deep-Space Twinkling Starfield
    const starCount = isMobile ? 700 : 1800;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const starSize = new Float32Array(starCount);
    const starPhase = new Float32Array(starCount);
    const starPalette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xcce4ff),
      new THREE.Color(0xfff0d4),
      new THREE.Color(0xa6f4dc),
    ];

    for (let i = 0; i < starCount; i++) {
      const r = 42 + Math.random() * 95;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.cos(p);
      starPos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
      const c = starPalette[i % starPalette.length];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
      starSize[i] = 0.7 + Math.random() * 1.9;
      starPhase[i] = Math.random() * Math.PI * 2;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("aColor", new THREE.BufferAttribute(starCol, 3));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(starSize, 1));
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhase, 1));

    const starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // 2. Subtle Asteroid Belt between Mars & Jupiter
    const asteroidCount = isMobile ? 160 : 420;
    const astPos = new Float32Array(asteroidCount * 3);
    for (let i = 0; i < asteroidCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = (8.05 + Math.random() * 0.78) * orbitScale;
      astPos[i * 3] = Math.cos(a) * r;
      astPos[i * 3 + 1] = (Math.random() - 0.5) * 0.34;
      astPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const astGeo = new THREE.BufferGeometry();
    astGeo.setAttribute("position", new THREE.BufferAttribute(astPos, 3));
    const astMat = new THREE.PointsMaterial({
      color: 0x9aa4b2,
      size: 0.055,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const asteroidBelt = new THREE.Points(astGeo, astMat);
    scene.add(asteroidBelt);

    // 3. Build Sun + 7 Orbiting Planets + Orbits + Saturn Rings + Earth Moon
    const disposables: Array<{ dispose: () => void }> = [
      starGeo,
      starMat,
      astGeo,
      astMat,
    ];
    const interactiveMeshes: THREE.Mesh[] = [];

    const bodyRuntime: Record<
      CelestialId,
      {
        group: THREE.Group;
        mesh: THREE.Mesh;
        hitMesh: THREE.Mesh;
        orbitLine?: THREE.LineLoop;
        orbitMat?: THREE.LineBasicMaterial;
        planetMat?: THREE.ShaderMaterial;
        angle: number;
        radius: number;
        speed: number;
        size: number;
        accentHex: string;
        moon?: THREE.Mesh;
      }
    > = {} as never;

    const sunConfig = SOLAR_BODIES[0];
    const sunGeo = new THREE.SphereGeometry(sunConfig.size, isMobile ? 32 : 56, isMobile ? 32 : 56);
    const sunMat = new THREE.ShaderMaterial({
      vertexShader: SUN_VERTEX_SHADER,
      fragmentShader: SUN_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uImpulse: { value: 0 },
      },
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.userData.bodyId = "hero";

    const coronaGeo = new THREE.PlaneGeometry(sunConfig.size * 5.8, sunConfig.size * 5.8);
    const coronaMat = new THREE.ShaderMaterial({
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: CORONA_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0.92 },
      },
    });
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);

    const sunGroup = new THREE.Group();
    sunGroup.add(sunMesh);
    sunGroup.add(coronaMesh);
    scene.add(sunGroup);
    interactiveMeshes.push(sunMesh);

    const hitGeo = new THREE.SphereGeometry(1, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const sunHit = new THREE.Mesh(hitGeo, hitMat);
    sunHit.scale.setScalar(sunConfig.size * 1.35);
    sunHit.userData.bodyId = "hero";
    sunGroup.add(sunHit);
    interactiveMeshes.push(sunHit);

    disposables.push(sunGeo, sunMat, coronaGeo, coronaMat, hitGeo, hitMat);

    bodyRuntime.hero = {
      group: sunGroup,
      mesh: sunMesh,
      hitMesh: sunHit,
      angle: 0,
      radius: 0,
      speed: 0,
      size: sunConfig.size,
      accentHex: sunConfig.accentHex,
    };

    const unitSphereGeo = new THREE.SphereGeometry(
      1,
      isMobile ? 22 : 36,
      isMobile ? 22 : 36
    );
    disposables.push(unitSphereGeo);

    SOLAR_BODIES.slice(1).forEach((cfg) => {
      const r = cfg.orbitRadius * orbitScale;

      // Crisp orbital path ring
      const segs = 128;
      const orbitPts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        orbitPts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(cfg.accentHex),
        transparent: true,
        opacity: 0.22,
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      scene.add(orbitLine);
      disposables.push(orbitGeo, orbitMat);

      // Planet group + procedural shader sphere
      const group = new THREE.Group();
      group.position.set(
        Math.cos(cfg.initialAngle) * r,
        0,
        Math.sin(cfg.initialAngle) * r
      );
      scene.add(group);

      const planetMat = new THREE.ShaderMaterial({
        vertexShader: PLANET_VERTEX_SHADER,
        fragmentShader: PLANET_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uKind: { value: KIND_INDEX[cfg.kind] ?? 1 },
          uHover: { value: 0 },
          uAtmoColor: { value: new THREE.Color(cfg.accentHex) },
        },
      });
      const mesh = new THREE.Mesh(unitSphereGeo, planetMat);
      mesh.scale.setScalar(cfg.size);
      mesh.rotation.z = cfg.tilt;
      mesh.userData.bodyId = cfg.id;
      group.add(mesh);
      disposables.push(planetMat);

      // Generous invisible hit sphere for easy clicking
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.scale.setScalar(Math.max(cfg.size * 1.9, 0.72));
      hitMesh.userData.bodyId = cfg.id;
      group.add(hitMesh);
      interactiveMeshes.push(hitMesh);

      let moon: THREE.Mesh | undefined;
      if (cfg.kind === "earth") {
        const moonMat = new THREE.MeshBasicMaterial({ color: 0xcbd5e1 });
        moon = new THREE.Mesh(unitSphereGeo, moonMat);
        moon.scale.setScalar(0.13);
        group.add(moon);
        disposables.push(moonMat);
      }

      if (cfg.kind === "saturn") {
        const ringGeo = new THREE.PlaneGeometry(cfg.size * 4.4, cfg.size * 4.4);
        const ringMat = new THREE.ShaderMaterial({
          vertexShader: SATURN_RING_VERTEX_SHADER,
          fragmentShader: SATURN_RING_FRAGMENT_SHADER,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI * 0.43;
        ringMesh.rotation.y = 0.25;
        group.add(ringMesh);
        disposables.push(ringGeo, ringMat);
      }

      bodyRuntime[cfg.id] = {
        group,
        mesh,
        hitMesh,
        orbitLine,
        orbitMat,
        planetMat,
        angle: cfg.initialAngle,
        radius: r,
        speed: cfg.orbitSpeed,
        size: cfg.size,
        accentHex: cfg.accentHex,
        moon,
      };
    });

    // 4. Pointer Raycasting, Drag-to-Orbit Camera, and Wheel Zoom
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-10, -10);
    let isDragging = false;
    let movedDistance = 0;
    let dragPrev = { x: 0, y: 0 };
    let lastImpulse = signalRef.current.impulse;
    let impulseStrength = 0;
    let currentHovered: CelestialId | null = null;

    const pickBody = (): CelestialId | null => {
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const bodyId = hits[0]?.object.userData.bodyId as CelestialId | undefined;
      return bodyId ?? null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - dragPrev.x;
        const dy = e.clientY - dragPrev.y;
        movedDistance += Math.abs(dx) + Math.abs(dy);
        dragPrev = { x: e.clientX, y: e.clientY };

        targetSpherical.theta -= dx * 0.0065;
        targetSpherical.phi = Math.max(
          0.32,
          Math.min(1.42, targetSpherical.phi - dy * 0.0055)
        );
        return;
      }

      const hit = pickBody();
      if (hit !== currentHovered) {
        currentHovered = hit;
        setHoveredBody(hit);
        renderer.domElement.style.cursor = hit ? "pointer" : "grab";
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDistance = 0;
      dragPrev = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = "grabbing";
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      const wasClick = movedDistance < 6;
      if (wasClick) {
        const hit = pickBody();
        if (hit) {
          openPlanetPanel(hit);
        }
      }
      renderer.domElement.style.cursor = currentHovered ? "pointer" : "grab";
    };

    const onWheel = (e: WheelEvent) => {
      if (signalRef.current.panelOpen) return;
      targetSpherical.radius = Math.max(
        9.5,
        Math.min(36, targetSpherical.radius + e.deltaY * 0.014)
      );
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mobileNow = w < 768;
      const nextDpr = mobileNow ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      starMat.uniforms.uPixelRatio.value = nextDpr;
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Helper: project planet world positions to 2D floating clickable labels
    const tempVec = new THREE.Vector3();
    const updateLabels = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const panelOpen = signalRef.current.panelOpen;

      SOLAR_BODIES.forEach((cfg) => {
        const el = labelRefs.current[cfg.id];
        if (!el) return;
        const rt = bodyRuntime[cfg.id];
        if (!rt) return;

        tempVec.copy(rt.group.position);
        tempVec.y += cfg.size + (cfg.kind === "sun" ? 0.55 : 0.42);
        tempVec.project(camera);

        const inFront = tempVec.z < 1 && tempVec.z > -1;
        const x = (tempVec.x * 0.5 + 0.5) * w;
        const y = (-tempVec.y * 0.5 + 0.5) * h;

        const isSelected = signalRef.current.activeBody === cfg.id && panelOpen;
        const isHovered = signalRef.current.hoveredBody === cfg.id;
        const offscreen = x < -40 || x > w + 40 || y < -40 || y > h + 40;

        if (!inFront || offscreen || (panelOpen && !isSelected)) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
        el.style.opacity = isHovered || isSelected ? "1" : cfg.kind === "sun" ? "0.95" : "0.78";
        el.style.pointerEvents = "auto";
      });
    };

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const signal = signalRef.current;

      if (signal.impulse !== lastImpulse) {
        lastImpulse = signal.impulse;
        impulseStrength = 1.0;
      }
      impulseStrength *= 0.92;

      // Update Sun & corona facing camera
      sunMat.uniforms.uTime.value = elapsed;
      sunMat.uniforms.uImpulse.value = impulseStrength;
      coronaMat.uniforms.uTime.value = elapsed;
      coronaMat.uniforms.uIntensity.value =
        0.92 + Math.sin(elapsed * 1.4) * 0.06 + impulseStrength * 0.25;
      coronaMesh.quaternion.copy(camera.quaternion);
      sunMesh.rotation.y += prefersReducedMotion ? 0 : dt * 0.08;

      starMat.uniforms.uTime.value = elapsed;
      if (!prefersReducedMotion && !signal.pauseOrbits) {
        asteroidBelt.rotation.y += dt * 0.015;
      }

      // Orbit all 7 planets
      SOLAR_BODIES.slice(1).forEach((cfg) => {
        const rt = bodyRuntime[cfg.id];
        if (!rt) return;

        const isHovered = signal.hoveredBody === cfg.id;
        const isActive = signal.activeBody === cfg.id && signal.panelOpen;
        const speedMul =
          prefersReducedMotion || signal.pauseOrbits
            ? 0
            : isActive
              ? 0.08
              : isHovered
                ? 0.2
                : 1.0;

        rt.angle += rt.speed * dt * speedMul;
        rt.group.position.set(
          Math.cos(rt.angle) * rt.radius,
          0,
          Math.sin(rt.angle) * rt.radius
        );
        rt.mesh.rotation.y += prefersReducedMotion ? 0 : dt * 0.26;

        if (rt.moon) {
          const ma = elapsed * 0.95;
          rt.moon.position.set(
            Math.cos(ma) * (rt.size + 0.42),
            Math.sin(ma * 0.7) * 0.14,
            Math.sin(ma) * (rt.size + 0.42)
          );
        }

        if (rt.planetMat) {
          rt.planetMat.uniforms.uTime.value = elapsed;
          const targetHover = isHovered || isActive ? 1.0 : 0.0;
          rt.planetMat.uniforms.uHover.value +=
            (targetHover - rt.planetMat.uniforms.uHover.value) * 0.1;
        }

        if (rt.orbitMat) {
          const goalOp = isActive ? 0.85 : isHovered ? 0.65 : 0.2;
          rt.orbitMat.opacity += (goalOp - rt.orbitMat.opacity) * 0.1;
        }
      });

      // Smooth camera fly-to-planet or overview orbit
      if (signal.panelOpen) {
        const activeRt = bodyRuntime[signal.activeBody] ?? bodyRuntime.hero;
        const wp = activeRt.group.position;
        const mobileNow = window.innerWidth < 768;
        const dist = Math.max(activeRt.size * (mobileNow ? 5.6 : 4.4), 2.9);

        // Position camera slightly offset so the open glass drawer on the right doesn't hide the planet!
        const offsetAngle = Math.atan2(wp.z, wp.x) + 0.55;
        desiredLook.set(
          wp.x + (mobileNow ? 0 : dist * 0.42),
          wp.y,
          wp.z
        );
        desiredCamPos.set(
          wp.x + Math.cos(offsetAngle) * dist,
          wp.y + dist * 0.36,
          wp.z + Math.sin(offsetAngle) * dist
        );
      } else {
        // Gentle auto-drift when not dragging in overview
        if (!isDragging && !prefersReducedMotion && !signal.pauseOrbits) {
          targetSpherical.theta += dt * 0.025;
        }
        camSpherical.radius +=
          (targetSpherical.radius - camSpherical.radius) * 0.06;
        camSpherical.theta +=
          (targetSpherical.theta - camSpherical.theta) * 0.06;
        camSpherical.phi += (targetSpherical.phi - camSpherical.phi) * 0.06;

        desiredLook.set(0, 0, 0);
        desiredCamPos.setFromSphericalCoords(
          camSpherical.radius,
          camSpherical.phi,
          camSpherical.theta
        );
      }

      camera.position.lerp(desiredCamPos, 0.055);
      lookTarget.lerp(desiredLook, 0.075);
      camera.lookAt(lookTarget);

      updateLabels();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [signalRef, openPlanetPanel, setHoveredBody]);

  return (
    <>
      <div
        aria-label="Interactive 3D solar system portfolio"
        className="fixed inset-0 z-0 overflow-hidden"
        ref={containerRef}
      />

      {/* Projected 3D clickable labels floating directly above the Sun and every Planet */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
        {SOLAR_BODIES.map((body) => (
          <button
            key={body.id}
            aria-label={`Open ${body.planetName} — ${body.label}`}
            className="absolute top-0 left-0 flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-full bg-[#02050c]/65 backdrop-blur-md border border-white/15 hover:border-white/50 transition-opacity duration-200 cursor-pointer whitespace-nowrap group"
            onClick={() => openPlanetPanel(body.id)}
            onMouseEnter={() => setHoveredBody(body.id)}
            onMouseLeave={() => setHoveredBody(null)}
            ref={(el) => {
              labelRefs.current[body.id] = el;
            }}
            style={{ opacity: 0, willChange: "transform, opacity" }}
            type="button"
          >
            <span className="flex items-center gap-1.5 font-code-md text-[10px] uppercase tracking-[0.14em] text-on-surface">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: body.accentHex,
                  boxShadow: `0 0 8px ${body.accentHex}`,
                }}
              />
              <strong className="font-semibold">{body.planetName}</strong>
              <span className="text-on-surface-variant">· {body.label}</span>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
