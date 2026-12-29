"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SCENE_CHAPTERS } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";
import {
  GRID_FRAGMENT_SHADER,
  GRID_VERTEX_SHADER,
  MONOLITH_FRAGMENT_SHADER,
  MONOLITH_VERTEX_SHADER,
  PARTICLE_FRAGMENT_SHADER,
  PARTICLE_VERTEX_SHADER,
} from "@/components/three/shaders";

export default function ExperienceCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { signalRef, interactMode } = useScene();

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
    scene.fog = new THREE.FogExp2(0x080b12, 0.042);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.2, isMobile ? 10.6 : 8.6);

    // Master rig positioned per chapter
    const coreGroup = new THREE.Group();
    const initChapter = SCENE_CHAPTERS.hero;
    coreGroup.position.set(
      isMobile ? 0 : initChapter.coreX,
      isMobile ? 1.1 : initChapter.coreY,
      -1.2
    );
    scene.add(coreGroup);

    // 1. Sculpted Obsidian GLSL Monolith Core
    const primaryColor = new THREE.Color(initChapter.colorHex);
    const secondaryColor = new THREE.Color(initChapter.secondaryHex);
    const targetPrimary = primaryColor.clone();
    const targetSecondary = secondaryColor.clone();

    const monolithGeo = new THREE.IcosahedronGeometry(1.62, isMobile ? 3 : 5);
    const monolithMat = new THREE.ShaderMaterial({
      vertexShader: MONOLITH_VERTEX_SHADER,
      fragmentShader: MONOLITH_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uDistortion: { value: initChapter.distortion },
        uImpulse: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorPrimary: { value: primaryColor.clone() },
        uColorSecondary: { value: secondaryColor.clone() },
        uBaseColor: { value: new THREE.Color(0x0b1019) },
      },
    });
    const monolithMesh = new THREE.Mesh(monolithGeo, monolithMat);
    coreGroup.add(monolithMesh);

    // 2. Subtle outer architectural wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(2.18, 1);
    const cageWireGeo = new THREE.WireframeGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x4edea3,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const cageMesh = new THREE.LineSegments(cageWireGeo, cageMat);
    coreGroup.add(cageMesh);

    // 3. Three orbital rings with different tilts
    const ringGeo1 = new THREE.TorusGeometry(2.82, 0.011, 8, isMobile ? 64 : 112);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x4edea3,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.4;
    ring1.rotation.y = Math.PI * 0.14;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.28, 0.008, 8, isMobile ? 64 : 112);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x4cd7f6,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.z = Math.PI * 0.2;
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(3.85, 0.006, 6, isMobile ? 56 : 96);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0xffb95f,
      transparent: true,
      opacity: 0.14,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.x = Math.PI * 0.28;
    ring3.rotation.y = -Math.PI * 0.26;
    coreGroup.add(ring3);

    // 4. Orbiting distributed-system satellite nodes + dynamic tethers
    const satelliteCount = isMobile ? 6 : 12;
    const satGeo = new THREE.OctahedronGeometry(0.085, 0);
    const satellites: Array<{
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      radius: number;
      speed: number;
      angle: number;
      tilt: number;
      verticalOffset: number;
    }> = [];
    const satColors = [0x4edea3, 0x4cd7f6, 0xffb95f];

    for (let i = 0; i < satelliteCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: satColors[i % satColors.length],
        transparent: true,
        opacity: 0.78,
      });
      const mesh = new THREE.Mesh(satGeo, mat);
      const radius = 2.65 + (i % 3) * 0.58;
      const angle = (i / satelliteCount) * Math.PI * 2;
      const speed = 0.2 + (i % 4) * 0.055;
      const tilt = (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 3) * 0.18);
      const verticalOffset = Math.sin(i * 1.4) * 0.85;
      coreGroup.add(mesh);
      satellites.push({ mesh, mat, radius, speed, angle, tilt, verticalOffset });
    }

    const tetherPositions = new Float32Array(satelliteCount * 2 * 3);
    const tetherGeo = new THREE.BufferGeometry();
    tetherGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(tetherPositions, 3)
    );
    const tetherMat = new THREE.LineBasicMaterial({
      color: 0x4cd7f6,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const tetherLines = new THREE.LineSegments(tetherGeo, tetherMat);
    coreGroup.add(tetherLines);

    // 5. Perspective horizon shader grid (spatial depth floor)
    const gridGeo = new THREE.PlaneGeometry(38, 38, isMobile ? 16 : 36, isMobile ? 16 : 36);
    const gridMat = new THREE.ShaderMaterial({
      vertexShader: GRID_VERTEX_SHADER,
      fragmentShader: GRID_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: primaryColor.clone() },
        uOpacity: { value: initChapter.gridOpacity },
      },
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.rotation.x = -Math.PI * 0.5;
    gridMesh.position.set(0, -3.55, -2.5);
    scene.add(gridMesh);

    // 6. GLSL soft glowing particle depth lattice
    const particleCount = isMobile ? 90 : 220;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    const palette = [
      new THREE.Color(0x4edea3),
      new THREE.Color(0x4cd7f6),
      new THREE.Color(0xffb95f),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const spreadX = isMobile ? 16 : 26;
      const spreadY = isMobile ? 14 : 18;
      pPositions[i3] = (Math.random() - 0.5) * spreadX;
      pPositions[i3 + 1] = (Math.random() - 0.5) * spreadY;
      pPositions[i3 + 2] = (Math.random() - 0.5) * 14 - 3;

      const c = palette[i % palette.length];
      pColors[i3] = c.r;
      pColors[i3 + 1] = c.g;
      pColors[i3 + 2] = c.b;
      pScales[i] = 0.6 + Math.random() * 1.45;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(pPositions, 3)
    );
    particlesGeo.setAttribute("aColor", new THREE.BufferAttribute(pColors, 3));
    particlesGeo.setAttribute("aScale", new THREE.BufferAttribute(pScales, 1));

    const particlesMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // State for pointer, scroll, orbit drag, and click impulse
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollProgress = 0;
    let lastImpulseSeen = signalRef.current.impulse;
    let impulseStrength = 0;

    // Optional manual orbit rotation when user enables Interact 3D
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    const orbitRot = { x: 0, y: 0 };
    const targetOrbitRot = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (isDragging && signalRef.current.interactMode) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        targetOrbitRot.y += dx * 0.008;
        targetOrbitRot.x = Math.max(
          -1.1,
          Math.min(1.1, targetOrbitRot.x + dy * 0.006)
        );
        dragStart = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!signalRef.current.interactMode) return;
      isDragging = true;
      dragStart = { x: e.clientX, y: e.clientY };
      impulseStrength = Math.min(1.2, impulseStrength + 0.55);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nextIsMobile = w < 768;
      const nextDpr = nextIsMobile
        ? 1
        : Math.min(window.devicePixelRatio || 1, 1.75);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      particlesMat.uniforms.uPixelRatio.value = nextDpr;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onScroll();

    // Helper to position satellites & tethers
    const updateSatellites = (elapsed: number, focusIndex: number) => {
      const posAttr = tetherGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        const a = sat.angle + elapsed * sat.speed + scrollProgress * 2.2;
        const x = Math.cos(a) * sat.radius;
        const z = Math.sin(a) * sat.radius;
        const y = Math.sin(a * 1.3 + sat.tilt) * sat.radius * 0.25 + sat.verticalOffset * 0.3;

        sat.mesh.position.set(x, y, z);
        sat.mesh.rotation.x = elapsed * 0.8 + i;
        sat.mesh.rotation.y = elapsed * 0.6;

        const isFocused = focusIndex >= 0 && i % 4 === focusIndex % 4;
        const targetScale = isFocused ? 1.9 : 1.0;
        sat.mesh.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.1
        );
        sat.mat.opacity = isFocused ? 1.0 : focusIndex >= 0 ? 0.32 : 0.78;

        posAttr.setXYZ(i * 2, 0, 0, 0);
        posAttr.setXYZ(i * 2 + 1, x, y, z);
      }
      posAttr.needsUpdate = true;
    };

    // Reduced motion: render one refined static frame and bail out
    if (prefersReducedMotion) {
      updateSatellites(1.2, -1);
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        monolithGeo.dispose();
        monolithMat.dispose();
        cageGeo.dispose();
        cageWireGeo.dispose();
        cageMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        ringGeo3.dispose();
        ringMat3.dispose();
        satGeo.dispose();
        satellites.forEach((s) => s.mat.dispose());
        tetherGeo.dispose();
        tetherMat.dispose();
        gridGeo.dispose();
        gridMat.dispose();
        particlesGeo.dispose();
        particlesMat.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const signal = signalRef.current;
      const mobileNow = window.innerWidth < 768;
      const ch = SCENE_CHAPTERS[signal.chapter] ?? SCENE_CHAPTERS.hero;

      // Consume click/hover impulses
      if (signal.impulse !== lastImpulseSeen) {
        lastImpulseSeen = signal.impulse;
        impulseStrength = Math.min(1.3, impulseStrength + 0.72);
      }
      impulseStrength *= 0.94;

      // Pointer & orbit inertia
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
      orbitRot.x += (targetOrbitRot.x - orbitRot.x) * 0.08;
      orbitRot.y += (targetOrbitRot.y - orbitRot.y) * 0.08;

      if (!signal.interactMode) {
        targetOrbitRot.x *= 0.95;
        targetOrbitRot.y *= 0.95;
      }

      // Smooth color morphing driven by chapter or hovered project/pattern
      targetPrimary.set(signal.accentHex || ch.colorHex);
      targetSecondary.set(ch.secondaryHex);
      monolithMat.uniforms.uColorPrimary.value.lerp(targetPrimary, 0.045);
      monolithMat.uniforms.uColorSecondary.value.lerp(targetSecondary, 0.045);
      cageMat.color.lerp(targetPrimary, 0.045);
      ringMat1.color.lerp(targetPrimary, 0.045);
      ringMat2.color.lerp(targetSecondary, 0.045);
      tetherMat.color.lerp(targetSecondary, 0.045);
      gridMat.uniforms.uColor.value.lerp(targetPrimary, 0.045);

      // Update GLSL uniforms
      monolithMat.uniforms.uTime.value = elapsed;
      monolithMat.uniforms.uDistortion.value +=
        (ch.distortion + impulseStrength * 0.14 - monolithMat.uniforms.uDistortion.value) * 0.05;
      monolithMat.uniforms.uImpulse.value = impulseStrength;
      monolithMat.uniforms.uPointer.value.set(currentMouse.x, currentMouse.y);

      gridMat.uniforms.uTime.value = elapsed;
      gridMat.uniforms.uOpacity.value +=
        (ch.gridOpacity - gridMat.uniforms.uOpacity.value) * 0.05;

      particlesMat.uniforms.uTime.value = elapsed;

      // Chapter-choreographed rig & camera motion
      const goalCoreX = mobileNow ? 0 : ch.coreX;
      const goalCoreY =
        (mobileNow ? 0.9 : ch.coreY) + Math.sin(elapsed * 0.6) * 0.14;
      const goalScale = mobileNow ? ch.coreScale * 0.72 : ch.coreScale;

      coreGroup.position.x += (goalCoreX - coreGroup.position.x) * 0.045;
      coreGroup.position.y += (goalCoreY - coreGroup.position.y) * 0.045;
      coreGroup.scale.lerp(
        new THREE.Vector3(goalScale, goalScale, goalScale),
        0.045
      );

      coreGroup.rotation.x = orbitRot.x + currentMouse.y * 0.14;
      coreGroup.rotation.y =
        elapsed * 0.09 + scrollProgress * 2.4 + orbitRot.y + currentMouse.x * 0.22;

      cageMesh.rotation.y = -elapsed * 0.12 - scrollProgress * 1.1;
      cageMesh.rotation.z = elapsed * 0.05;

      ring1.rotation.z = elapsed * 0.18;
      ring2.rotation.y = -elapsed * 0.14;
      ring3.rotation.z = -elapsed * 0.09;

      updateSatellites(elapsed, signal.focusIndex);

      particles.rotation.y = elapsed * 0.014 + currentMouse.x * 0.05;
      particles.rotation.x = currentMouse.y * 0.035;

      const camGoalX = (mobileNow ? 0 : ch.camX) + currentMouse.x * 0.45;
      const camGoalY = (mobileNow ? 0.25 : ch.camY) + currentMouse.y * 0.3;
      const camGoalZ = mobileNow ? ch.camZ + 2.4 : ch.camZ;
      camera.position.x += (camGoalX - camera.position.x) * 0.04;
      camera.position.y += (camGoalY - camera.position.y) * 0.04;
      camera.position.z += (camGoalZ - camera.position.z) * 0.04;
      camera.lookAt(0, 0, -1.0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      monolithGeo.dispose();
      monolithMat.dispose();
      cageGeo.dispose();
      cageWireGeo.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      satGeo.dispose();
      satellites.forEach((s) => s.mat.dispose());
      tetherGeo.dispose();
      tetherMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [signalRef]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 overflow-hidden ${
        interactMode ? "pointer-events-auto cursor-grab active:cursor-grabbing" : "pointer-events-none"
      }`}
      ref={containerRef}
    />
  );
}
