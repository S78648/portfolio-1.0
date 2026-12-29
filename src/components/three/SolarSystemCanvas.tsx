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

    // 2b. Luminous Icy Comet on a Tilted Elliptical Orbit (real anti-solar ion tail + curved dust tail)
    const cometGroup = new THREE.Group();
    scene.add(cometGroup);

    const cometOrbitRx = 14.8 * orbitScale;
    const cometOrbitRz = 7.4 * orbitScale;
    const cometTiltX = 0.34;
    const cometTiltZ = -0.22;
    const cometPivot = new THREE.Group();
    cometPivot.rotation.set(cometTiltX, 0.55, cometTiltZ);
    scene.add(cometPivot);
    cometPivot.add(cometGroup);

    // Subtle faint elliptical path for the comet
    const cOrbitPts: THREE.Vector3[] = [];
    for (let i = 0; i < 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      cOrbitPts.push(
        new THREE.Vector3(
          Math.cos(a) * cometOrbitRx,
          0,
          Math.sin(a) * cometOrbitRz
        )
      );
    }
    const cOrbitGeo = new THREE.BufferGeometry().setFromPoints(cOrbitPts);
    const cOrbitMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
    });
    cometPivot.add(new THREE.LineLoop(cOrbitGeo, cOrbitMat));

    const cometNucleusGeo = new THREE.IcosahedronGeometry(0.14, 1);
    const cometNucleusMat = new THREE.MeshBasicMaterial({ color: 0xeef6ff });
    const cometNucleus = new THREE.Mesh(cometNucleusGeo, cometNucleusMat);
    cometGroup.add(cometNucleus);

    // Soft radiant coma halo
    const comaGeo = new THREE.PlaneGeometry(1.15, 1.15);
    const comaMat = new THREE.ShaderMaterial({
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float a = exp(-d * d * 5.8) * 0.72 + pow(max(1.0 - d, 0.0), 3.0) * 0.25;
          vec3 col = mix(vec3(0.55, 0.78, 1.0), vec3(1.0, 1.0, 1.0), clamp(1.0 - d * 1.4, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(a, 0.0, 0.85));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const comaMesh = new THREE.Mesh(comaGeo, comaMat);
    cometGroup.add(comaMesh);

    // Ion tail (always points away from the Sun) & wider dust tail
    const makeTailGeo = (len: number, rEnd: number) => {
      const geo = new THREE.ConeGeometry(rEnd, len, 16, 1, true);
      // Tip sits at origin, widens outward along +Y
      geo.translate(0, len * 0.5, 0);
      geo.rotateX(Math.PI * 0.5); // points along +Z
      return geo;
    };
    const ionTailGeo = makeTailGeo(4.2, 0.34);
    const ionTailMat = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        varying float vAlong;
        void main() {
          vAlong = clamp(position.z / 4.2, 0.0, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlong;
        void main() {
          float fade = pow(1.0 - vAlong, 2.1);
          vec3 col = mix(vec3(0.92, 0.96, 1.0), vec3(0.45, 0.70, 1.0), vAlong);
          gl_FragColor = vec4(col, fade * 0.42);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const ionTail = new THREE.Mesh(ionTailGeo, ionTailMat);
    scene.add(ionTail);

    const dustTailGeo = makeTailGeo(3.2, 0.58);
    const dustTailMat = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        varying float vAlong;
        void main() {
          vAlong = clamp(position.z / 3.2, 0.0, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlong;
        void main() {
          float fade = pow(1.0 - vAlong, 2.5);
          gl_FragColor = vec4(vec3(0.88, 0.88, 0.90), fade * 0.24);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const dustTail = new THREE.Mesh(dustTailGeo, dustTailMat);
    scene.add(dustTail);

    // 2c. Shooting Meteors Pool (zero GC per frame)
    const meteorCount = isMobile ? 4 : 7;
    interface Meteor {
      line: THREE.Line;
      geo: THREE.BufferGeometry;
      mat: THREE.LineBasicMaterial;
      head: THREE.Mesh;
      headMat: THREE.MeshBasicMaterial;
      pos: THREE.Vector3;
      vel: THREE.Vector3;
      age: number;
      life: number;
      delay: number;
      tailLen: number;
    }
    const meteors: Meteor[] = [];
    const meteorHeadGeo = new THREE.SphereGeometry(0.11, 8, 8);
    const meteorColorArr = new Float32Array([1, 1, 1, 0.78, 0.82, 0.9, 0.0, 0.0, 0.0]);
    const skyForward = new THREE.Vector3();
    const skyRight = new THREE.Vector3();
    const skyUp = new THREE.Vector3();

    const getCameraFrame = () => {
      camera.updateMatrixWorld(true);
      camera.getWorldDirection(skyForward).normalize();
      skyRight.crossVectors(skyForward, camera.up).normalize();
      skyUp.crossVectors(skyRight, skyForward).normalize();
    };

    const resetMeteor = (m: Meteor, initialDelay?: number) => {
      getCameraFrame();
      // Place directly in the visible background behind the solar system (works from ANY orbit angle!)
      const depth = camera.position.length() + 14 + Math.random() * 14;
      const fromRight = Math.random() > 0.5;
      const xOffset = (fromRight ? 1 : -1) * (16 + Math.random() * 12);
      const yOffset = (Math.random() - 0.15) * 14;

      m.pos
        .copy(camera.position)
        .addScaledVector(skyForward, depth)
        .addScaledVector(skyRight, xOffset)
        .addScaledVector(skyUp, yOffset);

      const speed = 22 + Math.random() * 16;
      m.vel
        .copy(skyRight)
        .multiplyScalar(fromRight ? -1 : 1)
        .addScaledVector(skyUp, -(0.32 + Math.random() * 0.28))
        .normalize()
        .multiplyScalar(speed);

      m.tailLen = 4.2 + Math.random() * 3.4;
      m.age = 0;
      m.life = 1.6 + Math.random() * 1.1;
      m.delay = initialDelay ?? 0.8 + Math.random() * 2.8;
      m.mat.opacity = 0;
      m.headMat.opacity = 0;
    };

    for (let i = 0; i < meteorCount; i++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(9), 3));
      geo.setAttribute("color", new THREE.BufferAttribute(meteorColorArr.slice(), 3));
      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);

      const headMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const head = new THREE.Mesh(meteorHeadGeo, headMat);
      scene.add(head);

      const meteor: Meteor = {
        line,
        geo,
        mat,
        head,
        headMat,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        age: 0,
        life: 1.5,
        delay: 0,
        tailLen: 3.5,
      };
      resetMeteor(meteor, 0.3 + i * 0.9);
      meteors.push(meteor);
    }

    // 2d. Cinematic Fireball Meteor (Bolide) streaking across the deep background
    const fireballGroup = new THREE.Group();
    scene.add(fireballGroup);

    const fbCoreGeo = new THREE.IcosahedronGeometry(isMobile ? 0.34 : 0.52, 2);
    const fbCoreMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          vPos = normalize(position);
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          float crack = abs(sin(vPos.x * 11.0 + uTime * 2.0) * cos(vPos.y * 13.0 - uTime * 1.6) * sin(vPos.z * 9.0));
          float heat = smoothstep(0.08, 0.55, crack);
          vec3 crust = vec3(0.28, 0.08, 0.02);
          vec3 molten = vec3(1.0, 0.52, 0.08);
          vec3 whiteHot = vec3(1.0, 0.96, 0.80);
          vec3 col = mix(crust, molten, heat);
          col = mix(col, whiteHot, smoothstep(0.55, 0.92, heat + 0.22));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const fbCore = new THREE.Mesh(fbCoreGeo, fbCoreMat);
    fireballGroup.add(fbCore);

    const fbHaloGeo = new THREE.PlaneGeometry(isMobile ? 3.2 : 4.8, isMobile ? 3.2 : 4.8);
    const fbHaloMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
      vertexShader: CORONA_VERTEX_SHADER,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec2 c = vUv - 0.5;
          float d = length(c) * 2.0;
          float ang = atan(c.y, c.x);
          float flicker = 0.86 + 0.14 * sin(ang * 9.0 + uTime * 7.0) * cos(ang * 5.0 - uTime * 5.0);
          float core = exp(-d * d * 8.0);
          float glow = pow(max(1.0 - d, 0.0), 2.8) * 0.68 * flicker;
          vec3 col = mix(vec3(0.96, 0.28, 0.03), vec3(1.0, 0.82, 0.35), clamp(1.0 - d * 1.15, 0.0, 1.0));
          col = mix(col, vec3(1.0, 0.98, 0.9), core);
          gl_FragColor = vec4(col, clamp((core + glow) * uOpacity, 0.0, 0.95));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fbHalo = new THREE.Mesh(fbHaloGeo, fbHaloMat);
    fireballGroup.add(fbHalo);

    const fbTailLen = isMobile ? 10.5 : 16.5;
    const fbTailGeo = makeTailGeo(fbTailLen, isMobile ? 0.85 : 1.25);
    const fbTailMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
      vertexShader: /* glsl */ `
        varying float vAlong;
        varying vec2 vUv;
        void main() {
          vAlong = clamp(position.z / ${fbTailLen.toFixed(1)}, 0.0, 1.0);
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uOpacity;
        varying float vAlong;
        varying vec2 vUv;
        void main() {
          float turb = 0.72 + 0.28 * sin(vAlong * 28.0 - uTime * 14.0) * cos(vUv.x * 18.0 + uTime * 6.0);
          float fade = pow(1.0 - vAlong, 1.85) * turb;
          vec3 head = vec3(1.0, 0.96, 0.78);
          vec3 mid = vec3(1.0, 0.48, 0.06);
          vec3 end = vec3(0.68, 0.14, 0.02);
          vec3 col = mix(head, mid, smoothstep(0.0, 0.35, vAlong));
          col = mix(col, end, smoothstep(0.32, 0.92, vAlong));
          gl_FragColor = vec4(col, clamp(fade * 0.72 * uOpacity, 0.0, 0.9));
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const fbTail = new THREE.Mesh(fbTailGeo, fbTailMat);
    scene.add(fbTail);

    // Shedding ember sparks behind the fireball
    const emberCount = isMobile ? 20 : 38;
    const emberOffsets = new Float32Array(emberCount * 3);
    const emberSeeds = new Float32Array(emberCount);
    for (let i = 0; i < emberCount; i++) {
      emberSeeds[i] = Math.random();
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute("position", new THREE.BufferAttribute(emberOffsets, 3));
    const emberMat = new THREE.PointsMaterial({
      color: 0xff8a2b,
      size: isMobile ? 0.14 : 0.18,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const emberPoints = new THREE.Points(emberGeo, emberMat);
    scene.add(emberPoints);

    const fireballState = {
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      side: new THREE.Vector3(),
      age: 0,
      life: 5.8,
      delay: 1.0, // starts sweeping almost immediately on load
    };
    const resetFireball = (initialDelay?: number) => {
      getCameraFrame();
      const depth = camera.position.length() + 18;
      const fromRight = Math.random() > 0.3;
      const xStart = (fromRight ? 1 : -1) * (isMobile ? 18 : 26);
      const yStart = (Math.random() * 0.6 + 0.15) * (isMobile ? 11 : 13);

      fireballState.pos
        .copy(camera.position)
        .addScaledVector(skyForward, depth)
        .addScaledVector(skyRight, xStart)
        .addScaledVector(skyUp, yStart);

      fireballState.dir
        .copy(skyRight)
        .multiplyScalar(fromRight ? -1 : 1)
        .addScaledVector(skyUp, -(0.24 + Math.random() * 0.14))
        .normalize();
      fireballState.vel.copy(fireballState.dir).multiplyScalar(isMobile ? 8.5 : 11.5);
      fireballState.side.copy(skyUp);
      fireballState.age = 0;
      fireballState.life = 5.4;
      fireballState.delay = initialDelay ?? 2.6 + Math.random() * 2.5;
      fbHaloMat.uniforms.uOpacity.value = 0;
      fbTailMat.uniforms.uOpacity.value = 0;
      emberMat.opacity = 0;
      fireballGroup.visible = false;
      fbTail.visible = false;
      emberPoints.visible = false;
    };
    resetFireball(0.25);

    const disposables: Array<{ dispose: () => void }> = [
      starGeo,
      starMat,
      astGeo,
      astMat,
      cOrbitGeo,
      cOrbitMat,
      cometNucleusGeo,
      cometNucleusMat,
      comaGeo,
      comaMat,
      ionTailGeo,
      ionTailMat,
      dustTailGeo,
      dustTailMat,
      meteorHeadGeo,
      fbCoreGeo,
      fbCoreMat,
      fbHaloGeo,
      fbHaloMat,
      fbTailGeo,
      fbTailMat,
      emberGeo,
      emberMat,
      ...meteors.flatMap((m) => [m.geo, m.mat, m.headMat]),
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

    // Position camera once before spawning initial meteors & fireball so they spawn strictly inside view
    camera.position.setFromSphericalCoords(
      camSpherical.radius,
      camSpherical.phi,
      camSpherical.theta
    );
    camera.lookAt(0, 0, 0);
    meteors.forEach((m, i) => resetMeteor(m, 0.2 + i * 0.7));
    resetFireball(0.2);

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
    let cometAngle = 0.65;
    const cometWorldPos = new THREE.Vector3();
    const cometVelWorld = new THREE.Vector3();
    const tailTarget = new THREE.Vector3();
    const meteorDir = new THREE.Vector3();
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
        cometAngle += dt * 0.14;
      }

      // Update Comet position & align tails away from the Sun
      cometGroup.position.set(
        Math.cos(cometAngle) * cometOrbitRx,
        0,
        Math.sin(cometAngle) * cometOrbitRz
      );
      cometGroup.updateWorldMatrix(true, false);
      cometGroup.getWorldPosition(cometWorldPos);
      comaMesh.quaternion.copy(camera.quaternion);
      cometNucleus.rotation.x += dt * 0.4;
      cometNucleus.rotation.y += dt * 0.3;

      // Ion tail points strictly anti-solar (away from Sun at origin)
      ionTail.position.copy(cometWorldPos);
      tailTarget.copy(cometWorldPos).multiplyScalar(2.0);
      ionTail.lookAt(tailTarget);

      // Dust tail leans subtly behind velocity + anti-solar vector
      cometVelWorld
        .set(
          -Math.sin(cometAngle) * cometOrbitRx,
          0,
          Math.cos(cometAngle) * cometOrbitRz
        )
        .applyQuaternion(cometPivot.quaternion)
        .normalize()
        .negate();
      dustTail.position.copy(cometWorldPos);
      tailTarget
        .copy(cometWorldPos)
        .normalize()
        .multiplyScalar(0.75)
        .addScaledVector(cometVelWorld, 0.38)
        .add(cometWorldPos);
      dustTail.lookAt(tailTarget);

      // Update Shooting Meteors
      if (!prefersReducedMotion) {
        for (let i = 0; i < meteors.length; i++) {
          const m = meteors[i];
          if (m.delay > 0) {
            m.delay -= dt;
            continue;
          }
          m.age += dt;
          if (m.age >= m.life) {
            resetMeteor(m);
            continue;
          }
          m.pos.addScaledVector(m.vel, dt);
          const progress = m.age / m.life;
          const fade = Math.sin(progress * Math.PI);
          m.mat.opacity = fade * 0.9;
          m.headMat.opacity = fade;
          m.head.position.copy(m.pos);

          meteorDir.copy(m.vel).normalize();
          const posAttr = m.geo.attributes.position as THREE.BufferAttribute;
          posAttr.setXYZ(0, m.pos.x, m.pos.y, m.pos.z);
          posAttr.setXYZ(
            1,
            m.pos.x - meteorDir.x * m.tailLen * 0.45,
            m.pos.y - meteorDir.y * m.tailLen * 0.45,
            m.pos.z - meteorDir.z * m.tailLen * 0.45
          );
          posAttr.setXYZ(
            2,
            m.pos.x - meteorDir.x * m.tailLen,
            m.pos.y - meteorDir.y * m.tailLen,
            m.pos.z - meteorDir.z * m.tailLen
          );
          posAttr.needsUpdate = true;
        }

        // Update background Fireball Meteor (Bolide)
        if (fireballState.delay > 0) {
          fireballState.delay -= dt;
        } else {
          fireballState.age += dt;
          if (fireballState.age >= fireballState.life) {
            resetFireball();
          } else {
            fireballGroup.visible = true;
            fbTail.visible = true;
            emberPoints.visible = true;

            fireballState.pos.addScaledVector(fireballState.vel, dt);
            const p = fireballState.age / fireballState.life;
            const fade = Math.sin(p * Math.PI);

            fireballGroup.position.copy(fireballState.pos);
            fbCore.rotation.x += dt * 1.4;
            fbCore.rotation.y += dt * 1.1;
            fbHalo.quaternion.copy(camera.quaternion);
            fbCoreMat.uniforms.uTime.value = elapsed;
            fbHaloMat.uniforms.uTime.value = elapsed;
            fbHaloMat.uniforms.uOpacity.value = fade;

            fbTail.position.copy(fireballState.pos);
            tailTarget
              .copy(fireballState.pos)
              .addScaledVector(fireballState.dir, -1);
            fbTail.lookAt(tailTarget);
            fbTailMat.uniforms.uTime.value = elapsed;
            fbTailMat.uniforms.uOpacity.value = fade;

            emberMat.opacity = fade * 0.85;
            const eAttr = emberGeo.attributes.position as THREE.BufferAttribute;
            for (let j = 0; j < emberCount; j++) {
              const seed = emberSeeds[j];
              const cycle = (seed + elapsed * 0.85) % 1.0;
              const back = cycle * fbTailLen * 0.92;
              const wobble =
                Math.sin(elapsed * 6.0 + seed * 35.0) * (0.2 + cycle * 0.85);
              const vert =
                Math.cos(elapsed * 5.0 + seed * 29.0) * (0.15 + cycle * 0.65);
              eAttr.setXYZ(
                j,
                fireballState.pos.x -
                  fireballState.dir.x * back +
                  fireballState.side.x * wobble,
                fireballState.pos.y - fireballState.dir.y * back + vert,
                fireballState.pos.z -
                  fireballState.dir.z * back +
                  fireballState.side.z * wobble
              );
            }
            eAttr.needsUpdate = true;
          }
        }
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
