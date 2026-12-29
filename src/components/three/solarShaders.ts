// Photorealistic procedural GLSL shaders for the Sun, corona, Earth + cloud shell + atmosphere, Moon, planets, Saturn rings (with planet shadow), and monochrome twinkling starfield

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

  float fbm5(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * snoise(p);
      p = p * 2.08 + vec3(0.13, -0.17, 0.21);
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(snoise(p));
      v += a * n * n;
      p *= 2.15;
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
    float boil = snoise(position * 2.2 + vec3(uTime * 0.22, -uTime * 0.14, uTime * 0.18)) * 0.018;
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
    vec3 p = normalize(vPos);
    // Domain-warped solar convection granulation
    vec3 warp = vec3(
      fbm5(p * 3.1 + vec3(uTime * 0.06, 0.0, -uTime * 0.04)),
      fbm5(p * 3.1 + vec3(-uTime * 0.05, uTime * 0.07, 0.0)),
      fbm5(p * 3.1 + vec3(0.0, -uTime * 0.04, uTime * 0.06))
    );
    float gran = fbm5(p * 8.5 + warp * 1.15 + vec3(uTime * 0.08));
    float flare = ridged(p * 4.2 + warp * 0.85 - vec3(uTime * 0.05));
    // Subtle sunspots
    float spots = smoothstep(0.46, 0.26, fbm5(p * 3.6 + vec3(2.1, -1.3, 0.5) + uTime * 0.01));

    float temp = clamp(0.48 + gran * 0.44 + flare * 0.28 - spots * 0.38, 0.0, 1.0);

    vec3 umbra = vec3(0.32, 0.06, 0.01);
    vec3 deepRed = vec3(0.84, 0.24, 0.03);
    vec3 amber = vec3(1.0, 0.58, 0.14);
    vec3 photosphere = vec3(1.0, 0.88, 0.58);
    vec3 whiteCore = vec3(1.0, 0.98, 0.90);

    vec3 col = mix(umbra, deepRed, smoothstep(0.05, 0.28, temp));
    col = mix(col, amber, smoothstep(0.26, 0.56, temp));
    col = mix(col, photosphere, smoothstep(0.55, 0.82, temp));
    col = mix(col, whiteCore, smoothstep(0.82, 1.0, temp));

    // Astrophysical limb darkening + subtle chromosphere rim
    float ndotv = max(dot(normalize(vNormal), normalize(vViewDir)), 0.0);
    float limbDark = mix(0.68, 1.08, pow(ndotv, 0.48));
    col *= limbDark;

    float chromo = pow(1.0 - ndotv, 3.2);
    col += vec3(1.0, 0.42, 0.08) * chromo * (0.95 + uImpulse * 0.45);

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
    vec2 c = vUv - 0.5;
    float d = length(c) * 2.0;
    float ang = atan(c.y, c.x);

    float streamer = 0.85 + 0.15 * sin(ang * 14.0 + uTime * 0.25) * cos(ang * 9.0 - uTime * 0.18);
    float softCore = exp(-d * d * 5.2) * 0.85;
    float outer = pow(max(1.0 - d, 0.0), 3.6) * 0.42 * streamer;
    // Subtle monochrome horizontal observatory lens streak
    float streakX = exp(-abs(c.y) * 34.0) * pow(max(1.0 - abs(c.x) * 2.0, 0.0), 2.4) * 0.22;
    float alpha = (softCore + outer) * uIntensity;

    vec3 col = mix(vec3(0.95, 0.36, 0.08), vec3(1.0, 0.88, 0.65), clamp(1.0 - d * 1.25, 0.0, 1.0));
    col += vec3(1.0, 0.96, 0.90) * streakX;
    gl_FragColor = vec4(col, clamp(alpha + streakX * uIntensity, 0.0, 0.92));
  }
`;

export const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(-vWorldPos);
    // For BackSide sphere, dot(-N, V) is 0.0 at the outer silhouette edge and > 0.0 inward
    float viewDepth = max(dot(-N, V), 0.0);
    // Smooth exponential falloff fading to ZERO at the outer edge (no hard ring!)
    float softEdge = pow(smoothstep(0.0, 0.55, viewDepth), 2.4) * smoothstep(0.95, 0.35, viewDepth);
    float daySide = smoothstep(-0.25, 0.65, dot(-N, L));
    gl_FragColor = vec4(uColor, softEdge * (0.18 + daySide * 0.82) * uIntensity);
  }
`;

