// Simplex 3D noise by Ashima Arts / Stefan Gustavson (MIT).
export const noise = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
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
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * snoise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}
`;

export const sphereVertex = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const sunFragment = /* glsl */ `
uniform float uTime;
uniform float uHover;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${noise}

void main() {
  vec3 p = normalize(vLocalPos) * 2.2;
  float n1 = fbm(p + vec3(uTime * 0.08, uTime * 0.05, 0.0));
  float n2 = fbm(p * 2.4 - vec3(0.0, uTime * 0.12, uTime * 0.07) + n1);
  float cells = smoothstep(-0.4, 0.8, n2);

  vec3 color = mix(uColorB, uColorA, cells);
  color = mix(color, uColorC, smoothstep(0.55, 1.0, n2));

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, normalize(vNormal)), 0.0, 1.0), 2.5);
  color += uColorA * fresnel * 1.05;

  gl_FragColor = vec4(color * (1.45 + uHover * 0.3), 1.0);
}
`;

export const planetFragment = /* glsl */ `
uniform float uTime;
uniform float uHover;
uniform float uGas;
uniform float uSeed;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uGlow;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${noise}

void main() {
  vec3 p = normalize(vLocalPos);
  vec3 seedOffset = vec3(uSeed * 13.1, uSeed * 7.3, uSeed * 3.7);

  float rocky = fbm(p * 2.6 + seedOffset + uTime * 0.01);
  float rockyMask = smoothstep(-0.15, 0.35, rocky);
  vec3 rockyColor = mix(uColorB, uColorA, rockyMask);
  rockyColor = mix(rockyColor, uColorC, smoothstep(0.45, 0.8, rocky) * 0.6);

  float turbulence = fbm(p * 3.0 + seedOffset + vec3(uTime * 0.05, 0.0, 0.0));
  float bands = sin(p.y * 14.0 + turbulence * 3.2 + uSeed);
  float bandMask = smoothstep(-1.0, 1.0, bands);
  vec3 gasColor = mix(uColorB, uColorA, bandMask);
  gasColor = mix(gasColor, uColorC, smoothstep(0.7, 1.0, bandMask) * 0.5);

  vec3 surface = mix(rockyColor, gasColor, uGas);

  vec3 lightDir = normalize(-vWorldPos);
  float diffuse = max(dot(vNormal, lightDir), 0.0);
  float lit = 0.1 + diffuse * 0.85;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, normalize(vNormal)), 0.0, 1.0), 3.0);

  vec3 color = surface * lit;
  color += uGlow * fresnel * (0.4 + uHover * 0.8);
  color += surface * uHover * 0.2;

  gl_FragColor = vec4(color, 1.0);
}
`;

export const alpineFragment = /* glsl */ `
uniform float uTime;
uniform float uHover;
uniform float uSeed;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uGlow;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${noise}

void main() {
  vec3 p = normalize(vLocalPos);
  vec3 seedOffset = vec3(uSeed * 9.1, uSeed * 4.7, uSeed * 2.3);

  float continent = fbm(p * 1.55 + seedOffset);
  float ridges = fbm(p * 3.6 + seedOffset.zyx);
  float detail = fbm(p * 7.5 + seedOffset + uTime * 0.012);
  float height = continent * 0.66 + ridges * 0.26 + detail * 0.08;

  float lat = abs(p.y);
  float snowLine = mix(0.28, -0.02, smoothstep(0.2, 0.82, lat));
  float snow = smoothstep(snowLine, snowLine + 0.14, height);
  snow = max(snow, smoothstep(0.58, 0.86, lat));
  float rock = smoothstep(snowLine - 0.1, snowLine + 0.02, height) * (1.0 - snow);

  float lake = (1.0 - smoothstep(-0.28, -0.04, height)) * (1.0 - smoothstep(0.28, 0.55, lat));
  float forest = smoothstep(-0.04, 0.1, height) * (1.0 - smoothstep(snowLine - 0.08, snowLine + 0.04, height));
  forest *= 1.0 - lake;

  vec3 snowCol = mix(uColorC, vec3(0.8, 0.9, 0.96), 0.28 + detail * 0.1);
  vec3 forestCol = mix(uColorB, uColorA, smoothstep(-0.25, 0.55, detail));
  vec3 rockCol = vec3(0.45, 0.44, 0.42);
  vec3 lakeCol = mix(vec3(0.04, 0.16, 0.28), vec3(0.2, 0.5, 0.58), 0.45 + detail * 0.2);

  vec3 land = forestCol;
  land = mix(land, rockCol, rock);
  land = mix(land, snowCol, snow);
  vec3 surface = mix(land, lakeCol, lake);

  vec3 n = normalize(vNormal);
  vec3 lightDir = normalize(-vWorldPos);
  float diffuse = max(dot(n, lightDir), 0.0);
  float lit = 0.18 + diffuse * 0.92;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, n), 0.0, 1.0), 2.6);
  float spec = pow(max(dot(reflect(-lightDir, n), viewDir), 0.0), 42.0);

  vec3 color = surface * lit;
  color += vec3(0.75, 0.9, 1.0) * spec * lake * 1.6;
  color += snowCol * snow * diffuse * 0.12;
  color += uGlow * fresnel * (0.22 + uHover * 0.5);
  color += surface * uHover * 0.1;

  gl_FragColor = vec4(color, 1.0);
}
`;

export const oceanFragment = /* glsl */ `
uniform float uTime;
uniform float uHover;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uGlow;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${noise}

