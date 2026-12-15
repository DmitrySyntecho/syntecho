/* ── WebGL image transition library ──────────────────────────────────────────
   Twelve transitions between two textures, each a GLSL function
     vec4 tx_<name>(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p)
   a/b      the outgoing / incoming textures
   uvA/uvB  cover-fitted texture coords for each (aspect-correct)
   uv       canvas-space 0..1 (for masks and noise, so the shape of the
            transition doesn't depend on the image)
   p        raw progress 0..1 — every function eases internally
   Offsets are computed in canvas space and added to uvA/uvB.
   Design rule: no hard cuts, no random-glitch flicker — every effect has a
   soft edge, a directional smear, and settles exactly on A at p=0 and B at 1. */

import { NOISE2, COVER_UV } from '../core/glsl'

export const TRANSITIONS = [
  'displacement',
  'rgb split',
  'chromatic aberration',
  'liquid morph',
  'pixel dissolve',
  'noise dissolve',
  'grid shatter',
  'voronoi',
  'radial distortion',
  'organic mask',
  'perspective warp',
  'texture blend',
] as const

export const TRANSITION_GLSL = /* glsl */ `
#define PI 3.14159265
float txEase(float t){ return t<0.5 ? 4.0*t*t*t : 1.0-pow(-2.0*t+2.0,3.0)/2.0; }
float txLuma(vec3 c){ return dot(c, vec3(0.299,0.587,0.114)); }
/* 7-tap directional smear: cheap motion blur along dir */
vec4 txSmear(sampler2D t, vec2 uv, vec2 dir){
  vec4 c = vec4(0.0);
  for(int i=0;i<7;i++){ c += texture2D(t, uv + dir*(float(i)/6.0-0.5)); }
  return c/7.0;
}
mat2 txRot(float a){ float s=sin(a),c=cos(a); return mat2(c,-s,s,c); }

/* 01 — each image's luminance pushes the other one aside */
vec4 tx_displacement(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  float la = txLuma(texture2D(a, uvA).rgb);
  float lb = txLuma(texture2D(b, uvB).rgb);
  vec2 offA = vec2(0.0, lb*0.45*e);
  vec2 offB = vec2(0.0, -la*0.45*(1.0-e));
  vec4 A = txSmear(a, uvA + offA, offA*0.35);
  vec4 B = txSmear(b, uvB + offB, offB*0.35);
  return mix(A, B, smoothstep(0.15, 0.85, e));
}

/* 02 — a soft diagonal wipe where the channels travel at different speeds */
vec4 tx_rgbSplit(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  float s = sin(e*PI);
  vec2 d = vec2(s*0.06, s*0.01);
  vec4 A = vec4(texture2D(a, uvA - d*1.0).r, texture2D(a, uvA - d*0.55).g, texture2D(a, uvA - d*0.1).b, 1.0);
  vec4 B = vec4(texture2D(b, uvB + d*0.1).r, texture2D(b, uvB + d*0.55).g, texture2D(b, uvB + d*1.0).b, 1.0);
  float w = uv.x*0.55 + (1.0-uv.y)*0.15;
  float m = smoothstep(w, w + 0.3, e*1.0);
  return mix(A, B, m);
}

/* 03 — lens breathing: zoom out of A with radial fringing, into B */
vec4 tx_chromaticAberration(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  float s = sin(e*PI);
  vec2 c = uv - 0.5;
  float k = s*0.22;
  vec2 za = c*(e*0.25);          // A recedes
  vec2 zb = -c*((1.0-e)*0.25);   // B arrives from slightly closer
  vec4 A = vec4(texture2D(a, uvA + za + c*k*0.00).r, texture2D(a, uvA + za + c*k*0.08).g, texture2D(a, uvA + za + c*k*0.16).b, 1.0);
  vec4 B = vec4(texture2D(b, uvB + zb - c*k*0.16).r, texture2D(b, uvB + zb - c*k*0.08).g, texture2D(b, uvB + zb).b, 1.0);
  return mix(A, B, smoothstep(0.3, 0.7, e));
}

/* 04 — the image flows like ink along a noise field into the next */
vec4 tx_liquidMorph(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  vec2 n = vec2(fbm(uv*2.6 + e*1.5), fbm(uv*2.6 + 7.3 - e*1.5)) - 0.5;
  vec4 A = txSmear(a, uvA + n*e*0.32, n*e*0.05);
  vec4 B = txSmear(b, uvB - n*(1.0-e)*0.32, -n*(1.0-e)*0.05);
  float f = fbm(uv*2.0 + 3.1);
  float m = smoothstep(f*0.5, f*0.5 + 0.5, e);
  return mix(A, B, m);
}

/* 05 — the frame quantises into soft cells that turn over in a wave */
vec4 tx_pixelDissolve(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  float s = sin(e*PI);
  float bs = max(s*0.045, 0.0005);
  vec2 q = (floor(uv/bs) + 0.5)*bs;
  vec2 dq = (q - uv)*smoothstep(0.0, 0.25, s);
  vec2 cell = floor(uv/0.06);
  float h = hash21(cell)*0.55 + uv.x*0.25;
  float m = smoothstep(h, h + 0.2, e);
  vec4 A = texture2D(a, uvA + dq);
  vec4 B = texture2D(b, uvB + dq);
  return mix(A, B, m);
}

/* 06 — B burns through A along an fbm front with a violet→cyan ember edge */
vec4 tx_noiseDissolve(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  float n = fbm(uv*3.5) * 0.85 + uv.y*0.15;
  float t = mix(-0.12, 1.12, e);
  float m = 1.0 - smoothstep(t - 0.025, t + 0.025, n);
  float edge = 1.0 - smoothstep(0.0, 0.06, abs(n - t));
  vec2 warp = vec2(0.0, edge*0.015);
  vec4 A = texture2D(a, uvA + warp);
  vec4 B = texture2D(b, uvB - warp);
  vec3 ember = mix(vec3(0.427,0.157,0.851), vec3(0.078,0.784,0.8), smoothstep(0.0, 1.0, edge));
  vec4 c = mix(A, B, m);
  c.rgb += ember*edge*0.9*sin(e*PI);
  return c;
}

/* 07 — tiles flip on their vertical axis in a travelling wave */
vec4 tx_gridShatter(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  vec2 g = vec2(9.0, 6.0);
  vec2 id = floor(uv*g);
  vec2 f = fract(uv*g);
  float d = hash21(id)*0.35 + (id.x/g.x)*0.4 + (id.y/g.y)*0.1;
  float local = clamp((p - d*0.55)/0.45, 0.0, 1.0);
  float l = txEase(local);
  float sx = abs(cos(l*PI));
  float fx = (f.x - 0.5)/max(sx, 0.001) + 0.5;
  float sy = 1.0 - sin(l*PI)*0.08;
  float fy = (f.y - 0.5)/sy + 0.5;
  vec2 duv = (id + vec2(fx, fy))/g - uv;
  bool inside = fx >= 0.0 && fx <= 1.0 && fy >= 0.0 && fy <= 1.0;
  float shade = 0.75 + 0.25*sx;
  vec4 c = l < 0.5 ? texture2D(a, uvA + duv) : texture2D(b, uvB + duv);
  c.rgb *= shade;
  vec4 under = mix(texture2D(a, uvA), texture2D(b, uvB), l)*0.82;
  return inside ? c : under;
}

/* 08 — the frame breaks into voronoi cells that drift and re-seat as B */
vec4 tx_voronoi(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  vec3 v = voronoi(uv*vec2(6.0, 4.5));
  float id = v.y;
  float local = clamp(p*1.6 - id*0.6, 0.0, 1.0);
  float l = txEase(local);
  float s = sin(l*PI);
  vec2 drift = (vec2(id, fract(id*7.31)) - 0.5)*0.09*s;
  vec4 A = texture2D(a, uvA + drift);
  vec4 B = texture2D(b, uvB + drift);
  vec4 c = mix(A, B, smoothstep(0.35, 0.65, l));
  float edge = 1.0 - smoothstep(0.0, 0.035, v.x);
  c.rgb = mix(c.rgb, vec3(0.95, 0.97, 0.98), edge*s*0.75);
  c.rgb *= 1.0 - s*0.12*(1.0 - edge);
  return c;
}

/* 09 — a vortex around the centre with radial motion blur, revealing outward */
vec4 tx_radialDistortion(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  float s = sin(e*PI);
  vec2 c = uv - 0.5;
  float r = length(c);
  vec2 cr = txRot(s*1.6*(1.0 - smoothstep(0.0, 0.7, r)))*c*(1.0 - s*0.25);
  vec2 duv = cr + 0.5 - uv;
  vec2 dir = normalize(c + 1e-4)*s*0.06*r;
  vec4 A = txSmear(a, uvA + duv, dir);
  vec4 B = txSmear(b, uvB + duv, dir);
  float m = smoothstep(r*0.7, r*0.7 + 0.35, e);
  return mix(A, B, m);
}

/* 10 — an organic blob grows from the centre; its rim refracts both images */
vec4 tx_organicMask(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  vec2 c = (uv - vec2(0.5, 0.55))*vec2(1.5, 1.0);
  float r = length(c);
  float n = fbm(uv*3.0 + e*1.3)*0.38;
  float radius = e*1.75;
  float x = r + n;
  float m = 1.0 - smoothstep(radius - 0.09, radius, x);
  float rim = exp(-pow((x - radius + 0.045)*14.0, 2.0));
  vec2 dir = normalize(c + 1e-4);
  vec4 A = texture2D(a, uvA - dir*rim*0.05);
  vec4 B = texture2D(b, uvB + dir*rim*0.05 - c*(1.0-e)*0.08);
  vec4 col = mix(A, B, m);
  col.rgb += rim*0.12;
  return col;
}

/* 11 — A folds away like a door on its left hinge while B swings in */
vec4 tx_perspectiveWarp(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float t = txEase(p);
  float ang = t*PI*0.5;
  float w = max(cos(ang), 0.0001);              // projected width of A
  float pa = sin(ang);
  if (uv.x < w) {
    float u = uv.x / w;
    float h = 1.0 - u*pa*0.28;                  // far edge shrinks
    float v = (uv.y - 0.5)/h + 0.5;
    if (v < 0.0 || v > 1.0) return vec4(texture2D(b, uvB).rgb*0.6, 1.0);
    vec4 c = texture2D(a, uvA + vec2(u, v) - uv);
    c.rgb *= 1.0 - pa*0.45*u;
    return c;
  }
  float ub = (uv.x - w)/max(1.0 - w, 0.0001);
  float pb = cos(ang);
  float hb = 1.0 - (1.0 - ub)*pb*0.28;
  float vb = (uv.y - 0.5)/hb + 0.5;
  if (vb < 0.0 || vb > 1.0) return vec4(texture2D(a, uvA).rgb*0.6, 1.0);
  vec4 c = texture2D(b, uvB + vec2(ub, vb) - uv);
  c.rgb *= 1.0 - pb*0.45*(1.0 - ub);
  return c;
}

/* 12 — luma-keyed blend: highlights of B arrive first, shadows last */
vec4 tx_textureBlend(sampler2D a, sampler2D b, vec2 uvA, vec2 uvB, vec2 uv, float p){
  float e = txEase(p);
  vec4 A0 = texture2D(a, uvA);
  vec4 B0 = texture2D(b, uvB);
  float la = txLuma(A0.rgb), lb = txLuma(B0.rgb);
  vec4 A = texture2D(a, uvA + vec2(0.0, (la - 0.5)*0.03*e));
  vec4 B = texture2D(b, uvB - vec2(0.0, (lb - 0.5)*0.03*(1.0 - e)));
  float key = 1.0 - mix(la, lb, 0.5);
  float m = smoothstep(key - 0.12, key + 0.12, mix(-0.2, 1.2, e));
  vec4 c = mix(A, B, m);
  c.rgb += (1.0 - abs(m*2.0 - 1.0))*0.06;
  return c;
}
`

