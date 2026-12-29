// Custom GLSL shaders for the obsidian distributed-systems 3D centerpiece

export const MONOLITH_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDistortion;
  uniform float uImpulse;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;
  varying vec3 vViewDir;

  // Compact 3D simplex-style gradient noise (fast & artifact-free)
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

  void main() {
    vec3 pos = position;
    float t = uTime * 0.28;
    float n1 = snoise(pos * 0.95 + vec3(t, t * 0.6, -t * 0.4));
    float n2 = snoise(pos * 2.1 - vec3(t * 0.7, -t * 0.5, t * 0.8)) * 0.45;
    float pointerInfluence = smoothstep(1.8, 0.0, length(pos.xy - uPointer * 1.4)) * 0.14;
    float wave = sin(pos.y * 3.8 - uTime * 2.4) * uImpulse * 0.18;

    float disp = (n1 + n2) * uDistortion + pointerInfluence + wave;
    pos += normal * disp;

    vNoise = n1 * 0.5 + 0.5;
    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(cameraPosition - worldPosition.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const MONOLITH_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uImpulse;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uBaseColor;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;
  varying vec3 vViewDir;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

    // Subtle specular sheen for obsidian glass/metallic tactility
    vec3 L1 = normalize(vec3(2.8, 3.2, 4.0));
    vec3 L2 = normalize(vec3(-3.0, -1.6, 2.0));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 42.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 26.0);

    // Iridescent rim shifting smoothly across emerald/cyan/amber
    float band = 0.5 + 0.5 * sin(vWorldPos.y * 2.6 + vNoise * 3.5 - uTime * 0.65);
    vec3 rimColor = mix(uColorPrimary, uColorSecondary, band);

    // Subtle horizontal scan-telemetry line
    float scan = smoothstep(0.94, 1.0, sin(vWorldPos.y * 14.0 - uTime * 1.9));

    vec3 color = uBaseColor;
    color += rimColor * fresnel * (0.85 + uImpulse * 0.45);
    color += uColorPrimary * spec1 * 0.52;
    color += uColorSecondary * spec2 * 0.34;
    color += rimColor * scan * (0.14 + uImpulse * 0.25);

    // Dark atmospheric core fade so it blends effortlessly behind typography
    float alpha = mix(0.68, 0.94, fresnel);
    gl_FragColor = vec4(color, alpha);
  }
`;

export const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + pos.x * 0.6) * 0.14;
    pos.x += cos(uTime * 0.32 + pos.z * 0.5) * 0.1;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depth = max(-mvPosition.z, 0.5);
    gl_PointSize = aScale * uPixelRatio * (52.0 / depth);
    vAlpha = clamp(1.25 - depth / 24.0, 0.18, 0.85);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

export const GRID_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vDist;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // Gentle terrain wave reminiscent of Samsy / Bruno Simon spatial horizon
    float wave = sin(pos.x * 0.35 + uTime * 0.55) * cos(pos.y * 0.35 + uTime * 0.45) * 0.22;
    pos.z += wave;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vDist = length(pos.xy);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const GRID_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;

  varying vec2 vUv;
  varying float vDist;

  void main() {
    vec2 grid = abs(fract(vUv * 28.0 - 0.5) - 0.5) / fwidth(vUv * 28.0);
    float line = min(grid.x, grid.y);
    float alpha = 1.0 - min(line, 1.0);

    // Radial pulse wave travelling outward
    float pulse = smoothstep(0.6, 1.0, sin(vDist * 0.85 - uTime * 1.4));
    float fade = smoothstep(18.0, 2.0, vDist);

    gl_FragColor = vec4(uColor * (0.7 + pulse * 0.6), alpha * fade * uOpacity);
  }
`;