void main() {
  vec3 p = normalize(vLocalPos);
  float waves = fbm(p * 3.4 + vec3(uTime * 0.18, uTime * 0.09, 0.0));
  float ripples = fbm(p * 8.0 - vec3(0.0, uTime * 0.22, uTime * 0.11) + waves);
  float foam = smoothstep(0.35, 0.85, ripples);

  vec3 deep = uColorB;
  vec3 mid = uColorA;
  vec3 hot = uColorC;
  vec3 surface = mix(deep, mid, waves * 0.5 + 0.5);
  surface = mix(surface, hot, foam * 0.55);

  vec3 lightDir = normalize(-vWorldPos);
  float diffuse = max(dot(normalize(vNormal), lightDir), 0.0);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(clamp(1.0 - dot(viewDir, normalize(vNormal)), 0.0, 1.0), 2.2);
  float specular = pow(max(dot(reflect(-lightDir, normalize(vNormal)), viewDir), 0.0), 48.0);

  vec3 color = surface * (0.22 + diffuse * 0.95);
  color += uGlow * fresnel * (1.1 + uHover * 1.4);
  color += vec3(0.75, 0.95, 1.0) * specular * (0.55 + uHover * 0.7);
  color += hot * foam * 0.2;

  gl_FragColor = vec4(color, 1.0);
}
`;

export const atmosphereFragment = /* glsl */ `
uniform vec3 uGlow;
uniform float uIntensity;
varying vec3 vNormal;
varying vec3 vWorldPos;

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float glow = pow(max(0.0, 0.5 - dot(vNormal, viewDir)), 3.0) * uIntensity;
  gl_FragColor = vec4(uGlow * glow, 1.0);
}
`;

export const coronaVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const coronaFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
${noise}

void main() {
  vec2 centered = vUv - 0.5;
  float dist = length(centered) * 2.0;
  vec2 dir = centered / max(length(centered), 1e-4);
  float flicker = snoise(vec3(dir * 2.0, uTime * 0.3)) * 0.12;
  float glow = 1.0 - smoothstep(0.18, 1.0, dist + flicker);
  glow = pow(clamp(glow, 0.0, 1.0), 2.4);
  gl_FragColor = vec4(uColor * glow * 1.05, glow * 0.85);
}
`;

export const ringFragment = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uInner;
uniform float uOuter;
varying vec3 vLocalPos;
varying vec3 vWorldPos;

float hash(float n) { return fract(sin(n) * 43758.5453); }

void main() {
  float r = (length(vLocalPos.xy) - uInner) / (uOuter - uInner);
  float bands = hash(floor(r * 40.0)) * 0.6 + 0.4;
  float edge = smoothstep(0.0, 0.08, r) * (1.0 - smoothstep(0.85, 1.0, r));
  float gap = 1.0 - smoothstep(0.55, 0.58, r) * (1.0 - smoothstep(0.61, 0.64, r));
  vec3 color = mix(uColorA, uColorB, r);
  float alpha = bands * edge * gap * 0.75;
  gl_FragColor = vec4(color * 0.9, alpha);
}
`;

export const nebulaVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const nebulaFragment = /* glsl */ `
uniform float uTime;
varying vec3 vDir;
${noise}

void main() {
  vec3 p = vDir * 1.6;
  float n = fbm(p + vec3(0.0, uTime * 0.004, 0.0));
  float n2 = fbm(p * 2.0 + n * 1.5 + 4.0);

  vec3 deep = vec3(0.001, 0.002, 0.008);
  vec3 navy = vec3(0.004, 0.016, 0.045);
  vec3 blue = vec3(0.01, 0.045, 0.11);
  vec3 teal = vec3(0.01, 0.06, 0.1);

  vec3 color = deep;
  color = mix(color, navy, smoothstep(0.0, 0.75, n) * 0.55);
  color = mix(color, blue, smoothstep(0.25, 0.95, n2) * 0.28);
  color = mix(color, teal, smoothstep(0.5, 1.0, n * n2 * 1.4) * 0.12);

  gl_FragColor = vec4(color, 1.0);
}
`;
