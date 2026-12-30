import * as T from 'three';
import { gsap } from 'gsap';
import { $, $$, box, clamp, screens, span, through } from '@/lib/dom';
import { disposeScene } from '@/lib/three';
import { createBackdrop } from './backdrop';
import { createSatellite } from './satellite';
import { createServer } from './server';

export async function createScene(stage) {
  const { still } = stage;
  const family = getComputedStyle(document.body).fontFamily;
  const pink = getComputedStyle(document.documentElement).getPropertyValue('--pink').trim();
  const zones = $$('.zone');
  await document.fonts.load('600 300px ' + family).catch(() => {});
  if (stage.dead) return () => {};
  const cv = $('#gl'), R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false });
  const scene = new T.Scene(); stage.onCleanup(() => disposeScene(R, scene));
  const cam = new T.PerspectiveCamera(35, 1, 0.1, 80); cam.position.z = 12;
  const hh = Math.tan((35 / 2) * Math.PI / 180) * 12; let hw = 1;
  const isCompact = () => innerWidth < 1100 || innerWidth <= innerHeight || matchMedia('(pointer: coarse)').matches;
  const small = innerWidth < 820, N = small ? 9000 : 20000;

  const sky = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader: 'varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}void main(){float g=pow(1.-v.y,2.2);vec3 c=mix(vec3(0.),vec3(.085,.105,.14),g)+(h(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(c,1.);}' }));
  sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);

  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
  const glyph = (ch) => {
    const c = document.createElement('canvas'); c.width = c.height = 400;
    const x = c.getContext('2d', { willReadFrequently: true }); x.font = '600 300px ' + family; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 200, 200);
    const d = x.getImageData(0, 0, 400, 400).data, o = []; let a = 400, b = 0, l = 400, r = 0;
    for (let j = 0; j < 400; j++) for (let i = 0; i < 400; i++) if (d[(j * 400 + i) * 4 + 3] > 120) { o.push([i, j]); a = Math.min(a, j); b = Math.max(b, j); l = Math.min(l, i); r = Math.max(r, i); }
    const k = b - a; return o.map(([i, j]) => [(i - (l + r) / 2) / k, -(j - (a + b) / 2) / k]);
  };
  const gB1 = glyph('{'), gB2 = glyph('}'), gZ = glyph('Z');
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const NAMES = ['ring', 'brace', 'field', 'data', 'atom', 'boxes', 'zed'];
  const make = {
    ring: () => {
      if (isCompact() || rnd() < 0.3) return [(rnd() * 2 - 1) * hw * 1.9, (rnd() * 2 - 1) * hw * 1.9, 1 - rnd() * 12];
      const a = rnd() * 6.283, r = 3.4 * (1 + gauss() * (0.09 + 0.06 * Math.sin(a * 3)));
      return [Math.cos(a) * r, Math.sin(a) * r, Math.sin(a + 0.8) * 0.9 + gauss() * 0.4];
    },
    brace: () => { const right = rnd() < 0.5, g = pick(right ? gB2 : gB1), z = gauss() * 0.28;
      if (small) { const s = hw * 1.7; return [g[1] * s, (right ? -1 : 1) * hh * 0.68 - g[0] * s, z]; }
      const s = hh * 1.32; return [g[0] * s + (right ? 1 : -1) * hw * 0.8, g[1] * s, z]; },
    field: () => [(rnd() * 2 - 1) * hw * 1.8, (rnd() * 2 - 1) * hh * 1.6, 3 - rnd() * 14],
    data: () => { const k = Math.floor(rnd() * 3) - 1, a = rnd() * 6.283, q = rnd(), h = 0.62;
      const y0 = k * 0.98; if (q < 0.45) return [Math.cos(a) * 1.45, y0 + (rnd() - 0.5) * h, Math.sin(a) * 1.45];
      if (q < 0.75) return [Math.cos(a) * 1.45, y0 + (rnd() < 0.5 ? -1 : 1) * h / 2, Math.sin(a) * 1.45]; const r = Math.sqrt(rnd()) * 1.45; return [Math.cos(a) * r, y0 + h / 2, Math.sin(a) * r]; },
    atom: () => { if (rnd() < 0.16) { const a = rnd() * 6.283, z = rnd() * 2 - 1, r = Math.sqrt(1 - z * z) * 0.4; return [Math.cos(a) * r, Math.sin(a) * r, z * 0.4]; }
      const k = Math.floor(rnd() * 3) * 1.0472, a = rnd() * 6.283, x = Math.cos(a) * 1.95 + gauss() * 0.07, y = Math.sin(a) * 0.72 + gauss() * 0.07; return [x * Math.cos(k) - y * Math.sin(k), x * Math.sin(k) + y * Math.cos(k), Math.sin(a) * 0.5 + gauss() * 0.07]; },
    boxes: () => { const c = pick([[-1.12, -0.75], [0, -0.75], [1.12, -0.75], [-0.56, 0.3], [0.56, 0.3]]), s = 0.48, p = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1];
      const ax = Math.floor(rnd() * 3); p[ax] = rnd() < 0.5 ? -1 : 1; if (rnd() < 0.72) { const b = (ax + 1 + Math.floor(rnd() * 2)) % 3; p[b] = rnd() < 0.5 ? -1 : 1; } return [c[0] + p[0] * s, c[1] + p[1] * s + 0.2, p[2] * s]; },
    zed: () => { const g = pick(gZ), e = rnd(); return [g[0], g[1], e < 0.6 ? (rnd() < 0.5 ? -0.13 : 0.13) : (rnd() - 0.5) * 0.26]; }
  };
  const geo = new T.BufferGeometry();
  const fill = () => NAMES.forEach((n) => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set(make[n](), i * 3); geo.setAttribute(n, new T.BufferAttribute(a, 3)); });
  const rr = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) rr[i] = rnd(); geo.setAttribute('rr', new T.BufferAttribute(rr, 4));
  geo.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3));
  const U = { t: { value: 0 }, A: { value: 0 }, B: { value: 0 }, m: { value: 0 }, px: { value: 1 }, ptr: { value: new T.Vector2(99, 99) }, boom: { value: 0 }, dive: { value: 0 }, spin: { value: 0 }, calm: { value: 0 }, born: { value: still ? 1 : 0 }, pink: { value: new T.Color(pink) },
    P: { value: NAMES.map(() => new T.Vector4(0, 0, 0, 1)) }, S: { value: NAMES.map(() => new T.Vector2()) } };
  const pts = new T.Points(geo, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `attribute vec3 ring,brace,field,data,atom,boxes,zed;attribute vec4 rr;
      uniform float t,m,px,boom,dive,born,spin,calm;uniform int A,B;uniform vec2 ptr;uniform vec4 P[7];uniform vec2 S[7];varying float al;varying float pk;
      vec3 raw(int i){return i==0?ring:i==1?brace:i==2?field:i==3?data:i==4?atom:i==5?boxes:zed;}
      vec3 at(int i){vec3 p=raw(i)*P[i].w;if(i==0)p.xy=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*p.xy;float a=S[i].x,b=S[i].y;p=vec3(p.x*cos(a)+p.z*sin(a),p.y,-p.x*sin(a)+p.z*cos(a));p=vec3(p.x,p.y*cos(b)-p.z*sin(b),p.y*sin(b)+p.z*cos(b));return p+P[i].xyz;}
      void main(){float k=smoothstep(rr.x*.45,rr.x*.45+.55,m);vec3 p=mix(at(A),at(B),k);
        float mid=sin(k*3.1416);p+=mid*vec3(sin(p.y*1.7+rr.y*6.+t),cos(p.x*1.5+rr.z*6.+t*.8),sin(rr.w*6.+t))*.75;
        p+=vec3(sin(t*.7+rr.y*40.),cos(t*.6+rr.z*40.),0.)*.025;
        p.xy*=1.+dive*dive*(rr.y*1.1);p.z+=dive*dive*rr.z*rr.z*8.;
        vec2 d=p.xy-ptr;float q=exp(-dot(d,d)*1.5);p.xy+=normalize(d+.0001)*q*.55;p.z+=q*.6;
        vec3 dir=normalize(vec3(rr.y-.5,rr.z-.5,rr.w-.3)+.001);p+=dir*boom*(2.+rr.x*6.);
        p=mix(dir*vec3(16.,12.,8.),p,smoothstep(rr.x*.5,rr.x*.5+.5,born));
        vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
        float s=.55+pow(rr.w,5.)*2.2;gl_PointSize=clamp(s*px*26./-v.z,1.*px,9.*px);
        pk=step(.86,rr.y);al=(.42+.58*rr.z)*(.75+.25*sin(t*2.+rr.x*50.))*smoothstep(.3,2.2,-v.z);if(A==0)al*=mix(1.,mix(step(.9,rr.x),1.,k),calm);}`,
    fragmentShader: `uniform vec3 pink;varying float al;varying float pk;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.12,d)*al;gl_FragColor=vec4(mix(vec3(.93,.96,1.),pink,pk),a);
      #include <colorspace_fragment>
    }` }));
  pts.frustumCulled = false; scene.add(pts);
  const server = createServer({ renderer: R, scene, pink: new T.Color(pink), family }); scene.add(server.group);
  const satellite = createSatellite({ pink: new T.Color(pink), family }); scene.add(satellite.group);
  const backdrop = createBackdrop({ pink: new T.Color(pink) }); scene.add(backdrop.points);
  const deck = $('.deck');
  const key = new T.DirectionalLight(0xffffff, 2.2), rim = new T.DirectionalLight(pink, 5);
  key.position.set(-1, 5, 8); rim.position.set(9, 1, -2); scene.add(key, rim);

  const place = () => {
    U.calm.value = isCompact() ? 1 : 0;
    R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 2)); R.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); hw = hh * cam.aspect; U.px.value = R.getPixelRatio() * innerHeight / 860;
    const v = U.P.value, tall = cam.aspect < 0.95, s = tall ? hw * 0.36 : Math.min(1.35, hw * 0.21);
    [3, 4, 5].forEach((i) => v[i].set(tall ? 0 : hw * 0.5, tall ? hh * 0.42 : -0.1, 0, s * (i === 3 ? 0.98 : 1)));
    v[6].set(tall ? hw * 0.12 : hw * 0.42, tall ? hh * 0.06 : hh * 0.02, 0, tall ? hw * 1.05 : hh * 1.12);
  };
  place(); fill();
  if (!still) gsap.to(U.born, { value: 1, duration: 2.4, ease: 'power2.out' });

  let mx = 99, my = 99;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; mx = (e.clientX / innerWidth * 2 - 1) * hw; my = (1 - e.clientY / innerHeight * 2) * hh; }, { passive: true, signal: stage.signal });
  $('#contact').addEventListener('click', (e) => { if (still || e.target.closest('a,button')) return; gsap.killTweensOf(U.boom); gsap.fromTo(U.boom, { value: U.boom.value }, { value: 1, duration: 0.35, ease: 'power3.out', onComplete: () => gsap.to(U.boom, { value: 0, duration: 1.8, ease: 'elastic.out(1,.55)' }) }); }, { signal: stage.signal });

  const I = Object.fromEntries(NAMES.map((n, i) => [n, i]));
  const shapes = () => {
    const H = innerHeight;
    const wk = box($('#work')).top, ex = box($('#experience')).top, tc = box($('#tech')).top, co = box($('#contact')).top, ab = box($('#about')).top, t = through('#tech');
    if (co < H * 1.05) return ['field', 'zed', span(co, H * 0.7, -H * 0.75)];
    if (tc < 0) return t < 0.5 ? ['data', 'atom', span(t, 0.27, 0.42)] : ['atom', 'boxes', span(t, 0.6, 0.75)];
    if (ex < H * 1.2) return ['field', 'data', span(tc, H * 0.95, 0)];
    if (wk < 0) return ['field', 'field', 0];
    return ['ring', 'brace', span(ab, H * 0.95, -H * 0.3)];
  };
  stage.tick((time) => {
    const H = innerHeight, W = innerWidth;
    const z = zones.map(box).find((b) => b.bottom > 0 && b.top < H);
    cv.style.visibility = z ? '' : 'hidden'; zones.forEach((q) => { q.style.clipPath = ''; });
    if (!z || document.hidden) return;
    const top = Math.max(0, z.top), bot = Math.max(0, H - z.bottom), e = clamp(Math.max(top, bot) / (H * 0.35));
    const side = e * Math.max(18, W * 0.02);
    cv.style.clipPath = e ? `inset(${top}px ${side}px ${bot}px ${side}px round ${top ? e * 14 : 0}px ${top ? e * 14 : 0}px ${bot ? e * 14 : 0}px ${bot ? e * 14 : 0}px)` : '';
    zones.find((q) => box(q).bottom > 0 && box(q).top < H).style.clipPath = e ? `inset(0 ${side}px)` : '';
    const [a, b, m] = shapes(), tm = still ? 0 : time;
    U.t.value = tm; U.A.value = I[a]; U.B.value = I[b]; U.m.value = m;
    const s = screens('#hero'), h = clamp(s / 2), build = span(s, 1.7, 3.9), ab = box($('#about')).top;
    U.dive.value = a === 'ring' ? span(h, 0.1, 0.95) * (1 - span(ab, H * 0.95, H * 0.2)) : 0;
    U.ptr.value.x += (mx - U.ptr.value.x) * 0.14; U.ptr.value.y += (my - U.ptr.value.y) * 0.14;
    const S = U.S.value, lx = clamp(mx / hw, -1, 1) || 0, ly = clamp(my / hh, -1, 1) || 0;
    S[0].set(Math.sin(tm * 0.25) * 0.16, 0.06); S[1].set(Math.sin(tm * 0.5) * 0.05, 0); S[2].set(Math.sin(tm * 0.08) * 0.12 + scrollY * 0.00006, 0);
    S[3].set(tm * 0.35, 0.42); S[4].set(Math.sin(tm * 0.6) * 0.75, 0.2); S[5].set(tm * 0.3 + 0.5, 0.38); S[6].set((mx > 90 ? Math.sin(tm * 0.6) * 0.5 : lx * 0.6), mx > 90 ? 0 : -ly * 0.3);
    const tall = W <= H, enter = span(h, 0, 0.45), glide = enter * enter * (3 - 2 * enter);
    const edge = 1 - 2 * (deck.offsetTop + deck.offsetHeight) / H;
    const fit = tall ? clamp((edge + 0.98) * hh / 3.55, hw * 0.2, hw * 0.36) : Math.min(hw * 0.142, hh * 0.27);
    const homeX = tall ? 0 : hw * 0.52, homeY = tall ? edge * hh - 1.95 * fit : -hh * 0.05;
    backdrop.update(tm, { hw, hh, dpr: R.getPixelRatio(), leave: span(s, 0.15, 1.3), narrow: W < 820 });
    if (U.calm.value) U.P.value[0].set(0, 0, 0, 1);
    else U.P.value[0].set(homeX * (1 - glide), homeY * (1 - glide), 0, fit * 0.84 + (1.25 - fit * 0.84) * glide);
    U.spin.value = tm * 0.06 + h * 3.6 + build * 1.2;
    const flight = span(h, 0.04, 0.55);
    server.update(tm, { x: homeX, y: homeY - (tall ? flight * hh * 1.1 : 0), turnX: lx, turnY: ly, scale: fit * (tall ? 1 : 0.9) * Math.max(0.001, U.born.value), flight });
    satellite.update(tm, { camera: cam, hw, hh, tall, enter: span(s, 0.9, 1.7), build, exit: 1 - span(ab, H * 0.15, H * 0.95) });
    R.render(scene, cam);
  });

  let fw = innerWidth, fh = innerHeight, calm = U.calm.value;
  return () => {
    place();
    if (calm === U.calm.value && innerWidth === fw && Math.abs(innerHeight - fh) < 120) return;
    fw = innerWidth; fh = innerHeight; calm = U.calm.value; fill();
  };
}
