'use client'

/* ── Reaction–diffusion, revealed by light ────────────────────────────────────
   Gray-Scott on the GPU (ping-pong half-float targets at 1/3 resolution,
   several steps per frame), seeded continuously by the cursor. The pattern is
   printed on the paper as a faint emboss: you only really see it inside the
   cursor's flashlight and when a slow scanning band of light sweeps across. */

import * as React from 'react'
import * as THREE from 'three'
import { pointer, env, initInput, visibleTicker } from '../core/store'
import { NOISE2 } from '../core/glsl'

const VERT = /* glsl */ `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}`

const SIM = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uMouse;   // uv, <0 when outside
uniform float uAspect;
uniform float uFeed;
uniform float uKill;
uniform float uSeed;   // 0..1 strength of the cursor brush
void main(){
  vec2 c=texture2D(uState,vUv).rg;
  vec2 lap=
     texture2D(uState,vUv+vec2(-uTexel.x,0.0)).rg*0.2
    +texture2D(uState,vUv+vec2(uTexel.x,0.0)).rg*0.2
    +texture2D(uState,vUv+vec2(0.0,-uTexel.y)).rg*0.2
    +texture2D(uState,vUv+vec2(0.0,uTexel.y)).rg*0.2
    +texture2D(uState,vUv+uTexel*vec2(-1.0,-1.0)).rg*0.05
    +texture2D(uState,vUv+uTexel*vec2(1.0,-1.0)).rg*0.05
    +texture2D(uState,vUv+uTexel*vec2(-1.0,1.0)).rg*0.05
    +texture2D(uState,vUv+uTexel*vec2(1.0,1.0)).rg*0.05
    -c;
  float u=c.r,v=c.g,uvv=u*v*v;
  float du=1.0*lap.r-uvv+uFeed*(1.0-u);
  float dv=0.5*lap.g+uvv-(uFeed+uKill)*v;
  u+=du;v+=dv;
  if(uMouse.x>=0.0){
    vec2 d=(vUv-uMouse)*vec2(uAspect,1.0);
    float r=length(d);
    v=mix(v,0.9,smoothstep(0.022,0.0,r)*uSeed);
  }
  gl_FragColor=vec4(clamp(u,0.0,1.0),clamp(v,0.0,1.0),0.0,1.0);
}
`

const INIT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uAspect;
${NOISE2}
void main(){
  // sparse islands of V scattered over the paper
  vec2 p=vUv*vec2(uAspect,1.0)*9.0;
  float n=vnoise(p)*0.7+vnoise(p*3.1)*0.3;
  float v=step(0.78,n)*0.6;
  gl_FragColor=vec4(1.0,v,0.0,1.0);
}
`

