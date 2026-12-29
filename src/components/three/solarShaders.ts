// Procedural deep-space GLSL shaders for the Sun, corona, planets, Saturn rings, and twinkling starfield

const NOISE_GLSL = /* glsl */ `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }
`;

export const SUN_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;

  ${NOISE_GLSL}

  void main() {
    float boil = snoise(position * 1.9 + vec3(uTime * 0.25)) * 0.032;
    vec3 newPos = position + normal * boil;
    vPos = newPos;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(newPos, 1.0);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const SUN_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uImpulse;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;

  ${NOISE_GLSL}

  void main() {
    vec3 p = normalize(vPos) * 2.6;
    float n1 = fbm(p + vec3(uTime * 0.14, -uTime * 0.09, uTime * 0.07));
    float n2 = fbm(p * 1.8 - vec3(uTime * 0.18, uTime * 0.11, -uTime * 0.12));
    float heat = clamp(0.55 + n1 * 0.55 + n2 * 0.3, 0.0, 1.0);

    vec3 deepOrange = vec3(0.72, 0.18, 0.02);
    vec3 gold = vec3(1.0, 0.58, 0.12);
    vec3 whiteHot = vec3(1.0, 0.94, 0.72);

    vec3 col = mix(deepOrange, gold, smoothstep(0.15, 0.65, heat));
    col = mix(col, whiteHot, smoothstep(0.68, 1.0, heat));

    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 2.1);
    col += vec3(1.0, 0.72, 0.28) * fresnel * (0.85 + uImpulse * 0.5);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const CORONA_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const CORONA_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - 0.5;
    float d = length(centered) * 2.0;
    float angle = atan(centered.y, centered.x);
    float rays = 0.88 + 0.12 * sin(angle * 12.0 + uTime * 0.5) * cos(angle * 7.0 - uTime * 0.35);

    float coreGlow = exp(-d * d * 4.2) * 0.85;
    float halo = pow(max(1.0 - d, 0.0), 3.0) * 0.55 * rays;
    float alpha = (coreGlow + halo) * uIntensity;

    vec3 col = mix(vec3(1.0, 0.42, 0.06), vec3(1.0, 0.85, 0.46), clamp(1.0 - d * 1.1, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
  }
`;

export const PLANET_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  void main() {
    vPosLocal = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const PLANET_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uKind; // 1=mercury, 2=venus, 3=earth, 4=mars, 5=jupiter, 6=saturn, 7=neptune
  uniform float uHover;
  uniform vec3 uAtmoColor;

  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  ${NOISE_GLSL}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Illuminated from the Sun at world origin (0, 0, 0)
    vec3 L = normalize(-vWorldPos);
    float diff = max(dot(N, L), 0.0);
    float light = 0.2 + diff * 0.95; // crisp day/night terminator with readable dark side

    vec3 p = vPosLocal;
    vec3 baseCol = vec3(0.5);

    if (uKind < 1.5) {
      // Mercury: cratered slate silver
      float n = fbm(p * 4.5);
      baseCol = mix(vec3(0.28, 0.30, 0.34), vec3(0.68, 0.70, 0.74), n * 0.5 + 0.5);
    } else if (uKind < 2.5) {
      // Venus: swirling golden clouds
      float swirl = fbm(vec3(p.x * 2.5, p.y * 5.0 + uTime * 0.03, p.z * 2.5));
      baseCol = mix(vec3(0.70, 0.45, 0.20), vec3(0.96, 0.80, 0.52), swirl * 0.5 + 0.5);
    } else if (uKind < 3.5) {
      // Earth: deep ocean + emerald continents + cloud wisps
      float land = fbm(p * 2.7 + vec3(1.4, -0.8, 0.3));
      float clouds = fbm(p * 4.2 + vec3(uTime * 0.04, 0.0, -uTime * 0.02));
      vec3 ocean = mix(vec3(0.03, 0.14, 0.38), vec3(0.08, 0.42, 0.68), smoothstep(-0.3, 0.15, land));
      vec3 continent = mix(vec3(0.10, 0.48, 0.32), vec3(0.32, 0.64, 0.34), smoothstep(0.08, 0.42, land));
      baseCol = mix(ocean, continent, smoothstep(0.05, 0.16, land));
      // Polar ice caps
      baseCol = mix(baseCol, vec3(0.88, 0.94, 0.98), smoothstep(0.78, 0.92, abs(p.y)));
      // Swirling clouds
      baseCol = mix(baseCol, vec3(0.92, 0.96, 1.0), smoothstep(0.18, 0.58, clouds) * 0.55);
    } else if (uKind < 4.5) {
      // Mars: rusty ochre & dark basalt
      float n = fbm(p * 3.8 + vec3(-0.7, 0.4, 1.2));
      baseCol = mix(vec3(0.42, 0.13, 0.08), vec3(0.86, 0.36, 0.18), n * 0.5 + 0.5);
      baseCol = mix(baseCol, vec3(0.92, 0.86, 0.80), smoothstep(0.86, 0.95, abs(p.y)) * 0.6);
    } else if (uKind < 5.5) {
      // Jupiter: rich banded gas giant
      float turb = fbm(p * 3.4 + vec3(uTime * 0.02, 0.0, 0.0)) * 0.18;
      float band = sin((p.y + turb) * 16.0) * 0.5 + 0.5;
      float band2 = sin((p.y + turb * 1.4) * 7.5 + 1.2) * 0.5 + 0.5;
      baseCol = mix(vec3(0.55, 0.33, 0.22), vec3(0.92, 0.78, 0.60), band);
      baseCol = mix(baseCol, vec3(0.82, 0.52, 0.32), band2 * 0.45);
      // Subtle Great Red Spot
      float spotDist = length(vec2(p.x - 0.55, (p.y + 0.28) * 1.8));
      baseCol = mix(baseCol, vec3(0.76, 0.26, 0.18), smoothstep(0.24, 0.06, spotDist) * 0.75);
    } else if (uKind < 6.5) {
      // Saturn: soft golden-cream bands
      float turb = fbm(p * 2.8) * 0.08;
      float band = sin((p.y + turb) * 13.0) * 0.5 + 0.5;
      baseCol = mix(vec3(0.68, 0.56, 0.38), vec3(0.95, 0.85, 0.62), band);
    } else {
      // Neptune: deep sapphire-cyan ice giant
      float streak = fbm(vec3(p.x * 2.2, p.y * 6.0, p.z * 2.2) + vec3(uTime * 0.03, 0.0, 0.0));
      baseCol = mix(vec3(0.06, 0.20, 0.62), vec3(0.22, 0.62, 0.98), streak * 0.5 + 0.5);
    }

    vec3 col = baseCol * light;

    // Atmospheric Fresnel rim glow
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);
    col += uAtmoColor * fresnel * (0.48 + uHover * 0.55 + diff * 0.25);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SATURN_RING_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SATURN_RING_FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    if (r < 0.52 || r > 1.0) discard;
    float bands = sin(r * 58.0) * 0.22 + 0.78;
    float cassiniGap = smoothstep(0.02, 0.045, abs(r - 0.78));
    float edgeFade = smoothstep(0.52, 0.60, r) * smoothstep(1.0, 0.88, r);
    vec3 col = mix(vec3(0.68, 0.60, 0.44), vec3(0.95, 0.88, 0.72), bands);
    float alpha = edgeFade * cassiniGap * bands * 0.68;
    gl_FragColor = vec4(col, alpha);
  }
`;

export const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vTwinkle = 0.58 + 0.42 * sin(uTime * 1.4 + aPhase);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (110.0 / max(-mvPos.z, 1.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float strength = pow(1.0 - d * 2.0, 2.3);
    gl_FragColor = vec4(vColor, strength * vTwinkle);
  }
`;
