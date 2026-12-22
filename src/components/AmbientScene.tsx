"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function AmbientScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 11;

    // Group holding geometric core (positioned subtly right-of-center)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(width >= 1024 ? 3.4 : 0, 0.6, -1.5);
    scene.add(coreGroup);

    // Outer wireframe icosahedron (emerald)
    const outerGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const outerWireGeo = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x4edea3,
      transparent: true,
      opacity: 0.14,
    });
    const outerMesh = new THREE.LineSegments(outerWireGeo, outerMat);
    coreGroup.add(outerMesh);

    // Inner wireframe octahedron (cyan)
    const innerGeo = new THREE.OctahedronGeometry(1.45, 0);
    const innerWireGeo = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x4cd7f6,
      transparent: true,
      opacity: 0.18,
    });
    const innerMesh = new THREE.LineSegments(innerWireGeo, innerMat);
    coreGroup.add(innerMesh);

    // Subtle orbital ring (amber)
    const ringGeo = new THREE.TorusGeometry(3.45, 0.012, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffb95f,
      transparent: true,
      opacity: 0.16,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = Math.PI * 0.18;
    coreGroup.add(ringMesh);

    // Ambient floating node particles across viewport
    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x4edea3),
      new THREE.Color(0x4cd7f6),
      new THREE.Color(0xffb95f),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 24;
      positions[i3 + 1] = (Math.random() - 0.5) * 18;
      positions[i3 + 2] = (Math.random() - 0.5) * 12 - 2;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Network connections between nearby particles
    const linePositions: number[] = [];
    const maxDistSq = 3.2 * 3.2;

    for (let i = 0; i < particleCount; i++) {
      const ax = positions[i * 3];
      const ay = positions[i * 3 + 1];
      const az = positions[i * 3 + 2];

      for (let j = i + 1; j < particleCount; j++) {
        const bx = positions[j * 3];
        const by = positions[j * 3 + 1];
        const bz = positions[j * 3 + 2];
        const dx = ax - bx;
        const dy = ay - by;
        const dz = az - bz;

        if (dx * dx + dy * dy + dz * dz < maxDistSq) {
          linePositions.push(ax, ay, az, bx, by, bz);
        }
      }
    }

    const networkGeo = new THREE.BufferGeometry();
    networkGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const networkMat = new THREE.LineBasicMaterial({
      color: 0x4edea3,
      transparent: true,
      opacity: 0.06,
      depthWrite: false,
    });
    const networkLines = new THREE.LineSegments(networkGeo, networkMat);
    scene.add(networkLines);

    // Pointer parallax & scroll tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      coreGroup.position.x = w >= 1024 ? 3.4 : 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onScroll();

    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.04;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.04;

      outerMesh.rotation.y = elapsed * 0.09 + scrollProgress * 1.4;
      outerMesh.rotation.x = elapsed * 0.045;

      innerMesh.rotation.y = -elapsed * 0.16;
      innerMesh.rotation.z = elapsed * 0.08 + scrollProgress * 1.1;

      ringMesh.rotation.z = elapsed * 0.1;

      coreGroup.position.y = 0.6 - scrollProgress * 2.2 + Math.sin(elapsed * 0.5) * 0.18;

      particles.rotation.y = elapsed * 0.015 + currentMouse.x * 0.06;
      particles.rotation.x = currentMouse.y * 0.04;
      networkLines.rotation.y = particles.rotation.y;
      networkLines.rotation.x = particles.rotation.x;

      camera.position.x = currentMouse.x * 0.55;
      camera.position.y = currentMouse.y * 0.4;
      camera.lookAt(0, 0, -1);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      outerGeo.dispose();
      outerWireGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerWireGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      networkGeo.dispose();
      networkMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      ref={containerRef}
    />
  );
}