export const EARTH_CLOUDS_VERTEX_SHADER = /* glsl */ `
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

export const EARTH_CLOUDS_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  ${NOISE_GLSL}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 L = normalize(-vWorldPos);
    float diff = smoothstep(-0.12, 0.65, dot(N, L));

    vec3 p = vPosLocal;
    vec3 warp = vec3(fbm5(p * 2.4 + vec3(uTime * 0.015, 0.0, 0.0)));
    float cloud = fbm5(p * 4.4 + warp * 0.65 + vec3(uTime * 0.02, 0.0, -uTime * 0.01));
    float alpha = smoothstep(0.08, 0.52, cloud) * 0.68;

    vec3 col = mix(vec3(0.08, 0.1, 0.14), vec3(0.96, 0.98, 1.0), diff);
    gl_FragColor = vec4(col, alpha * (0.22 + diff * 0.78));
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
  uniform float uKind; // 1=mercury, 2=venus, 3=earth, 4=mars, 5=jupiter, 6=saturn, 7=neptune, 8=moon
  uniform float uHover;
  uniform vec3 uAtmoColor;

  varying vec3 vNormalWorld;
  varying vec3 vPosLocal;
  varying vec3 vWorldPos;

  ${NOISE_GLSL}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(-vWorldPos); // Sunlight coming from origin
    float ndotl = dot(N, L);
    float diff = smoothstep(-0.12, 0.95, ndotl);
    float light = 0.22 + diff * 1.12; // rich vivid terminator while keeping night side subtly legible

    vec3 p = vPosLocal;
    vec3 baseCol = vec3(0.5);
    float specStrength = 0.0;
    float bump = 0.0;

    if (uKind < 1.5) {
      // Mercury: high-contrast cratered regolith
      float macro = fbm5(p * 3.8);
      float craters = ridged(p * 9.5 + vec3(1.2, -0.4, 0.7));
      bump = macro * 0.4 + craters * 0.6;
      baseCol = mix(vec3(0.18, 0.18, 0.20), vec3(0.58, 0.56, 0.54), clamp(0.45 + macro * 0.42 + craters * 0.22, 0.0, 1.0));
    } else if (uKind < 2.5) {
      // Venus: dense swirling cream & ochre cloud deck
      vec3 warp = vec3(fbm5(p * 2.2 + vec3(0.0, uTime * 0.015, 0.0)));
      float band = fbm5(vec3(p.x * 2.4, p.y * 5.6, p.z * 2.4) + warp * 0.75);
      baseCol = mix(vec3(0.56, 0.37, 0.19), vec3(0.92, 0.80, 0.58), smoothstep(-0.45, 0.55, band));
      baseCol = mix(baseCol, vec3(0.98, 0.92, 0.76), smoothstep(0.35, 0.75, band) * 0.45);
    } else if (uKind < 3.5) {
      // Earth: realistic oceans + biome continents + mountain ridges + specular glint
      vec3 warp = vec3(fbm5(p * 1.9 + vec3(0.4, -0.9, 1.2)));
      float land = fbm5(p * 2.6 + warp * 0.45 + vec3(1.7, -0.6, 0.2));
      float elev = ridged(p * 6.5 + vec3(0.2, 1.1, -0.5));
      float lat = abs(p.y);

      float isLand = smoothstep(0.02, 0.09, land);
      vec3 deepSea = vec3(0.015, 0.08, 0.24);
      vec3 shelf = vec3(0.04, 0.28, 0.48);
      vec3 ocean = mix(deepSea, shelf, smoothstep(-0.28, 0.05, land));

      vec3 forest = vec3(0.09, 0.29, 0.14);
      vec3 desert = vec3(0.58, 0.48, 0.32);
      vec3 rock = vec3(0.34, 0.32, 0.30);
      vec3 landCol = mix(desert, forest, smoothstep(0.18, 0.56, fbm5(p * 4.2 + vec3(-2.1, 0.8, 0.3)) + (lat > 0.38 ? 0.28 : -0.15)));
      landCol = mix(landCol, rock, smoothstep(0.58, 0.84, elev) * 0.65);
      // Mountain snow peaks
      landCol = mix(landCol, vec3(0.92, 0.94, 0.96), smoothstep(0.76, 0.92, elev) * 0.55);

      baseCol = mix(ocean, landCol, isLand);
      // Polar ice caps
      float ice = smoothstep(0.79, 0.90, lat + fbm5(p * 6.0) * 0.08);
      baseCol = mix(baseCol, vec3(0.90, 0.93, 0.96), ice);
      specStrength = (1.0 - isLand) * (1.0 - ice) * 0.72;
    } else if (uKind < 4.5) {
      // Mars: realistic ferric oxide plains, dark basalt maria & polar cap
      float maria = fbm5(p * 2.5 + vec3(-0.8, 0.5, 1.4));
      float detail = ridged(p * 7.8 + vec3(0.3, -1.2, 0.6));
      bump = detail;
      vec3 rust = vec3(0.68, 0.28, 0.14);
      vec3 dust = vec3(0.84, 0.46, 0.26);
      vec3 basalt = vec3(0.28, 0.12, 0.08);
      baseCol = mix(basalt, rust, smoothstep(-0.35, 0.2, maria));
      baseCol = mix(baseCol, dust, smoothstep(0.15, 0.62, maria + detail * 0.25) * 0.6);
      baseCol = mix(baseCol, vec3(0.92, 0.90, 0.88), smoothstep(0.87, 0.94, abs(p.y)));
    } else if (uKind < 5.5) {
      // Jupiter: multi-band turbulent domain-warped gas giant + Great Red Spot
      float warp = fbm5(p * 3.8 + vec3(uTime * 0.015, 0.0, 0.0)) * 0.14;
      float latCoord = p.y + warp;
      float b1 = sin(latCoord * 22.0) * 0.5 + 0.5;
      float b2 = sin(latCoord * 11.5 + 1.4) * 0.5 + 0.5;
      float eddy = fbm5(vec3(p.x * 5.0, latCoord * 9.0, p.z * 5.0));

      vec3 cream = vec3(0.89, 0.81, 0.68);
      vec3 ochre = vec3(0.72, 0.48, 0.30);
      vec3 sienna = vec3(0.48, 0.27, 0.16);
      baseCol = mix(sienna, ochre, b1);
      baseCol = mix(baseCol, cream, smoothstep(0.32, 0.84, b2 + eddy * 0.22));
      // Subtle Great Red Spot
      float spotD = length(vec2((p.x - 0.48) * 1.15, (p.y + 0.26) * 2.2));
      float spot = smoothstep(0.24, 0.05, spotD);
      baseCol = mix(baseCol, vec3(0.68, 0.24, 0.14), spot * 0.82);
      // Darker polar hoods
      baseCol = mix(baseCol, vec3(0.34, 0.32, 0.30), smoothstep(0.72, 0.98, abs(p.y)) * 0.65);
    } else if (uKind < 6.5) {
      // Saturn: soft pale-gold oblate gas giant
      float warp = fbm5(p * 2.6) * 0.06;
      float b = sin((p.y + warp) * 18.0) * 0.5 + 0.5;
      float b2 = cos((p.y + warp) * 9.0) * 0.5 + 0.5;
      baseCol = mix(vec3(0.64, 0.56, 0.42), vec3(0.92, 0.84, 0.66), b * 0.7 + b2 * 0.3);
      baseCol = mix(baseCol, vec3(0.46, 0.44, 0.38), smoothstep(0.76, 0.98, abs(p.y)) * 0.55);
    } else if (uKind < 7.5) {
      // Neptune: deep azure methane atmosphere with bright high-altitude cirrus bands
      float warp = fbm5(p * 2.8 + vec3(uTime * 0.015, 0.0, 0.0)) * 0.12;
      float streak = fbm5(vec3(p.x * 2.2, (p.y + warp) * 8.0, p.z * 2.2));
      baseCol = mix(vec3(0.08, 0.24, 0.64), vec3(0.24, 0.56, 0.96), smoothstep(-0.4, 0.5, streak));
      baseCol = mix(baseCol, vec3(0.76, 0.88, 1.0), smoothstep(0.46, 0.72, streak) * 0.45);
    } else if (uKind < 8.5) {
      // Moon: realistic cratered grey lunar regolith
      float mare = fbm5(p * 3.0 + vec3(0.5, 0.1, -0.8));
      float craters = ridged(p * 11.0);
      baseCol = mix(vec3(0.26, 0.26, 0.28), vec3(0.74, 0.74, 0.76), clamp(0.5 + mare * 0.36 + craters * 0.2, 0.0, 1.0));
    } else {
      // Uranus: serene cyan-pale ice giant
      float band = sin(p.y * 8.0) * 0.06;
      baseCol = mix(vec3(0.44, 0.74, 0.80), vec3(0.68, 0.88, 0.92), 0.5 + band);
    }

    vec3 col = baseCol * (light + bump * diff * 0.09);

    // Subtle warm city-light clusters on Earth's shadowed night side (more detailed & luminous for low-orbit view)
    if (uKind > 2.5 && uKind < 3.5) {
      float nightMask = smoothstep(0.18, -0.18, ndotl);
      float isLand = smoothstep(0.03, 0.13, fbm5(p * 2.6 + vec3(fbm5(p * 1.9 + vec3(0.4, -0.9, 1.2))) * 0.45 + vec3(1.7, -0.6, 0.2)));
      float cityMacro = smoothstep(0.32, 0.66, ridged(p * 11.0 + vec3(0.7, -1.1, 2.3)));
      float cityMicro = smoothstep(0.48, 0.82, snoise(p * 42.0) * 0.5 + 0.5);
      float notPolar = smoothstep(0.74, 0.42, abs(p.y));
      col += vec3(1.0, 0.82, 0.46) * nightMask * isLand * (cityMacro * 0.45 + cityMacro * cityMicro * 1.35) * notPolar;
    }

    // Specular ocean glint reflecting the Sun
    if (specStrength > 0.01 && ndotl > 0.0) {
      vec3 H = normalize(L + V);
      float spec = pow(max(dot(N, H), 0.0), 46.0);
      col += vec3(1.0, 0.95, 0.85) * spec * specStrength;
    }

    // Subtle atmospheric scattering rim (stronger on hover)
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);
    col += uAtmoColor * fresnel * (0.28 + diff * 0.24 + uHover * 0.48);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SATURN_RING_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const SATURN_RING_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uPlanetPos;
  uniform float uPlanetRadius;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    float r = length(vUv - 0.5) * 2.0;
    if (r < 0.50 || r > 1.0) discard;

    // Detailed multi-band ring structure with Cassini & Encke gaps
    float fine = sin(r * 115.0) * 0.14 + sin(r * 42.0) * 0.2 + 0.66;
    float cassini = smoothstep(0.018, 0.036, abs(r - 0.77));
    float encke = smoothstep(0.008, 0.018, abs(r - 0.91));
    float fade = smoothstep(0.50, 0.56, r) * smoothstep(1.0, 0.92, r);

    vec3 innerCol = vec3(0.54, 0.48, 0.40);
    vec3 outerCol = vec3(0.88, 0.80, 0.66);
    vec3 col = mix(innerCol, outerCol, smoothstep(0.52, 0.88, r) * fine);

    // Real geometric shadow cast by Saturn across the ring opposite the Sun
    vec3 toSun = normalize(-uPlanetPos);
    vec3 rel = vWorldPos - uPlanetPos;
    float proj = dot(rel, toSun);
    float shadow = 1.0;
    if (proj < 0.0) {
      vec3 perp = rel - toSun * proj;
      float d = length(perp);
      shadow = smoothstep(uPlanetRadius * 0.88, uPlanetRadius * 1.06, d);
    }

    float alpha = fade * cassini * encke * fine * 0.78;
    gl_FragColor = vec4(col * (0.14 + shadow * 0.86), alpha);
  }
`;