const SHOW = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uMouse;
uniform float uAspect;
uniform float uTime;
uniform float uLight; // 0..1 flashlight presence (fades when the cursor leaves)
uniform vec3 uInk;
uniform vec3 uTint;
void main(){
  float v=texture2D(uState,vUv).g;
  float vx=texture2D(uState,vUv+vec2(uTexel.x,0.0)).g-texture2D(uState,vUv-vec2(uTexel.x,0.0)).g;
  float vy=texture2D(uState,vUv+vec2(0.0,uTexel.y)).g-texture2D(uState,vUv-vec2(0.0,uTexel.y)).g;
  vec3 n=normalize(vec3(-vx*6.0,-vy*6.0,1.0));

  vec2 asp=vec2(uAspect,1.0);
  vec2 m=uMouse.x>=0.0?uMouse:vec2(0.5,-2.0);
  vec3 lp=vec3((m-vUv)*asp,0.35);
  vec3 L=normalize(lp);
  float diff=max(dot(n,L),0.0);
  vec3 H=normalize(L+vec3(0.0,0.0,1.0));
  float spec=pow(max(dot(n,H),0.0),48.0);

  // flashlight around the cursor
  // kept tight so the answers stay readable: the texture is a discovery, not a wallpaper
  float fl=smoothstep(0.22,0.0,length((vUv-m)*asp))*uLight;
  // a slow scanning band, diagonal, every ~6 s
  float ph=fract(uTime/6.0)*1.8-0.4;
  float band=smoothstep(0.07,0.0,abs((vUv.x*0.75+vUv.y*0.25)-ph));
  float vis=0.025+fl*0.8+band*0.3;

  float ink=smoothstep(0.12,0.42,v);
  float edge=length(vec2(vx,vy))*8.0;
  float a=clamp((ink*0.5+edge*0.35)*vis + spec*vis*0.55,0.0,1.0);
  vec3 col=mix(uInk,uTint,clamp(spec*1.5+band*0.4,0.0,1.0))*(0.75+0.25*diff);
  gl_FragColor=vec4(col*a,a); // premultiplied
}
`

export function ReactionDiffusion({ className }: { className?: string }) {
  const wrap = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    initInput()
    const host = wrap.current
    if (!host) return

    const renderer = new THREE.WebGLRenderer({ alpha: true, premultipliedAlpha: true, antialias: false })
    renderer.setPixelRatio(1)
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    host.appendChild(renderer.domElement)

    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const scene = new THREE.Scene()
    const quadGeo = new THREE.PlaneGeometry(2, 2)
    const quad = new THREE.Mesh(quadGeo)
    scene.add(quad)

    const type = renderer.capabilities.isWebGL2 ? THREE.HalfFloatType : THREE.FloatType
    const mkRT = (w: number, h: number) =>
      new THREE.WebGLRenderTarget(w, h, {
        type,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        wrapS: THREE.ClampToEdgeWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
      })
    let a = mkRT(2, 2)
    let b = mkRT(2, 2)

    const shared = { uTexel: { value: new THREE.Vector2() }, uAspect: { value: 1 }, uMouse: { value: new THREE.Vector2(-1, -1) } }
    const sim = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: SIM,
      uniforms: { ...shared, uState: { value: null }, uFeed: { value: 0.0545 }, uKill: { value: 0.062 }, uSeed: { value: 0 } },
    })
    const init = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: INIT, uniforms: { uAspect: shared.uAspect } })
    const show = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: SHOW,
      transparent: true,
      uniforms: {
        ...shared,
        uState: { value: null },
        uTime: { value: 0 },
        uLight: { value: 0 },
        uInk: { value: new THREE.Color('#16151A') },
        uTint: { value: new THREE.Color('#6D28D9') },
      },
    })

    let W = 0
    let H = 0
    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      const sw = Math.max(64, Math.round(w / 3))
      const sh = Math.max(64, Math.round(h / 3))
      if (sw === W && sh === H) return
      W = sw
      H = sh
      a.dispose()
      b.dispose()
      a = mkRT(W, H)
      b = mkRT(W, H)
      shared.uTexel.value.set(1 / W, 1 / H)
      shared.uAspect.value = w / h
      quad.material = init
      renderer.setRenderTarget(a)
      renderer.render(scene, cam)
      renderer.setRenderTarget(null)
      // let the pattern grow a little before anyone sees it
      steps(env.reduced ? 1400 : 500)
    }

    function steps(n: number) {
      quad.material = sim
      for (let i = 0; i < n; i++) {
        sim.uniforms.uState.value = a.texture
        renderer.setRenderTarget(b)
        renderer.render(scene, cam)
        const t = a
        a = b
        b = t
      }
      renderer.setRenderTarget(null)
    }

    function draw(time: number) {
      quad.material = show
      show.uniforms.uState.value = a.texture
      show.uniforms.uTime.value = time
      renderer.render(scene, cam)
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      draw(0)
    })
    ro.observe(host)

    let light = 0
    const frame = (time: number) => {
      const r = host.getBoundingClientRect()
      const mx = (pointer.x - r.left) / r.width
      const my = 1 - (pointer.y - r.top) / r.height
      const inside = pointer.active && mx >= 0 && mx <= 1 && my >= 0 && my <= 1
      shared.uMouse.value.set(inside ? mx : -1, inside ? my : -1)
      light += ((inside ? 1 : 0) - light) * 0.06
      show.uniforms.uLight.value = light
      // the brush seeds harder the faster you move
      sim.uniforms.uSeed.value = inside ? Math.min(0.25 + pointer.speed * 0.04, 1) : 0
      steps(8)
      draw(time)
    }

    let stop = () => {}
    if (env.reduced) draw(0)
    else stop = visibleTicker(host, (t) => frame(t))

    return () => {
      stop()
      ro.disconnect()
      a.dispose()
      b.dispose()
      sim.dispose()
      init.dispose()
      show.dispose()
      quadGeo.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={wrap} className={className ?? 'pointer-events-none absolute inset-0'} aria-hidden />
}