const NAMES = [
  'tx_displacement',
  'tx_rgbSplit',
  'tx_chromaticAberration',
  'tx_liquidMorph',
  'tx_pixelDissolve',
  'tx_noiseDissolve',
  'tx_gridShatter',
  'tx_voronoi',
  'tx_radialDistortion',
  'tx_organicMask',
  'tx_perspectiveWarp',
  'tx_textureBlend',
]

/** Fragment shader for a full-screen quad. Uniforms:
 *  uA, uB (sampler2D) · uP (0..1) · uEffect (int 0..11) · uAspect (canvas w/h)
 *  uAspA, uAspB (texture w/h) · uMouse (canvas uv, smoothed) · uTime · uIdle (0..1) */
export function buildTransitionShader() {
  const chain = NAMES.map((n, i) => `${i === 0 ? '' : 'else '}if (uEffect == ${i}) c = ${n}(uA, uB, uvA, uvB, uv, uP);`).join('\n    ')
  return /* glsl */ `
precision highp float;
uniform sampler2D uA;
uniform sampler2D uB;
uniform float uP;
uniform int uEffect;
uniform float uAspect;
uniform float uAspA;
uniform float uAspB;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform float uTime;
uniform float uIdle;
varying vec2 vUv;
${NOISE2}
${COVER_UV}
${TRANSITION_GLSL}
void main(){
  vec2 uv = vUv;
  // idle liquid parallax: the picture leans toward the cursor and a faint
  // viscous ripple trails it; both fade out while a transition runs
  vec2 m = uMouse;
  float d = length((uv - m)*vec2(uAspect, 1.0));
  vec2 lean = (m - 0.5)*0.018;
  vec2 ripple = (uv - m)*sin(d*26.0 - uTime*2.4)*0.0035*exp(-d*3.5);
  vec2 drag = uMouseVel*0.04*exp(-d*5.0);
  vec2 o = (lean + ripple - drag)*uIdle;
  vec2 uvA = (coverUv(uv, uAspect, uAspA) - 0.5)*0.955 + 0.5 + o;
  vec2 uvB = (coverUv(uv, uAspect, uAspB) - 0.5)*0.955 + 0.5 + o;
  vec4 c = vec4(0.0);
    ${chain}
  gl_FragColor = vec4(c.rgb, 1.0);
}
`
}
