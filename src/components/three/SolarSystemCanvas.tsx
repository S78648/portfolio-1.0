"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SOLAR_BODIES, type CelestialId } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";
import {
  ATMOSPHERE_FRAGMENT_SHADER,
  ATMOSPHERE_VERTEX_SHADER,
  CORONA_FRAGMENT_SHADER,
  CORONA_VERTEX_SHADER,
  EARTH_CLOUDS_FRAGMENT_SHADER,
  EARTH_CLOUDS_VERTEX_SHADER,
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

// Realistic natural atmosphere rim tints for each planet
const ATMO_TINT: Record<string, number> = {
  rocky: 0xa8a8a8,
  venus: 0xe6c896,
  earth: 0x5ca8ff,
  mars: 0xd97b54,
  jupiter: 0xd4b08c,
  saturn: 0xe3cf9f,
  neptune: 0x4d92ff,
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 260);

    const camSpherical = {
      radius: isMobile ? 28.5 : 22.8,
      theta: 0.42,
      phi: 1.08,
    };
    const targetSpherical = { ...camSpherical };
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const desiredLook = new THREE.Vector3(0, 0, 0);
    const desiredCamPos = new THREE.Vector3();
    const orbitScale = isMobile ? 0.78 : 1.0;

    // 1. Monochrome Deep-Space Starfield (pure white/silver/grey pinpoint stars)
    const starCount = isMobile ? 900 : 2400;
    const starPos = new Float32Array(starCount * 3);
    const starSize = new Float32Array(starCount);
    const starPhase = new Float32Array(starCount);
    const starBright = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const r = 46 + Math.random() * 110;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.cos(p);
      starPos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
      const isHeroStar = Math.random() > 0.94;
      starSize[i] = isHeroStar ? 2.1 + Math.random() * 1.1 : 0.65 + Math.random() * 1.3;
      starPhase[i] = Math.random() * Math.PI * 2;
      starBright[i] = isHeroStar ? 1.0 : 0.55 + Math.random() * 0.42;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(starSize, 1));
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhase, 1));
    starGeo.setAttribute("aBright", new THREE.BufferAttribute(starBright, 1));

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

    // 2. Subtle Monochrome Asteroid Belt (between Mars & Jupiter)
    const asteroidCount = isMobile ? 200 : 520;
    const astPos = new Float32Array(asteroidCount * 3);
    for (let i = 0; i < asteroidCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = (8.05 + Math.random() * 0.85) * orbitScale;
      astPos[i * 3] = Math.cos(a) * r;
      astPos[i * 3 + 1] = (Math.random() - 0.5) * 0.3;
      astPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const astGeo = new THREE.BufferGeometry();
    astGeo.setAttribute("position", new THREE.BufferAttribute(astPos, 3));
    const astMat = new THREE.PointsMaterial({
      color: 0x8a8a8a,
      size: 0.045,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const asteroidBelt = new THREE.Points(astGeo, astMat);
    scene.add(asteroidBelt);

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
        orbitMat?: THREE.LineBasicMaterial;
        planetMat?: THREE.ShaderMaterial;
        clouds?: THREE.Mesh;
        cloudsMat?: THREE.ShaderMaterial;
        ringMat?: THREE.ShaderMaterial;
        moon?: THREE.Mesh;
        moonMat?: THREE.ShaderMaterial;
        angle: number;
        radius: number;
        speed: number;
        size: number;
      }
    > = {} as never;

    // 3. Realistic Sun + Dual Corona Halo Layers
    const sunConfig = SOLAR_BODIES[0];
    const sunGeo = new THREE.SphereGeometry(
      sunConfig.size,
      isMobile ? 40 : 64,
      isMobile ? 40 : 64
    );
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

    const coronaGeo = new THREE.PlaneGeometry(
      sunConfig.size * 5.2,
      sunConfig.size * 5.2
    );
    const coronaMat = new THREE.ShaderMaterial({
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: CORONA_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0.78 },
      },
    });
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);

    const sunGroup = new THREE.Group();
    sunGroup.add(sunMesh);
    sunGroup.add(coronaMesh);
    scene.add(sunGroup);

    const hitGeo = new THREE.SphereGeometry(1, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const sunHit = new THREE.Mesh(hitGeo, hitMat);
    sunHit.scale.setScalar(sunConfig.size * 1.32);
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
    };

    const unitSphereGeo = new THREE.SphereGeometry(
      1,
      isMobile ? 28 : 48,
      isMobile ? 28 : 48
    );
    disposables.push(unitSphereGeo);

    // 4. Build All 7 Photorealistic Planets with Monochrome Grey/White Orbits
    SOLAR_BODIES.slice(1).forEach((cfg) => {
      const r = cfg.orbitRadius * orbitScale;

      const segs = 160;
      const orbitPts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        orbitPts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.13,
      });
      scene.add(new THREE.LineLoop(orbitGeo, orbitMat));
      disposables.push(orbitGeo, orbitMat);

      const group = new THREE.Group();
      group.position.set(
        Math.cos(cfg.initialAngle) * r,
        0,
        Math.sin(cfg.initialAngle) * r
      );
      scene.add(group);

      const atmoHex = ATMO_TINT[cfg.kind] ?? 0xffffff;
      const planetMat = new THREE.ShaderMaterial({
        vertexShader: PLANET_VERTEX_SHADER,
        fragmentShader: PLANET_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uKind: { value: KIND_INDEX[cfg.kind] ?? 1 },
          uHover: { value: 0 },
          uAtmoColor: { value: new THREE.Color(atmoHex) },
        },
      });
      const mesh = new THREE.Mesh(unitSphereGeo, planetMat);
      // Realistic oblateness on gas giants
      const squashY = cfg.kind === "saturn" ? 0.9 : cfg.kind === "jupiter" ? 0.93 : 1.0;
      mesh.scale.set(cfg.size, cfg.size * squashY, cfg.size);
      mesh.rotation.z = cfg.tilt;
      mesh.userData.bodyId = cfg.id;
      group.add(mesh);
      disposables.push(planetMat);

      // Atmospheric halo shell on planets with thick atmospheres
      if (
        cfg.kind === "earth" ||
        cfg.kind === "venus" ||
        cfg.kind === "mars" ||
        cfg.kind === "neptune"
      ) {
        const atmoMat = new THREE.ShaderMaterial({
          vertexShader: ATMOSPHERE_VERTEX_SHADER,
          fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
          side: THREE.BackSide,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uColor: { value: new THREE.Color(atmoHex) },
            uIntensity: {
              value: cfg.kind === "earth" ? 0.85 : cfg.kind === "neptune" ? 0.65 : 0.42,
            },
          },
        });
        const atmoMesh = new THREE.Mesh(unitSphereGeo, atmoMat);
        atmoMesh.scale.setScalar(cfg.size * 1.14);
        group.add(atmoMesh);
        disposables.push(atmoMat);
      }

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.scale.setScalar(Math.max(cfg.size * 1.85, 0.72));
      hitMesh.userData.bodyId = cfg.id;
      group.add(hitMesh);
      interactiveMeshes.push(hitMesh);

      let clouds: THREE.Mesh | undefined;
      let cloudsMat: THREE.ShaderMaterial | undefined;
      let moon: THREE.Mesh | undefined;
      let moonMat: THREE.ShaderMaterial | undefined;
      let ringMat: THREE.ShaderMaterial | undefined;

      if (cfg.kind === "earth") {
        // Rotating translucent cloud layer
        cloudsMat = new THREE.ShaderMaterial({
          vertexShader: EARTH_CLOUDS_VERTEX_SHADER,
          fragmentShader: EARTH_CLOUDS_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          uniforms: {
            uTime: { value: 0 },
          },
        });
        clouds = new THREE.Mesh(unitSphereGeo, cloudsMat);
        clouds.scale.setScalar(cfg.size * 1.028);
        clouds.rotation.z = cfg.tilt;
        group.add(clouds);
        disposables.push(cloudsMat);

        // Cratered grey shaded Moon
        moonMat = new THREE.ShaderMaterial({
          vertexShader: PLANET_VERTEX_SHADER,
          fragmentShader: PLANET_FRAGMENT_SHADER,
          uniforms: {
            uTime: { value: 0 },
            uKind: { value: 8 },
            uHover: { value: 0 },
            uAtmoColor: { value: new THREE.Color(0x888888) },
          },
        });
        moon = new THREE.Mesh(unitSphereGeo, moonMat);
        moon.scale.setScalar(0.145);
        group.add(moon);
        disposables.push(moonMat);
      }

      if (cfg.kind === "saturn") {
        const ringGeo = new THREE.PlaneGeometry(cfg.size * 4.5, cfg.size * 4.5);
        ringMat = new THREE.ShaderMaterial({
          vertexShader: SATURN_RING_VERTEX_SHADER,
          fragmentShader: SATURN_RING_FRAGMENT_SHADER,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          uniforms: {
            uPlanetPos: { value: group.position.clone() },
            uPlanetRadius: { value: cfg.size },
          },
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI * 0.43;
        ringMesh.rotation.y = 0.22;
        group.add(ringMesh);
        disposables.push(ringGeo, ringMat);
      }

      bodyRuntime[cfg.id] = {
        group,
        mesh,
        hitMesh,
        orbitMat,
        planetMat,
        clouds,
        cloudsMat,
        ringMat,
        moon,
        moonMat,
        angle: cfg.initialAngle,
        radius: r,
        speed: cfg.orbitSpeed,
        size: cfg.size,
      };
    });

    // 5. Pointer Raycasting, Drag-to-Orbit Camera, and Wheel Zoom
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
      if (movedDistance < 6) {
        const hit = pickBody();
        if (hit) openPlanetPanel(hit);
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

        // Hide floating 3D labels while a planet page drawer is open for a clean, unobstructed view
        if (panelOpen) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        tempVec.copy(rt.group.position);
        tempVec.y += cfg.size + (cfg.kind === "sun" ? 0.52 : 0.4);
        tempVec.project(camera);

        const inFront = tempVec.z < 1 && tempVec.z > -1;
        const x = (tempVec.x * 0.5 + 0.5) * w;
        const y = (-tempVec.y * 0.5 + 0.5) * h;
        const isHovered = signalRef.current.hoveredBody === cfg.id;
        const offscreen = x < -40 || x > w + 40 || y < -40 || y > h + 40;

        if (!inFront || offscreen) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
        el.style.opacity = isHovered ? "1" : cfg.kind === "sun" ? "0.95" : "0.72";
        el.style.pointerEvents = "auto";
      });
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    const radialVec = new THREE.Vector3();
    const camDirVec = new THREE.Vector3();
    const camRightVec = new THREE.Vector3();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const drawerWidthFraction = () => {
      const w = window.innerWidth;
      if (w < 768) return 0;
      const drawerPx = w >= 1024 ? Math.min(780, w * 0.52) : Math.min(720, w * 0.56);
      return drawerPx / w;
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

      sunMat.uniforms.uTime.value = elapsed;
      sunMat.uniforms.uImpulse.value = impulseStrength;
      coronaMat.uniforms.uTime.value = elapsed;
      coronaMat.uniforms.uIntensity.value =
        0.78 + Math.sin(elapsed * 1.1) * 0.05 + impulseStrength * 0.2;
      coronaMesh.quaternion.copy(camera.quaternion);
      sunMesh.rotation.y += prefersReducedMotion ? 0 : dt * 0.06;

      starMat.uniforms.uTime.value = elapsed;
      if (!prefersReducedMotion && !signal.pauseOrbits) {
        asteroidBelt.rotation.y += dt * 0.012;
      }

      SOLAR_BODIES.slice(1).forEach((cfg) => {
        const rt = bodyRuntime[cfg.id];
        if (!rt) return;

        const isHovered = signal.hoveredBody === cfg.id;
        const isActive = signal.activeBody === cfg.id && signal.panelOpen;
        const speedMul =
          prefersReducedMotion || signal.pauseOrbits
            ? 0
            : isActive
              ? 0.06
              : isHovered
                ? 0.2
                : 1.0;

        rt.angle += rt.speed * dt * speedMul;
        rt.group.position.set(
          Math.cos(rt.angle) * rt.radius,
          0,
          Math.sin(rt.angle) * rt.radius
        );
        rt.mesh.rotation.y += prefersReducedMotion ? 0 : dt * 0.24;

        if (rt.clouds && rt.cloudsMat) {
          rt.clouds.rotation.y += prefersReducedMotion ? 0 : dt * 0.31;
          rt.cloudsMat.uniforms.uTime.value = elapsed;
        }

        if (rt.moon && rt.moonMat) {
          const ma = elapsed * 0.85;
          rt.moon.position.set(
            Math.cos(ma) * (rt.size + 0.44),
            Math.sin(ma * 0.7) * 0.14,
            Math.sin(ma) * (rt.size + 0.44)
          );
          rt.moonMat.uniforms.uTime.value = elapsed;
        }

        if (rt.ringMat) {
          rt.ringMat.uniforms.uPlanetPos.value.copy(rt.group.position);
        }

        if (rt.planetMat) {
          rt.planetMat.uniforms.uTime.value = elapsed;
          const targetHover = isHovered || isActive ? 1.0 : 0.0;
          rt.planetMat.uniforms.uHover.value +=
            (targetHover - rt.planetMat.uniforms.uHover.value) * 0.1;
        }

        if (rt.orbitMat) {
          const goalOp = isActive ? 0.62 : isHovered ? 0.48 : 0.13;
          rt.orbitMat.opacity += (goalOp - rt.orbitMat.opacity) * 0.1;
        }
      });

      if (signal.panelOpen) {
        const activeId = signal.activeBody;
        const activeRt = bodyRuntime[activeId] ?? bodyRuntime.hero;
        const wp = activeRt.group.position;
        const w = window.innerWidth;
        const mobileNow = w < 768;

        // Account for Saturn's rings and Earth's moon so every body frames at consistent scale
        const visualRadius =
          activeId === "credentials"
            ? activeRt.size * 2.15
            : activeId === "projects"
              ? activeRt.size * 1.45
              : activeRt.size;

        const fovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
        const dist = Math.max(
          (visualRadius / Math.tan(fovRad)) * (mobileNow ? 3.2 : 2.35),
          2.6
        );

        // Compute consistent camera direction from Sun-lit side of the planet
        if (activeId === "hero" || wp.lengthSq() < 0.001) {
          camDirVec.set(0.28, 0.2, 0.94).normalize();
        } else {
          // Point from planet back toward Sun, rotated ~32deg for dramatic crescent lighting
          radialVec.copy(wp).negate().normalize();
          camDirVec.copy(radialVec).applyAxisAngle(yAxis, 0.62);
          camDirVec.y = 0.2;
          camDirVec.normalize();
        }

        // Camera screen-right axis so offset ALWAYS frames planet in the open left space
        camRightVec.crossVectors(upVec, camDirVec).normalize();

        if (mobileNow) {
          const halfH = Math.tan(fovRad) * dist;
          desiredLook.copy(wp);
          desiredLook.y -= halfH * 0.3;
          desiredCamPos.copy(desiredLook).addScaledVector(camDirVec, dist);
        } else {
          const halfW = Math.tan(fovRad) * dist * camera.aspect;
          const dw = drawerWidthFraction(); // e.g. 0.52 (drawer occupies right 52%)
          const railLeftFraction = Math.min(132 / w, 0.14);
          // Desired screen center of the planet inside [railLeftFraction .. 1 - dw]
          const visibleCenter = (railLeftFraction + (1 - dw)) * 0.5;
          // NDC x in [-1, 1]; shift lookTarget RIGHT by -ndcX * halfW so planet sits at visibleCenter
          const targetNdcX = visibleCenter * 2 - 1;
          const shiftRight = -targetNdcX * halfW;

          desiredLook.copy(wp).addScaledVector(camRightVec, shiftRight);
          desiredCamPos.copy(desiredLook).addScaledVector(camDirVec, dist);
        }
      } else {
        if (!isDragging && !prefersReducedMotion && !signal.pauseOrbits) {
          targetSpherical.theta += dt * 0.022;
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

      camera.position.lerp(desiredCamPos, 0.085);
      lookTarget.lerp(desiredLook, 0.1);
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

      {/* Crisp Monochrome Projected Labels */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
        {SOLAR_BODIES.map((body) => (
          <button
            key={body.id}
            aria-label={`Open ${body.planetName} — ${body.label}`}
            className="absolute top-0 left-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 hover:border-white hover:bg-black/95 transition-opacity duration-200 cursor-pointer whitespace-nowrap font-code-md text-[10px] uppercase tracking-[0.14em]"
            onClick={() => openPlanetPanel(body.id)}
            onMouseEnter={() => setHoveredBody(body.id)}
            onMouseLeave={() => setHoveredBody(null)}
            ref={(el) => {
              labelRefs.current[body.id] = el;
            }}
            style={{ opacity: 0, willChange: "transform, opacity" }}
            type="button"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <strong className="text-white font-semibold">{body.planetName}</strong>
            <span className="text-neutral-400">· {body.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