export const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSize;
  attribute float aPhase;
  attribute float aBright;
  varying float vTwinkle;
  varying float vBright;

  void main() {
    vBright = aBright;
    vTwinkle = 0.66 + 0.34 * sin(uTime * 1.3 + aPhase);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (105.0 / max(-mvPos.z, 1.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying float vTwinkle;
  varying float vBright;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = pow(1.0 - d * 2.0, 2.5);
    // Pure white / silver-grey starlight
    gl_FragColor = vec4(vec3(vBright), core * vTwinkle);
  }
`;

// Volumetric 3D ribbon streak shader for shooting meteors & fireball bolide (visible on ALL GPUs including Windows ANGLE where gl.lineWidth = 1px!)
export const STREAK_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const STREAK_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uHeadColor;
  uniform vec3 uTailColor;
  varying vec2 vUv;

  void main() {
    // vUv.x = 1.0 at head, 0.0 at tail tip; vUv.y = 0.0..1.0 across ribbon width
    float across = abs(vUv.y - 0.5) * 2.0;
    // Ultra-soft Gaussian falloff across width so edges dissolve naturally into space
    float widthFalloff = exp(-across * across * mix(16.0, 6.0, vUv.x));
    // Smooth cubic taper from bright head to invisible tail + soft tip round-off at head
    float headCap = smoothstep(1.0, 0.94, vUv.x);
    float alongFade = pow(clamp(vUv.x, 0.0, 1.0), 2.4) * headCap;
    // Subtle natural atmospheric ionization flicker
    float flicker = 0.92 + 0.08 * sin(vUv.x * 18.0 - uTime * 16.0);
    // Tiny pinpoint incandescent star head
    float headDot = exp(-pow((vUv.x - 0.95) * 28.0, 2.0)) * exp(-across * across * 18.0);

    vec3 col = mix(uTailColor, uHeadColor, smoothstep(0.08, 0.92, vUv.x));
    col += vec3(1.0) * headDot * 0.95;

    float alpha = (alongFade * widthFalloff * flicker * 0.82 + headDot * 0.9) * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
`;
