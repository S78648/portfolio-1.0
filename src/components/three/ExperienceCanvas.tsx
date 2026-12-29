"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { CHAPTER_NODES, SCENE_CHAPTERS } from "@/data/portfolio";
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

    const monolithGeo = new THREE.IcosahedronGeometry(1.56, isMobile ? 3 : 5);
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
    const cageGeo = new THREE.IcosahedronGeometry(2.08, 1);
    const cageWireGeo = new THREE.WireframeGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x4edea3,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    const cageMesh = new THREE.LineSegments(cageWireGeo, cageMat);
    coreGroup.add(cageMesh);

    // 3. Dedicated chapter orbital circle with 8 synced section nodes
    const chapterRingGroup = new THREE.Group();
    chapterRingGroup.rotation.x = Math.PI * 0.14;
    coreGroup.add(chapterRingGroup);

    const chapterRingRadius = 2.95;
    const chapterRingGeo = new THREE.TorusGeometry(
      chapterRingRadius,
      0.014,
      10,
      isMobile ? 72 : 128
    );
    const chapterRingMat = new THREE.MeshBasicMaterial({
      color: 0x4edea3,
      transparent: true,
      opacity: 0.36,
    });
    const chapterRingMesh = new THREE.Mesh(chapterRingGeo, chapterRingMat);
    chapterRingGroup.add(chapterRingMesh);

    const chapterNodeGeo = new THREE.OctahedronGeometry(0.115, 0);
    const chapterNodes: Array<{
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      haloMat: THREE.MeshBasicMaterial;
      angle: number;
      baseColor: THREE.Color;
    }> = [];
    const haloGeo = new THREE.RingGeometry(0.16, 0.21, 24);

    const nodeTetherPositions = new Float32Array(CHAPTER_NODES.length * 2 * 3);
    CHAPTER_NODES.forEach((node, i) => {
      const angle = (i / CHAPTER_NODES.length) * Math.PI * 2;
      const x = Math.cos(angle) * chapterRingRadius;
      const y = Math.sin(angle) * chapterRingRadius;
      const baseColor = new THREE.Color(node.accentHex);

      const mat = new THREE.MeshBasicMaterial({
        color: baseColor.clone(),
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(chapterNodeGeo, mat);
      mesh.position.set(x, y, 0);
      chapterRingGroup.add(mesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: baseColor.clone(),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(x, y, 0);
      chapterRingGroup.add(halo);

      nodeTetherPositions[i * 6] = 0;
      nodeTetherPositions[i * 6 + 1] = 0;
      nodeTetherPositions[i * 6 + 2] = 0;
      nodeTetherPositions[i * 6 + 3] = x;
      nodeTetherPositions[i * 6 + 4] = y;
      nodeTetherPositions[i * 6 + 5] = 0;

      chapterNodes.push({ mesh, halo, mat, haloMat, angle, baseColor });
    });

    const tetherGeo = new THREE.BufferGeometry();
    tetherGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(nodeTetherPositions, 3)
    );
    const tetherMat = new THREE.LineBasicMaterial({
      color: 0x4cd7f6,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    const tetherLines = new THREE.LineSegments(tetherGeo, tetherMat);
    chapterRingGroup.add(tetherLines);

    // Secondary ambient gyro rings
    const ringGeo2 = new THREE.TorusGeometry(3.55, 0.007, 8, isMobile ? 64 : 112);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x4cd7f6,
      transparent: true,
      opacity: 0.16,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.z = Math.PI * 0.2;
    coreGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(4.05, 0.005, 6, isMobile ? 56 : 96);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0xffb95f,
      transparent: true,
      opacity: 0.11,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.x = Math.PI * 0.28;
    ring3.rotation.y = -Math.PI * 0.26;
    coreGroup.add(ring3);

    // 4. Perspective horizon shader grid (spatial depth floor)
    const gridGeo = new THREE.PlaneGeometry(
      38,
      38,
      isMobile ? 16 : 36,
      isMobile ? 16 : 36
    );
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

    // 5. GLSL soft glowing particle depth lattice
    const particleCount = isMobile ? 90 : 210;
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

    // State
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollProgress = 0;
    let lastImpulseSeen = signalRef.current.impulse;
    let impulseStrength = 0;
    let smoothedRingAngle = 0;

    // Optional manual orbit rotation when user enables 3D Orbit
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

    const cleanup = () => {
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
      chapterRingGeo.dispose();
      chapterRingMat.dispose();
      chapterNodeGeo.dispose();
      haloGeo.dispose();
      chapterNodes.forEach((n) => {
        n.mat.dispose();
        n.haloMat.dispose();
      });
      tetherGeo.dispose();
      tetherMat.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };

    // Reduced motion: render one refined static frame
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return cleanup;
    }

    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const signal = signalRef.current;
      const mobileNow = window.innerWidth < 768;
      const ch = SCENE_CHAPTERS[signal.chapter] ?? SCENE_CHAPTERS.hero;

      if (signal.impulse !== lastImpulseSeen) {
        lastImpulseSeen = signal.impulse;
        impulseStrength = Math.min(1.3, impulseStrength + 0.78);
      }
      impulseStrength *= 0.94;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
      orbitRot.x += (targetOrbitRot.x - orbitRot.x) * 0.08;
      orbitRot.y += (targetOrbitRot.y - orbitRot.y) * 0.08;

      if (!signal.interactMode) {
        targetOrbitRot.x *= 0.95;
        targetOrbitRot.y *= 0.95;
      }

      // Smooth color morphing driven by active chapter / hovered card
      targetPrimary.set(signal.accentHex || ch.colorHex);
      targetSecondary.set(ch.secondaryHex);
      monolithMat.uniforms.uColorPrimary.value.lerp(targetPrimary, 0.05);
      monolithMat.uniforms.uColorSecondary.value.lerp(targetSecondary, 0.05);
      cageMat.color.lerp(targetPrimary, 0.05);
      chapterRingMat.color.lerp(targetPrimary, 0.05);
      ringMat2.color.lerp(targetSecondary, 0.05);
      tetherMat.color.lerp(targetSecondary, 0.05);
      gridMat.uniforms.uColor.value.lerp(targetPrimary, 0.05);

      monolithMat.uniforms.uTime.value = elapsed;
      monolithMat.uniforms.uDistortion.value +=
        (ch.distortion +
          impulseStrength * 0.16 -
          monolithMat.uniforms.uDistortion.value) *
        0.055;
      monolithMat.uniforms.uImpulse.value = impulseStrength;
      monolithMat.uniforms.uPointer.value.set(currentMouse.x, currentMouse.y);

      gridMat.uniforms.uTime.value = elapsed;
      gridMat.uniforms.uOpacity.value +=
        (ch.gridOpacity - gridMat.uniforms.uOpacity.value) * 0.05;
      particlesMat.uniforms.uTime.value = elapsed;

      // Sync primary orbital circle rotation so active chapter node faces front
      const targetRingAngle =
        -(signal.chapterIdx / CHAPTER_NODES.length) * Math.PI * 2 +
        signal.orbitDragOffset;
      let deltaAngle = targetRingAngle - smoothedRingAngle;
      while (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
      while (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;
      smoothedRingAngle += deltaAngle * 0.085;
      chapterRingGroup.rotation.z = smoothedRingAngle;

      // Animate the 8 chapter nodes along the ring
      for (let i = 0; i < chapterNodes.length; i++) {
        const cn = chapterNodes[i];
        const isCurrent = i === signal.chapterIdx;
        const isFocused = signal.focusIndex >= 0 && i === signal.focusIndex % 8;
        const pulse = isCurrent ? 1.85 + Math.sin(elapsed * 3.6) * 0.18 : isFocused ? 1.45 : 0.92;
        cn.mesh.scale.lerp(new THREE.Vector3(pulse, pulse, pulse), 0.12);
        cn.mesh.rotation.x = elapsed * (isCurrent ? 1.6 : 0.5) + i;
        cn.mesh.rotation.y = elapsed * (isCurrent ? 1.2 : 0.4);
        cn.mat.opacity = isCurrent ? 1.0 : isFocused ? 0.9 : 0.45;
        cn.halo.scale.lerp(
          new THREE.Vector3(isCurrent ? 2.2 + Math.sin(elapsed * 2.8) * 0.3 : 1, isCurrent ? 2.2 + Math.sin(elapsed * 2.8) * 0.3 : 1, 1),
          0.12
        );
        cn.haloMat.opacity = isCurrent ? 0.72 : 0.0;
      }

      // Position master rig
      const goalCoreX = mobileNow ? 0 : signal.viewMode === "orbit" ? 2.15 : ch.coreX;
      const goalCoreY =
        (mobileNow ? 1.05 : ch.coreY) + Math.sin(elapsed * 0.6) * 0.13;
      const goalScale = mobileNow ? ch.coreScale * 0.68 : ch.coreScale * 0.96;

      coreGroup.position.x += (goalCoreX - coreGroup.position.x) * 0.045;
      coreGroup.position.y += (goalCoreY - coreGroup.position.y) * 0.045;
      coreGroup.scale.lerp(
        new THREE.Vector3(goalScale, goalScale, goalScale),
        0.045
      );

      monolithMesh.rotation.y =
        elapsed * 0.12 +
        (signal.chapterIdx / CHAPTER_NODES.length) * Math.PI * 2 +
        scrollProgress * 1.4 +
        orbitRot.y;
      monolithMesh.rotation.x = orbitRot.x + currentMouse.y * 0.14;
      coreGroup.rotation.x = orbitRot.x + currentMouse.y * 0.09;
      coreGroup.rotation.y = orbitRot.y + currentMouse.x * 0.14;

      cageMesh.rotation.y = -elapsed * 0.11;
      cageMesh.rotation.z = elapsed * 0.05;
      ring2.rotation.y = -elapsed * 0.12;
      ring3.rotation.z = -elapsed * 0.08;

      particles.rotation.y = elapsed * 0.014 + currentMouse.x * 0.05;
      particles.rotation.x = currentMouse.y * 0.035;

      const camGoalX = (mobileNow ? 0 : ch.camX * 0.65) + currentMouse.x * 0.42;
      const camGoalY = (mobileNow ? 0.25 : ch.camY * 0.65) + currentMouse.y * 0.28;
      const camGoalZ = mobileNow ? ch.camZ + 2.4 : signal.viewMode === "orbit" ? 8.8 : ch.camZ;
      camera.position.x += (camGoalX - camera.position.x) * 0.04;
      camera.position.y += (camGoalY - camera.position.y) * 0.04;
      camera.position.z += (camGoalZ - camera.position.z) * 0.04;
      camera.lookAt(0, 0, -1.0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      cleanup();
    };
  }, [signalRef]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 overflow-hidden ${
        interactMode
          ? "pointer-events-auto cursor-grab active:cursor-grabbing"
          : "pointer-events-none"
      }`}
      ref={containerRef}
    />
  );
}
