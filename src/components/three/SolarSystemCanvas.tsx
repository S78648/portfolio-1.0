"use client";

import { useEffect, useRef, useState } from "react";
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
  STREAK_FRAGMENT_SHADER,
  STREAK_VERTEX_SHADER,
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

const ATMO_TINT: Record<string, number> = {
  rocky: 0xb0b0b0,
  venus: 0xe6c896,
  earth: 0x5ca8ff,
  mars: 0xd97b54,
  jupiter: 0xd4b08c,
  saturn: 0xe3cf9f,
  neptune: 0x5aa0ff,
};

interface MoonRuntime {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  angle: number;
  inclination: number;
}

export default function SolarSystemCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [webglFailed, setWebglFailed] = useState(false);
  const { signalRef, openPlanetPanel, setHoveredBody } = useScene();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobileInit = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobileInit,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = isMobileInit ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
    const initW = window.innerWidth;
    const initH = window.innerHeight;
    renderer.setPixelRatio(dpr);
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, initW / initH, 0.1, 300);

    const getOverviewRadius = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      if (aspect < 0.75) return 54; // Tall portrait phones fit the full solar system!
      if (aspect < 1.0) return 42;
      if (w < 1024) return 32;
      return 27.5;
    };

    const camSpherical = {
      radius: getOverviewRadius(initW, initH),
      theta: 0.45,
      phi: initW < 768 ? 0.96 : 1.05,
    };
    const targetSpherical = { ...camSpherical };
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const desiredLook = new THREE.Vector3(0, 0, 0);
    const desiredCamPos = new THREE.Vector3();

    const disposables: Array<{ dispose: () => void }> = [];
    const interactiveMeshes: THREE.Mesh[] = [];

    // 1. Deep-Space Starfield + Tilted Monochrome Milky Way Galactic Band
    const bgStars = isMobileInit ? 1000 : 2400;
    const mwStars = isMobileInit ? 450 : 1200;
    const totalStars = bgStars + mwStars;
    const starPos = new Float32Array(totalStars * 3);
    const starSize = new Float32Array(totalStars);
    const starPhase = new Float32Array(totalStars);
    const starBright = new Float32Array(totalStars);

    for (let i = 0; i < bgStars; i++) {
      const r = 56 + Math.random() * 125;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.cos(p);
      starPos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
      const hero = Math.random() > 0.94;
      starSize[i] = hero ? 2.2 + Math.random() * 1.2 : 0.65 + Math.random() * 1.3;
      starPhase[i] = Math.random() * Math.PI * 2;
      starBright[i] = hero ? 1.0 : 0.48 + Math.random() * 0.45;
    }

    // Milky Way tilted galactic plane
    const mwTilt = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0.48, 0.25, -0.62)
    );
    const tmpStar = new THREE.Vector3();
    for (let i = 0; i < mwStars; i++) {
      const idx = bgStars + i;
      const r = 72 + Math.random() * 75;
      const a = Math.random() * Math.PI * 2;
      const spreadY = (Math.random() - 0.5) * 14 * (0.4 + Math.random());
      tmpStar.set(Math.cos(a) * r, spreadY, Math.sin(a) * r).applyQuaternion(mwTilt);
      starPos[idx * 3] = tmpStar.x;
      starPos[idx * 3 + 1] = tmpStar.y;
      starPos[idx * 3 + 2] = tmpStar.z;
      starSize[idx] = 0.55 + Math.random() * 1.1;
      starPhase[idx] = Math.random() * Math.PI * 2;
      starBright[idx] = 0.22 + Math.random() * 0.35;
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
    disposables.push(starGeo, starMat);

    // 2. Subtle Monochrome Astronomical Observatory Ecliptic Reticle (degree ticks)
    const tickPositions: number[] = [];
    const tickR = 16.4;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const isMajor = i % 9 === 0;
      const inner = isMajor ? tickR - 0.65 : tickR - 0.25;
      tickPositions.push(
        Math.cos(a) * inner,
        0,
        Math.sin(a) * inner,
        Math.cos(a) * tickR,
        0,
        Math.sin(a) * tickR
      );
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(tickPositions, 3)
    );
    const tickMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    scene.add(new THREE.LineSegments(tickGeo, tickMat));
    disposables.push(tickGeo, tickMat);

    // 3. Dense Main Asteroid Belt (between Mars & Jupiter) + Outer Kuiper Belt
    const asteroidCount = isMobileInit ? 340 : 850;
    const astPos = new Float32Array(asteroidCount * 3);
    for (let i = 0; i < asteroidCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 8.15 + Math.random() * 1.15;
      astPos[i * 3] = Math.cos(a) * r;
      astPos[i * 3 + 1] = (Math.random() - 0.5) * 0.55;
      astPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const astGeo = new THREE.BufferGeometry();
    astGeo.setAttribute("position", new THREE.BufferAttribute(astPos, 3));
    const astMat = new THREE.PointsMaterial({
      color: 0x999999,
      size: isMobileInit ? 0.065 : 0.055,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const asteroidBelt = new THREE.Points(astGeo, astMat);
    scene.add(asteroidBelt);
    disposables.push(astGeo, astMat);

    const kuiperCount = isMobileInit ? 260 : 650;
    const kpPos = new Float32Array(kuiperCount * 3);
    for (let i = 0; i < kuiperCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 15.8 + Math.random() * 2.8;
      kpPos[i * 3] = Math.cos(a) * r;
      kpPos[i * 3 + 1] = (Math.random() - 0.5) * 1.4;
      kpPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const kpGeo = new THREE.BufferGeometry();
    kpGeo.setAttribute("position", new THREE.BufferAttribute(kpPos, 3));
    const kpMat = new THREE.PointsMaterial({
      color: 0x777777,
      size: 0.045,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    const kuiperBelt = new THREE.Points(kpGeo, kpMat);
    scene.add(kuiperBelt);
    disposables.push(kpGeo, kpMat);

    // Helper: Keplerian eccentric ellipse coordinate
    const ellipsePoint = (a: number, e: number, angle: number, out: THREE.Vector3) => {
      const b = a * Math.sqrt(1 - e * e);
      const focusShift = a * e;
      out.set(Math.cos(angle) * a - focusShift, 0, Math.sin(angle) * b);
      return out;
    };

    // 4. Sun + Dual Corona Halo
    const unitSphereGeo = new THREE.SphereGeometry(
      1,
      isMobileInit ? 28 : 48,
      isMobileInit ? 28 : 48
    );
    const hitGeo = new THREE.SphereGeometry(1, 10, 10);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    disposables.push(unitSphereGeo, hitGeo, hitMat);

    const sunConfig = SOLAR_BODIES[0];
    const sunGeo = new THREE.SphereGeometry(
      sunConfig.size,
      isMobileInit ? 40 : 64,
      isMobileInit ? 40 : 64
    );
    const sunMat = new THREE.ShaderMaterial({
      vertexShader: SUN_VERTEX_SHADER,
      fragmentShader: SUN_FRAGMENT_SHADER,
      uniforms: { uTime: { value: 0 }, uImpulse: { value: 0 } },
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    const coronaGeo = new THREE.PlaneGeometry(
      sunConfig.size * 5.4,
      sunConfig.size * 5.4
    );
    const coronaMat = new THREE.ShaderMaterial({
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: CORONA_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uIntensity: { value: 0.86 } },
    });
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);
    const sunGroup = new THREE.Group();
    sunGroup.add(sunMesh, coronaMesh);
    scene.add(sunGroup);

    const sunHit = new THREE.Mesh(hitGeo, hitMat);
    sunHit.scale.setScalar(sunConfig.size * 1.32);
    sunHit.userData.bodyId = "hero";
    sunGroup.add(sunHit);
    interactiveMeshes.push(sunHit);
    disposables.push(sunGeo, sunMat, coronaGeo, coronaMat);

    // Runtime store for all interactive bodies
    const bodyRuntime: Record<
      CelestialId,
      {
        pivot: THREE.Group;
        group: THREE.Group;
        mesh: THREE.Mesh;
        orbitMat?: THREE.LineBasicMaterial;
        planetMat?: THREE.ShaderMaterial;
        clouds?: THREE.Mesh;
        cloudsMat?: THREE.ShaderMaterial;
        ringMat?: THREE.ShaderMaterial;
        moons: MoonRuntime[];
        angle: number;
        radius: number;
        eccentricity: number;
        speed: number;
        size: number;
      }
    > = {} as never;

    bodyRuntime.hero = {
      pivot: sunGroup,
      group: sunGroup,
      mesh: sunMesh,
      moons: [],
      angle: 0,
      radius: 0,
      eccentricity: 0,
      speed: 0,
      size: sunConfig.size,
    };

    const moonMatShared = new THREE.ShaderMaterial({
      vertexShader: PLANET_VERTEX_SHADER,
      fragmentShader: PLANET_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uKind: { value: 8 },
        uHover: { value: 0 },
        uAtmoColor: { value: new THREE.Color(0x8a8a8a) },
      },
    });
    disposables.push(moonMatShared);

    const addMoon = (
      parent: THREE.Group,
      size: number,
      radius: number,
      speed: number,
      angle: number,
      inclination: number
    ): MoonRuntime => {
      const m = new THREE.Mesh(unitSphereGeo, moonMatShared);
      m.scale.setScalar(size);
      parent.add(m);
      return { mesh: m, radius, speed, angle, inclination };
    };

    // 5. Build All 7 Interactive Planets with Real Inclined Elliptical Orbits + Moons
    const tmpPos = new THREE.Vector3();
    SOLAR_BODIES.slice(1).forEach((cfg, idx) => {
      const pivot = new THREE.Group();
      // Give each planet a distinct ascending node & real orbital inclination
      pivot.rotation.y = idx * 0.9;
      pivot.rotation.x = THREE.MathUtils.degToRad(cfg.inclinationDeg);
      scene.add(pivot);

      const segs = 160;
      const orbitPts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        orbitPts.push(
          ellipsePoint(cfg.orbitRadius, cfg.eccentricity, a, new THREE.Vector3())
        );
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.14,
      });
      pivot.add(new THREE.LineLoop(orbitGeo, orbitMat));
      disposables.push(orbitGeo, orbitMat);

      const group = new THREE.Group();
      ellipsePoint(cfg.orbitRadius, cfg.eccentricity, cfg.initialAngle, tmpPos);
      group.position.copy(tmpPos);
      pivot.add(group);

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
      const squashY =
        cfg.kind === "saturn" ? 0.9 : cfg.kind === "jupiter" ? 0.93 : 1.0;
      mesh.scale.set(cfg.size, cfg.size * squashY, cfg.size);
      mesh.rotation.z = cfg.tilt;
      mesh.userData.bodyId = cfg.id;
      group.add(mesh);
      disposables.push(planetMat);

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
              value:
                cfg.kind === "earth"
                  ? 0.92
                  : cfg.kind === "neptune"
                    ? 0.72
                    : 0.44,
            },
          },
        });
        const atmoMesh = new THREE.Mesh(unitSphereGeo, atmoMat);
        atmoMesh.scale.setScalar(cfg.size * 1.15);
        group.add(atmoMesh);
        disposables.push(atmoMat);
      }

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.scale.setScalar(Math.max(cfg.size * 1.9, 0.78));
      hitMesh.userData.bodyId = cfg.id;
      group.add(hitMesh);
      interactiveMeshes.push(hitMesh);

      let clouds: THREE.Mesh | undefined;
      let cloudsMat: THREE.ShaderMaterial | undefined;
      let ringMat: THREE.ShaderMaterial | undefined;
      const moons: MoonRuntime[] = [];

      if (cfg.kind === "earth") {
        cloudsMat = new THREE.ShaderMaterial({
          vertexShader: EARTH_CLOUDS_VERTEX_SHADER,
          fragmentShader: EARTH_CLOUDS_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          uniforms: { uTime: { value: 0 } },
        });
        clouds = new THREE.Mesh(unitSphereGeo, cloudsMat);
        clouds.scale.setScalar(cfg.size * 1.03);
        clouds.rotation.z = cfg.tilt;
        group.add(clouds);
        disposables.push(cloudsMat);

        // Earth's Moon
        moons.push(addMoon(group, 0.14, cfg.size + 0.48, 0.75, 0.4, 0.18));
      }

      if (cfg.kind === "jupiter") {
        // 4 Galilean moons: Io, Europa, Ganymede, Callisto
        moons.push(addMoon(group, 0.06, cfg.size + 0.35, 1.3, 0.2, 0.08));
        moons.push(addMoon(group, 0.055, cfg.size + 0.56, 0.92, 1.9, -0.06));
        moons.push(addMoon(group, 0.08, cfg.size + 0.82, 0.62, 3.6, 0.04));
        moons.push(addMoon(group, 0.072, cfg.size + 1.08, 0.42, 5.1, -0.1));
      }

      if (cfg.kind === "saturn") {
        const ringGeo = new THREE.PlaneGeometry(cfg.size * 4.55, cfg.size * 4.55);
        ringMat = new THREE.ShaderMaterial({
          vertexShader: SATURN_RING_VERTEX_SHADER,
          fragmentShader: SATURN_RING_FRAGMENT_SHADER,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          uniforms: {
            uPlanetPos: { value: new THREE.Vector3() },
            uPlanetRadius: { value: cfg.size },
          },
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI * 0.43;
        ringMesh.rotation.y = 0.22;
        group.add(ringMesh);
        disposables.push(ringGeo, ringMat);

        // Titan
        moons.push(addMoon(group, 0.085, cfg.size + 1.35, 0.52, 2.2, 0.25));
      }

      if (cfg.kind === "neptune") {
        // Triton (retrograde inclined moon)
        moons.push(addMoon(group, 0.075, cfg.size + 0.52, -0.68, 1.1, 0.42));
      }

      bodyRuntime[cfg.id] = {
        pivot,
        group,
        mesh,
        orbitMat,
        planetMat,
        clouds,
        cloudsMat,
        ringMat,
        moons,
        angle: cfg.initialAngle,
        radius: cfg.orbitRadius,
        eccentricity: cfg.eccentricity,
        speed: cfg.orbitSpeed,
        size: cfg.size,
      };
    });

    // Bonus background Uranus (real 98° axial tilt + subtle vertical ring) for authentic solar system architecture
    const uranusPivot = new THREE.Group();
    uranusPivot.rotation.set(THREE.MathUtils.degToRad(0.8), 1.8, 0);
    scene.add(uranusPivot);
    const uranusOrbitPts: THREE.Vector3[] = [];
    for (let i = 0; i < 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      uranusOrbitPts.push(new THREE.Vector3(Math.cos(a) * 13.4, 0, Math.sin(a) * 13.1));
    }
    const uOrbitGeo = new THREE.BufferGeometry().setFromPoints(uranusOrbitPts);
    const uOrbitMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.07,
    });
    uranusPivot.add(new THREE.LineLoop(uOrbitGeo, uOrbitMat));
    const uranusMat = new THREE.ShaderMaterial({
      vertexShader: PLANET_VERTEX_SHADER,
      fragmentShader: PLANET_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uKind: { value: 9 },
        uHover: { value: 0 },
        uAtmoColor: { value: new THREE.Color(0x9be2ea) },
      },
    });
    const uranusGroup = new THREE.Group();
    const uranusMesh = new THREE.Mesh(unitSphereGeo, uranusMat);
    uranusMesh.scale.setScalar(0.36);
    uranusGroup.add(uranusMesh);
    const uRingGeo = new THREE.RingGeometry(0.52, 0.66, 48);
    const uRingMat = new THREE.MeshBasicMaterial({
      color: 0xb8dde2,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
    });
    const uRing = new THREE.Mesh(uRingGeo, uRingMat);
    uRing.rotation.y = Math.PI * 0.45;
    uranusGroup.add(uRing);
    uranusPivot.add(uranusGroup);
    disposables.push(uOrbitGeo, uOrbitMat, uranusMat, uRingGeo, uRingMat);

    // 6. Luminous Halley-Style Comet (Steep 24° Eccentric Orbit — ALWAYS visible right on load!)
    const cometPivot = new THREE.Group();
    cometPivot.rotation.set(THREE.MathUtils.degToRad(24), 0.72, THREE.MathUtils.degToRad(-14));
    scene.add(cometPivot);
    const cometA = 13.8;
    const cometE = 0.56;
    const cOrbitPts: THREE.Vector3[] = [];
    for (let i = 0; i < 160; i++) {
      cOrbitPts.push(ellipsePoint(cometA, cometE, (i / 160) * Math.PI * 2, new THREE.Vector3()));
    }
    const cOrbitGeo = new THREE.BufferGeometry().setFromPoints(cOrbitPts);
    const cOrbitMat = new THREE.LineBasicMaterial({
      color: 0x99ccff,
      transparent: true,
      opacity: 0.14,
    });
    cometPivot.add(new THREE.LineLoop(cOrbitGeo, cOrbitMat));

    const cometGroup = new THREE.Group();
    cometPivot.add(cometGroup);
    const cometNucleusGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const cometNucleusMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    cometGroup.add(new THREE.Mesh(cometNucleusGeo, cometNucleusMat));

    const comaGeo = new THREE.PlaneGeometry(1.45, 1.45);
    const comaMat = new THREE.ShaderMaterial({
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          // Pure Gaussian falloff fading cleanly to 0 before edge (zero hard ring!)
          float core = exp(-d * d * 18.0) * 0.95;
          float coma = exp(-d * d * 5.2) * 0.42 * smoothstep(1.0, 0.65, d);
          vec3 col = mix(vec3(0.52, 0.78, 1.0), vec3(1.0), clamp(core * 1.2, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(core + coma, 0.0, 0.95));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const comaMesh = new THREE.Mesh(comaGeo, comaMat);
    cometGroup.add(comaMesh);

    // Delicate whisper-thin natural ion tail fading smoothly into deep space
    const cometTailGeo = new THREE.PlaneGeometry(6.4, 0.78);
    cometTailGeo.translate(-3.2, 0, 0); // head at x=0, tail extends along -X
    const cometIonMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.62 },
        uHeadColor: { value: new THREE.Color(0xe6f2ff) },
        uTailColor: { value: new THREE.Color(0x5588dd) },
      },
      vertexShader: STREAK_VERTEX_SHADER,
      fragmentShader: STREAK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const cometIonMesh = new THREE.Mesh(cometTailGeo, cometIonMat);
    scene.add(cometIonMesh);
    disposables.push(
      cOrbitGeo,
      cOrbitMat,
      cometNucleusGeo,
      cometNucleusMat,
      comaGeo,
      comaMat,
      cometTailGeo,
      cometIonMat
    );

    // Helper: align a PlaneGeometry ribbon whose head is at x=0 and tail along -X
    const alignRibbon = (
      mesh: THREE.Mesh,
      headPos: THREE.Vector3,
      dirUnit: THREE.Vector3,
      camPos: THREE.Vector3
    ) => {
      const toCam = camPos.clone().sub(headPos).normalize();
      const yAxis = new THREE.Vector3().crossVectors(toCam, dirUnit).normalize();
      if (yAxis.lengthSq() < 0.0001) yAxis.set(0, 1, 0);
      const zAxis = new THREE.Vector3().crossVectors(dirUnit, yAxis).normalize();
      const basis = new THREE.Matrix4().makeBasis(dirUnit, yAxis, zAxis);
      mesh.position.copy(headPos);
      mesh.quaternion.setFromRotationMatrix(basis);
    };

    // 7. Guaranteed Visible 3D Ribbon Shooting Meteors (NO 1px THREE.Line bug!)
    const streakGeo = new THREE.PlaneGeometry(1, 1);
    streakGeo.translate(-0.5, 0, 0); // head at x=0, tail extends along -X
    disposables.push(streakGeo);

    interface RibbonMeteor {
      mesh: THREE.Mesh;
      mat: THREE.ShaderMaterial;
      pos: THREE.Vector3;
      dir: THREE.Vector3;
      speed: number;
      len: number;
      width: number;
      age: number;
      life: number;
      delay: number;
    }
    const meteorCount = isMobileInit ? 3 : 6;
    const meteors: RibbonMeteor[] = [];
    const skyForward = new THREE.Vector3();
    const skyRight = new THREE.Vector3();
    const skyUp = new THREE.Vector3();

    const getCameraFrame = () => {
      camera.updateMatrixWorld(true);
      camera.getWorldDirection(skyForward).normalize();
      skyRight.crossVectors(skyForward, camera.up).normalize();
      skyUp.crossVectors(skyRight, skyForward).normalize();
    };

    const spawnMeteor = (m: RibbonMeteor, delay = 0, preProgress = 0) => {
      getCameraFrame();
      const depth = camera.position.length() + 18 + Math.random() * 14;
      const fromRight = Math.random() > 0.4;
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * depth;
      const halfW = halfH * camera.aspect;

      const xSpan = (fromRight ? 1 : -1) * halfW * 0.92;
      const ySpan = (Math.random() * 0.95 - 0.15) * halfH;

      m.pos
        .copy(camera.position)
        .addScaledVector(skyForward, depth)
        .addScaledVector(skyRight, xSpan)
        .addScaledVector(skyUp, ySpan);

      m.dir
        .copy(skyRight)
        .multiplyScalar(fromRight ? -1 : 1)
        .addScaledVector(skyUp, -(0.28 + Math.random() * 0.25))
        .normalize();
      m.speed = 20 + Math.random() * 14;
      m.len = 4.2 + Math.random() * 3.0;
      m.width = 0.085 + Math.random() * 0.055; // crisp delicate real shooting-star streak
      m.life = 2.0 + Math.random() * 1.1;
      m.age = preProgress * m.life;
      m.pos.addScaledVector(m.dir, m.speed * m.age);
      m.delay = delay;
      m.mesh.scale.set(m.len, m.width, 1);
      m.mat.uniforms.uOpacity.value = 0;
    };

    for (let i = 0; i < meteorCount; i++) {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0.9 },
          uHeadColor: { value: new THREE.Color(0xffffff) },
          uTailColor: { value: new THREE.Color(0x9ca3af) },
        },
        vertexShader: STREAK_VERTEX_SHADER,
        fragmentShader: STREAK_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(streakGeo, mat);
      scene.add(mesh);
      disposables.push(mat);
      meteors.push({
        mesh,
        mat,
        pos: new THREE.Vector3(),
        dir: new THREE.Vector3(1, 0, 0),
        speed: 18,
        len: 5,
        width: 0.26,
        age: 0,
        life: 2.2,
        delay: 0,
      });
    }

    // 8. Natural Photographic Bolide / Fireball Meteor (pinpoint white-gold core + soft Gaussian halo + narrow tapering streak)
    const fireballGroup = new THREE.Group();
    scene.add(fireballGroup);
    const fbCoreGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const fbCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff8e6 });
    fireballGroup.add(new THREE.Mesh(fbCoreGeo, fbCoreMat));

    const fbHaloGeo = new THREE.PlaneGeometry(2.2, 2.2);
    const fbHaloMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uIntensity: { value: 0.85 } },
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float core = exp(-d * d * 24.0);
          float bloom = exp(-d * d * 6.5) * 0.45 * smoothstep(1.0, 0.55, d);
          vec3 col = mix(vec3(1.0, 0.52, 0.14), vec3(1.0, 0.96, 0.86), clamp(core * 1.4, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp((core + bloom) * uIntensity, 0.0, 0.95));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fbHalo = new THREE.Mesh(fbHaloGeo, fbHaloMat);
    fireballGroup.add(fbHalo);

    const fbStreakMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.88 },
        uHeadColor: { value: new THREE.Color(0xfff4d6) },
        uTailColor: { value: new THREE.Color(0xd96226) },
      },
      vertexShader: STREAK_VERTEX_SHADER,
      fragmentShader: STREAK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const fbStreak = new THREE.Mesh(streakGeo, fbStreakMat);
    fbStreak.scale.set(11.5, 0.68, 1);
    scene.add(fbStreak);
    disposables.push(fbCoreGeo, fbCoreMat, fbHaloGeo, fbHaloMat, fbStreakMat);

    const fireball = {
      pos: new THREE.Vector3(),
      dir: new THREE.Vector3(-1, -0.25, 0).normalize(),
      speed: 9.5,
      age: 0,
      life: 6.0,
      delay: 0,
    };

    const spawnFireball = (delay = 0, preProgress = 0) => {
      getCameraFrame();
      const depth = camera.position.length() + 18;
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * depth;
      const halfW = halfH * camera.aspect;
      const fromRight = true;

      fireball.pos
        .copy(camera.position)
        .addScaledVector(skyForward, depth)
        .addScaledVector(skyRight, halfW * 0.85)
        .addScaledVector(skyUp, halfH * 0.52);
      fireball.dir
        .copy(skyRight)
        .multiplyScalar(fromRight ? -1 : 1)
        .addScaledVector(skyUp, -0.26)
        .normalize();
      fireball.speed = (halfW * 2.1) / fireball.life;
      fireball.age = preProgress * fireball.life;
      fireball.pos.addScaledVector(fireball.dir, fireball.speed * fireball.age);
      fireball.delay = delay;
    };

    // Place camera initially so meteors, comet & fireball spawn right in frame!
    camera.position.setFromSphericalCoords(
      camSpherical.radius,
      camSpherical.phi,
      camSpherical.theta
    );
    camera.lookAt(0, 0, 0);
    // Start fireball visibly mid-flight across the upper background sky on frame 1!
    spawnFireball(0, 0.28);
    meteors.forEach((m, i) => spawnMeteor(m, i === 0 ? 0 : i * 0.85, i === 0 ? 0.38 : 0));

    // 9. Pointer Raycasting, Drag-to-Orbit, Touch Pinch-Zoom & Wheel Zoom
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-10, -10);
    let isDragging = false;
    let movedDistance = 0;
    let dragPrev = { x: 0, y: 0 };
    let lastPinchDist = 0;
    let lastImpulse = signalRef.current.impulse;
    let impulseStrength = 0;
    let currentHovered: CelestialId | null = null;

    const pickBody = (): CelestialId | null => {
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      return (hits[0]?.object.userData.bodyId as CelestialId | undefined) ?? null;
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
          0.28,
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
      if (movedDistance < 7) {
        const hit = pickBody();
        if (hit) openPlanetPanel(hit);
      }
      renderer.domElement.style.cursor = currentHovered ? "pointer" : "grab";
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && !signalRef.current.panelOpen) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        if (lastPinchDist > 0) {
          targetSpherical.radius = Math.max(
            12,
            Math.min(68, targetSpherical.radius - (dist - lastPinchDist) * 0.08)
          );
        }
        lastPinchDist = dist;
      }
    };
    const onTouchEnd = () => {
      lastPinchDist = 0;
    };

    const onWheel = (e: WheelEvent) => {
      if (signalRef.current.panelOpen) return;
      targetSpherical.radius = Math.max(
        11,
        Math.min(64, targetSpherical.radius + e.deltaY * 0.018)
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
      if (!signalRef.current.panelOpen) {
        targetSpherical.radius = getOverviewRadius(w, h);
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.style.touchAction = "none";
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("touchmove", onTouchMove, { passive: true });
    renderer.domElement.addEventListener("touchend", onTouchEnd, { passive: true });
    renderer.domElement.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // 10. Clean Collision-Free Micro-Labels (never pile up over the Sun!)
    const tempVec = new THREE.Vector3();
    const labelItems: Array<{
      id: string;
      x: number;
      y: number;
      visible: boolean;
      isHovered: boolean;
    }> = [];

    const updateLabels = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const panelOpen = signalRef.current.panelOpen;
      const isMobile = w < 768;
      labelItems.length = 0;

      SOLAR_BODIES.forEach((cfg) => {
        const el = labelRefs.current[cfg.id];
        if (!el) return;
        const rt = bodyRuntime[cfg.id];
        if (!rt || panelOpen || isMobile) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        rt.group.getWorldPosition(tempVec);
        tempVec.y += cfg.size + (cfg.kind === "sun" ? 0.58 : 0.48);
        tempVec.project(camera);

        const inFront = tempVec.z < 1 && tempVec.z > -1;
        const x = (tempVec.x * 0.5 + 0.5) * w;
        const y = (-tempVec.y * 0.5 + 0.5) * h;
        const off = x < 40 || x > w - 40 || y < 80 || y > h - 100;
        const isHovered = signalRef.current.hoveredBody === cfg.id;

        labelItems.push({ id: cfg.id, x, y, visible: inFront && !off, isHovered });
      });

      // Simple 2D vertical repulsion pass so no two planet labels overlap!
      const minDx = 68;
      const minDy = 22;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < labelItems.length; i++) {
          const a = labelItems[i];
          if (!a.visible) continue;
          for (let j = i + 1; j < labelItems.length; j++) {
            const b = labelItems[j];
            if (!b.visible) continue;
            if (Math.abs(a.x - b.x) < minDx && Math.abs(a.y - b.y) < minDy) {
              const push = (minDy - Math.abs(a.y - b.y)) * 0.55 + 2;
              if (a.y <= b.y) {
                a.y -= push;
                b.y += push;
              } else {
                a.y += push;
                b.y -= push;
              }
            }
          }
        }
      }

      labelItems.forEach((item) => {
        const el = labelRefs.current[item.id];
        if (!el) return;
        if (!item.visible) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) translate(-50%, -100%)`;
        el.style.opacity = item.isHovered ? "1" : "0.78";
        el.style.pointerEvents = "auto";
      });
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    const yAxis = new THREE.Vector3(0, 1, 0);
    const radialVec = new THREE.Vector3();
    const camDirVec = new THREE.Vector3();
    const camRightVec = new THREE.Vector3();
    const worldPosTmp = new THREE.Vector3();
    const cometWorldPos = new THREE.Vector3();
    const cometAntiSolar = new THREE.Vector3();

    const drawerWidthFraction = () => {
      const w = window.innerWidth;
      if (w < 768) return 0;
      const drawerPx = w >= 1024 ? Math.min(780, w * 0.52) : Math.min(720, w * 0.56);
      return drawerPx / w;
    };

    let rafId = 0;
    let tabHidden = false;
    let cometAngle = 0.55;
    let uranusAngle = 3.9;
    const clock = new THREE.Clock();

    const animate = () => {
      if (tabHidden) {
        rafId = 0;
        return;
      }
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
        0.84 + Math.sin(elapsed * 1.1) * 0.06 + impulseStrength * 0.2;
      coronaMesh.quaternion.copy(camera.quaternion);
      sunMesh.rotation.y += prefersReducedMotion ? 0 : dt * 0.06;

      starMat.uniforms.uTime.value = elapsed;
      moonMatShared.uniforms.uTime.value = elapsed;

      if (!prefersReducedMotion && !signal.pauseOrbits) {
        asteroidBelt.rotation.y += dt * 0.011;
        kuiperBelt.rotation.y += dt * 0.004;
        cometAngle += dt * 0.14;
        uranusAngle += dt * 0.032;
      }

      // Orbit Uranus
      uranusGroup.position.set(
        Math.cos(uranusAngle) * 13.4,
        0,
        Math.sin(uranusAngle) * 13.1
      );
      uranusMat.uniforms.uTime.value = elapsed;

      // Orbit all 7 interactive planets & their moons
      SOLAR_BODIES.slice(1).forEach((cfg) => {
        const rt = bodyRuntime[cfg.id];
        if (!rt) return;

        const isHovered = signal.hoveredBody === cfg.id;
        const isActive = signal.activeBody === cfg.id && signal.panelOpen;
        const speedMul =
          prefersReducedMotion || signal.pauseOrbits
            ? 0
            : isActive
              ? 0.05
              : isHovered
                ? 0.18
                : 1.0;

        rt.angle += rt.speed * dt * speedMul;
        ellipsePoint(rt.radius, rt.eccentricity, rt.angle, rt.group.position);
        rt.mesh.rotation.y += prefersReducedMotion ? 0 : dt * 0.24;

        if (rt.clouds && rt.cloudsMat) {
          rt.clouds.rotation.y += prefersReducedMotion ? 0 : dt * 0.31;
          rt.cloudsMat.uniforms.uTime.value = elapsed;
        }

        rt.moons.forEach((m) => {
          m.angle += m.speed * dt * (prefersReducedMotion || signal.pauseOrbits ? 0 : 1);
          m.mesh.position.set(
            Math.cos(m.angle) * m.radius,
            Math.sin(m.angle) * m.radius * Math.sin(m.inclination),
            Math.sin(m.angle) * m.radius
          );
        });

        if (rt.ringMat) {
          rt.group.getWorldPosition(worldPosTmp);
          rt.ringMat.uniforms.uPlanetPos.value.copy(worldPosTmp);
        }

        if (rt.planetMat) {
          rt.planetMat.uniforms.uTime.value = elapsed;
          const targetHover = isHovered || isActive ? 1.0 : 0.0;
          rt.planetMat.uniforms.uHover.value +=
            (targetHover - rt.planetMat.uniforms.uHover.value) * 0.1;
        }

        if (rt.orbitMat) {
          const goalOp = isActive ? 0.65 : isHovered ? 0.5 : 0.14;
          rt.orbitMat.opacity += (goalOp - rt.orbitMat.opacity) * 0.1;
        }
      });

      // Comet position + bright billboarded anti-solar tail (ALWAYS visible!)
      ellipsePoint(cometA, cometE, cometAngle, cometGroup.position);
      cometGroup.updateWorldMatrix(true, false);
      cometGroup.getWorldPosition(cometWorldPos);
      comaMesh.quaternion.copy(camera.quaternion);
      cometAntiSolar.copy(cometWorldPos).normalize().negate();
      cometIonMat.uniforms.uTime.value = elapsed;
      alignRibbon(cometIonMesh, cometWorldPos, cometAntiSolar, camera.position);
      // Shift comet tail origin so its bright head (x = 0 on plane) matches the nucleus accurately
      cometIonMesh.position.addScaledVector(cometAntiSolar, 0.1);

      // Update Fireball Meteor (Bolide) — visible even on reduced motion (statically posed mid-sky!)
      fireballGroup.position.copy(fireball.pos);
      fbHalo.quaternion.copy(camera.quaternion);
      fbHaloMat.uniforms.uTime.value = elapsed;
      fbStreakMat.uniforms.uTime.value = elapsed;
      alignRibbon(fbStreak, fireball.pos, fireball.dir, camera.position);

      if (!prefersReducedMotion) {
        if (fireball.delay > 0) {
          fireball.delay -= dt;
          fbHaloMat.uniforms.uIntensity.value = 0;
          fbStreakMat.uniforms.uOpacity.value = 0;
          fireballGroup.visible = false;
          fbStreak.visible = false;
        } else {
          fireballGroup.visible = true;
          fbStreak.visible = true;
          fireball.age += dt;
          if (fireball.age >= fireball.life) {
            spawnFireball(2.2 + Math.random() * 2.5, 0);
          } else {
            fireball.pos.addScaledVector(fireball.dir, fireball.speed * dt);
            const fade = Math.sin((fireball.age / fireball.life) * Math.PI);
            fbHaloMat.uniforms.uIntensity.value = fade * 1.05;
            fbStreakMat.uniforms.uOpacity.value = fade * 0.96;
          }
        }

        // Update 3D ribbon shooting meteors
        for (let i = 0; i < meteors.length; i++) {
          const m = meteors[i];
          m.mat.uniforms.uTime.value = elapsed;
          if (m.delay > 0) {
            m.delay -= dt;
            m.mat.uniforms.uOpacity.value = 0;
            continue;
          }
          m.age += dt;
          if (m.age >= m.life) {
            spawnMeteor(m, 0.7 + Math.random() * 2.2, 0);
            continue;
          }
          m.pos.addScaledVector(m.dir, m.speed * dt);
          const fade = Math.sin((m.age / m.life) * Math.PI);
          m.mat.uniforms.uOpacity.value = fade * 0.95;
          alignRibbon(m.mesh, m.pos, m.dir, camera.position);
        }
      } else {
        // Static serene display so meteors & fireball remain visible!
        fbHaloMat.uniforms.uIntensity.value = 0.85;
        fbStreakMat.uniforms.uOpacity.value = 0.9;
        fireballGroup.visible = true;
        fbStreak.visible = true;
        if (meteors[0]) {
          meteors[0].mat.uniforms.uOpacity.value = 0.85;
          alignRibbon(meteors[0].mesh, meteors[0].pos, meteors[0].dir, camera.position);
        }
      }

      // Camera positioning (consistent sunlit left-side framing on desktop, upper window on mobile)
      if (signal.panelOpen) {
        const activeId = signal.activeBody;
        const activeRt = bodyRuntime[activeId] ?? bodyRuntime.hero;
        activeRt.group.getWorldPosition(worldPosTmp);
        const w = window.innerWidth;
        const mobileNow = w < 768;

        const visualRadius =
          activeId === "credentials"
            ? activeRt.size * 2.15
            : activeId === "projects" || activeId === "tech-stack"
              ? activeRt.size * 1.5
              : activeRt.size;

        const fovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
        const dist = Math.max(
          (visualRadius / Math.tan(fovRad)) * (mobileNow ? 3.1 : 2.35),
          2.6
        );

        if (activeId === "hero" || worldPosTmp.lengthSq() < 0.001) {
          camDirVec.set(0.28, 0.2, 0.94).normalize();
        } else {
          radialVec.copy(worldPosTmp).negate().normalize();
          camDirVec.copy(radialVec).applyAxisAngle(yAxis, 0.62);
          camDirVec.y = 0.22;
          camDirVec.normalize();
        }

        camRightVec.crossVectors(upVec, camDirVec).normalize();

        if (mobileNow) {
          const halfH = Math.tan(fovRad) * dist;
          desiredLook.copy(worldPosTmp);
          // Shift lookTarget DOWN so the planet appears cleanly in the top ~36% above the mobile bottom sheet
          desiredLook.y -= halfH * 0.62;
          desiredCamPos.copy(desiredLook).addScaledVector(camDirVec, dist);
        } else {
          const halfW = Math.tan(fovRad) * dist * camera.aspect;
          const dw = drawerWidthFraction();
          const railLeftFraction = Math.min(132 / w, 0.14);
          const visibleCenter = (railLeftFraction + (1 - dw)) * 0.5;
          const targetNdcX = visibleCenter * 2 - 1;
          const shiftRight = -targetNdcX * halfW;

          desiredLook.copy(worldPosTmp).addScaledVector(camRightVec, shiftRight);
          desiredCamPos.copy(desiredLook).addScaledVector(camDirVec, dist);
        }
      } else {
        if (!isDragging && !prefersReducedMotion && !signal.pauseOrbits) {
          targetSpherical.theta += dt * 0.018;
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

    const onVisibilityChange = () => {
      tabHidden = document.hidden;
      if (tabHidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        clock.getDelta(); // reset delta spike after returning to tab
        animate();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    animate();

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (rafId) window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("touchmove", onTouchMove);
      renderer.domElement.removeEventListener("touchend", onTouchEnd);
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
      {webglFailed && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 flex items-center justify-center bg-black px-6 text-center"
        >
          <p className="font-code-md text-xs uppercase tracking-[0.16em] text-neutral-500">
            WebGL unavailable — use the planet dock below to browse all sections.
          </p>
        </div>
      )}
      <div
        aria-label="Interactive 3D solar system portfolio"
        className="fixed inset-0 z-0 overflow-hidden"
        ref={containerRef}
      />

      {/* Minimal Collision-Free Monochrome Micro-Labels (hidden on mobile & while drawer is open) */}
      <div className="hidden md:block fixed inset-0 z-10 pointer-events-none overflow-hidden">
        {SOLAR_BODIES.map((body) => (
          <button
            key={body.id}
            aria-label={`Open ${body.planetName} — ${body.label}`}
            className="absolute top-0 left-0 flex items-center gap-1.5 px-1.5 py-0.5 text-[9px] font-code-md uppercase tracking-[0.18em] text-white/85 hover:text-white transition-opacity duration-150 cursor-pointer whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]"
            onClick={() => openPlanetPanel(body.id)}
            onMouseEnter={() => setHoveredBody(body.id)}
            onMouseLeave={() => setHoveredBody(null)}
            ref={(el) => {
              labelRefs.current[body.id] = el;
            }}
            style={{ opacity: 0, willChange: "transform, opacity" }}
            type="button"
          >
            <span className="w-1 h-1 rounded-full bg-white" />
            <span>{body.planetName}</span>
          </button>
        ))}
      </div>
    </>
  );
}
