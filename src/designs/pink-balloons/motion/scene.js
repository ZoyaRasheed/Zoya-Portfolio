import * as T from 'three';
import { gsap } from 'gsap';
import { $, clamp, smooth } from '@/lib/dom';
import { disposeScene } from '@/lib/three';

export function createScene(stage, { motion, phone, techBalls }) {
  const { still } = stage;
  const display = getComputedStyle($('h1')).fontFamily;
  const css = getComputedStyle(document.documentElement), col = (n) => new T.Color(css.getPropertyValue(n).trim());
  const PINK = col('--pink'), BURG = col('--burg'), LIME = col('--lime');
  const R = new T.WebGLRenderer({ canvas: $('#gl'), antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, phone() ? 1.5 : 2));
  R.autoClear = false;
  const scene = new T.Scene(); stage.onCleanup(() => disposeScene(R, scene));
  const cam = new T.PerspectiveCamera(35, 1, 0.1, 60), CZ = 12;
  cam.position.z = CZ;
  const tan = Math.tan((35 / 2) * Math.PI / 180);
  let W = 1, H = 1, hh = tan * CZ, hw = 1;

  const room = new T.Scene(); room.background = new T.Color(0.4, 0.2, 0.28);
  [[0, 7, 3, 7, 3, 9], [-8, 1, 3, 2, 7, 6], [8, -1, 4, 2, 5, 4], [0, -7, 2, 8, 2, 1.2]].forEach(([x, y, z, w, h, p]) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(p, p * 0.96, p * 0.98), side: T.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  });
  const pm = new T.PMREMGenerator(R);
  scene.environment = pm.fromScene(room, 0.03).texture; pm.dispose();
  scene.environmentIntensity = 0.75;
  const key = new T.DirectionalLight(0xffffff, 1.5); key.position.set(3, 6, 8); scene.add(key);

  const bgS = new T.Scene(), bgC = new T.Camera();
  const U = { a: { value: PINK.clone() }, b: { value: BURG.clone() }, l: { value: LIME }, r: { value: 0 }, c: { value: new T.Vector2() }, asp: { value: 1 }, t: { value: 0 }, wob: { value: 0 }, rim: { value: 0 } };
  bgS.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 v;uniform vec3 a,b,l;uniform float r,asp,t,wob,rim;uniform vec2 c;
      void main(){vec2 p=vec2(v.x*asp,v.y)-c;float g=atan(p.y,p.x);
      float d=length(p)+wob*(sin(g*5.+t*1.3)*.5+sin(g*9.-t*1.9)*.3+sin(g*3.+t*.7)*.6);
      float e=fwidth(d)*1.2;float i=1.-smoothstep(r-e,r+e,d);float o=1.-smoothstep(r+rim-e,r+rim+e,d);
      vec3 k=mix(a,l,o*step(.0001,rim));k=mix(k,b,i);gl_FragColor=vec4(k,1.);
      #include <colorspace_fragment>
      }`
  })));

  const V = (x, y) => new T.Vector3(x, y, 0), TR = 0.36;
  const bend = (pts, r = 0.3) => {
    const path = new T.CurvePath(); let from = pts[0];
    for (let i = 1; i < pts.length; i++) {
      if (i === pts.length - 1) { path.add(new T.LineCurve3(from, pts[i])); break; }
      const inn = pts[i].clone().sub(pts[i - 1]).normalize(), out = pts[i + 1].clone().sub(pts[i]).normalize();
      const p1 = pts[i].clone().addScaledVector(inn, -r), p2 = pts[i].clone().addScaledVector(out, r);
      path.add(new T.LineCurve3(from, p1)); path.add(new T.QuadraticBezierCurve3(p1, pts[i], p2)); from = p2;
    }
    return path;
  };
  const skin = () => new T.MeshPhysicalMaterial({ color: BURG.clone(), roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 });
  const cap = new T.SphereGeometry(TR, 32, 24);
  const make = (strokes, mat) => {
    const g = new T.Group();
    strokes.forEach((pts) => {
      g.add(new T.Mesh(new T.TubeGeometry(pts.length > 2 ? bend(pts) : new T.LineCurve3(...pts), pts.length > 2 ? 360 : 24, TR, 40), mat));
      [pts[0], pts.at(-1)].forEach((p) => { const s = new T.Mesh(cap, mat); s.position.copy(p); g.add(s); });
    });
    return g;
  };
  const matL = skin(), matO = skin(); matO.color.copy(LIME);
  const Zl = make([[V(-0.78, 0.96), V(0.78, 0.96), V(-0.78, -0.96), V(0.78, -0.96)]], matL);
  const Ol = new T.Group(); Ol.add(new T.Mesh(new T.TorusGeometry(0.97, TR + 0.02, 40, 120), matO));
  const Yl = make([[V(-0.82, 0.96), V(0, -0.02), V(0.82, 0.96)], [V(0, -0.1), V(0, -0.96)]], matL);
  const Al = make([[V(-0.84, -0.96), V(0, 1.12), V(0.84, -0.96)], [V(-0.42, -0.36), V(0.42, -0.36)]], matL);
  const eyes = new T.Group(), white = skin(), dark = skin(); white.color.copy(PINK).lerp(new T.Color(1, 1, 1), 0.55); dark.color.copy(BURG);
  const pups = [-1, 1].map((s) => {
    const e = new T.Group(); e.position.x = s * 0.27;
    e.add(new T.Mesh(new T.SphereGeometry(0.29, 32, 24), white));
    const p = new T.Mesh(new T.SphereGeometry(0.15, 24, 18), dark); p.position.z = 0.2; e.add(p); eyes.add(e); return p;
  });
  eyes.position.z = 0.12; Ol.add(eyes);

  const letters = [Zl, Ol, Yl, Al].map((g, i) => {
    const inner = new T.Group(); inner.add(g);
    const out = new T.Group(); out.add(inner); scene.add(out);
    return { out, inner, i, drop: still ? 0 : 1, jelly: { s: 1 }, cur: null, near: 0 };
  });
  if (!still) letters.forEach((l) => gsap.to(l, { drop: 0, duration: 1.7, delay: 0.15 + l.i * 0.13, ease: 'bounce.out' }));

  const pile = new T.Group(); scene.add(pile);
  let balls = [], live = false;
  const makeBalls = () => {
    if (stage.dead) return;
    const sph = new T.SphereGeometry(1, 48, 32);
    balls = techBalls.map((n, i) => {
      const c = document.createElement('canvas'); c.width = 2048; c.height = 1024;
      const x = c.getContext('2d'), lime = i % 5 === 0, fg = css.getPropertyValue('--burg');
      x.fillStyle = css.getPropertyValue(lime ? '--lime' : '--pink'); x.fillRect(0, 0, 2048, 1024);
      x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
      let fs = 210; x.font = `${fs}px ${display}`;
      fs = Math.min(230, fs * 560 / x.measureText(n).width); x.font = `${fs}px ${display}`;
      x.fillText(n, 512, 512); x.fillText(n, 1536, 512);
      const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
      const m = new T.Mesh(sph, new T.MeshPhysicalMaterial({ map: tx, roughness: 0.28, clearcoat: 0.8 })); pile.add(m);
      return { m, k: 0.86 + (n.length / 10) * 0.3, x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, r: 1 };
    });
    resetBalls();
  };
  const resetBalls = () => balls.forEach((b, i) => {
    b.r = b.k * Math.min(hh * 0.215, hw * 0.255);
    b.x = (((i * 0.618) % 1) * 2 - 1) * (hw - b.r); b.y = hh + b.r + i * b.r * 1.15; b.vx = Math.sin(i * 9) * 1.5; b.vy = 0; b.a = Math.sin(i * 5) * 0.6; b.va = 0;
  });
  const ptr = { x: 0, y: 0, wx: 99, wy: 99, vx: 0, vy: 0 };
  const simulate = (dt) => {
    const floor = -hh + (phone() ? 0.16 : 0.2) * hh;
    for (const b of balls) {
      b.vy -= 17 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      const dx = b.x - ptr.wx, dy = b.y - (ptr.wy - pile.position.y), d = Math.hypot(dx, dy);
      if (d < b.r + 0.35 && d > 0.001) { b.vx += (dx / d) * 0.9 + ptr.vx * 0.12; b.vy += (dy / d) * 0.9 + ptr.vy * 0.12; }
    }
    for (let k = 0; k < 6; k++) {
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, o = a.r + b.r - d;
        if (o > 0) {
          const nx = dx / d, ny = dy / d; a.x -= nx * o / 2; a.y -= ny * o / 2; b.x += nx * o / 2; b.y += ny * o / 2;
          const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (v < 0) { const q = v * 0.66; a.vx += q * nx; a.vy += q * ny; b.vx -= q * nx; b.vy -= q * ny; }
        }
      }
      for (const b of balls) {
        if (b.y < floor + b.r) { b.y = floor + b.r; if (b.vy < 0) b.vy *= -0.42; b.vx *= 0.985; }
        if (Math.abs(b.x) > hw - b.r) { b.x = Math.sign(b.x) * (hw - b.r); b.vx *= -0.5; }
      }
    }
    for (const b of balls) { b.vx *= 0.995; b.va += (-b.vx / b.r * 0.35 - b.a * 1.6 - b.va) * Math.min(1, dt * 5); b.a += b.va * dt; }
  };
  document.fonts.load(`40px ${display}`).catch(() => {}).then(makeBalls);

  let tx = 0, ty = 0;
  addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = 1 - (e.clientY / innerHeight) * 2; }, { passive: true, signal: stage.signal });
  addEventListener('pointerdown', (e) => {
    const x = ((e.clientX / innerWidth) * 2 - 1) * hw, y = (1 - (e.clientY / innerHeight) * 2) * hh;
    letters.forEach((l) => {
      if (!still && l.cur && Math.hypot(l.out.position.x - x, l.out.position.y - y) < l.cur.s * 1.4)
        gsap.fromTo(l.jelly, { s: 0.72 }, { s: 1, duration: 1.2, ease: 'elastic.out(1.2,.3)', overwrite: true });
    });
  }, { passive: true, signal: stage.signal });

  const size = () => {
    W = innerWidth; H = innerHeight; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    hw = hh * cam.aspect; U.asp.value = cam.aspect;
    if (balls.length && !live) resetBalls();
  };
  size(); addEventListener('resize', size, { signal: stage.signal });

  const slot = (n, rx, ry, rz) => {
    const b = $(`[data-l="${n}"]`).getBoundingClientRect();
    return { x: ((b.left + b.width / 2) / W * 2 - 1) * hw, y: (1 - (b.top + b.height / 2) / H * 2) * hh, z: 0, s: (b.height / H) * 2 * hh / 2.75, rx, ry, rz };
  };
  const off = (x, y, r) => ({ x: x * hw * 1.2 + Math.sign(x) * 2, y: y * hh, z: 0, s: 0.9, rx: r, ry: r * 2, rz: r });
  const keys = ['x', 'y', 'z', 's', 'rx', 'ry', 'rz'];
  const mix = (a, b, t) => Object.fromEntries(keys.map((k) => [k, a[k] + (b[k] - a[k]) * t]));
  const stops = () => {
    const top = (id) => $(id).getBoundingClientRect().top + scrollY, ht = (id) => $(id).offsetHeight;
    const A = top('#about'), D = top('#dive'), E = top('#experience'), X = top('#tech'), C = top('#contact');
    const de = D + ht('#dive') - H;
    return [
      { from: 0, to: H * 0.08, p: [() => slot('hero0', 0, 0.18, 0.05), () => slot('hero1', 0, -0.12, 0), () => slot('hero2', 0, 0.12, -0.06), () => slot('hero3', 0, -0.2, 0.05)] },
      { from: A - H * 0.1, to: Math.max(A, D - H * 0.9), p: [() => slot('about0', 0.15, 0.55, -0.16), () => off(1, 0.8, 2), () => off(-1, 0.9, -2), () => off(1, -0.9, 3)] },
      { from: D - H * 0.1, to: de, p: [() => off(-1, -0.6, -4), () => slot('dive1', 0, 0, 0), () => off(-1, 0.9, -3), () => off(1, -0.9, 4)] },
      { from: de + 1, to: E - H * 0.9, p: [() => off(-1, 1, -4), () => ({ ...off(1, 0, 0), x: 0, z: 16 }), () => off(-1, 0, -5), () => off(1, 0, 5)] },
      { from: E - H * 0.1, to: X - H * 1.6, p: [() => off(-1, 1, -5), () => off(1, 1, 1), () => slot('exp2', 0.1, 0.5, 0.14), () => off(1, -0.4, 5)] },
      { from: X - H * 0.7, to: C - H * 1.1, p: [() => off(-1, 0, -3), () => off(1, 0.4, 2), () => off(-1, -1, -3), () => off(1, 0, 3)] },
      { from: C - H * 0.25, to: 1e9, p: [() => slot('con0', 0, 0.2, -0.1), () => slot('con1', 0, 0, 0.08), () => slot('con2', 0, -0.14, 0.08), () => slot('con3', 0, 0.2, -0.08)] }
    ];
  };
  const targets = (y) => {
    const S = stops(); let k = 0;
    while (k < S.length - 1 && y >= S[k + 1].from) k++;
    const a = S[k], b = S[k + 1];
    const t = b && y > a.to ? smooth(clamp((y - a.to) / Math.max(1, b.from - a.to))) : 0;
    return [0, 1, 2, 3].map((i) => t ? mix(a.p[i](), b.p[i](), t) : a.p[i]());
  };

  const wipe = (id) => { const b = $(id).getBoundingClientRect(); return clamp((H * 0.95 - b.top) / (b.height * 0.95)); };
  const tone = new T.Color();
  let last = performance.now(), blink = 0;
  stage.tick((time) => {
    const now = performance.now(), dt = Math.min(0.033, (now - last) / 1000); last = now;
    if (document.hidden) return;
    const y = scrollY, ease = still ? 1 : 1 - Math.exp(-dt * 9);
    ptr.x += (tx - ptr.x) * 0.12; ptr.y += (ty - ptr.y) * 0.12;
    const nx = tx * hw, ny = ty * hh; ptr.vx = clamp((nx - ptr.wx) / dt, -30, 30); ptr.vy = clamp((ny - ptr.wy) / dt, -30, 30); ptr.wx = nx; ptr.wy = ny;

    const db = $('#dive').getBoundingClientRect(), dv = clamp(-db.top / (db.height - H));
    const tg = targets(y);
    const inDive = db.top <= 0 && db.bottom > H - 1;
    if (inDive) tg[1].z = Math.pow(clamp((dv - 0.18) / 0.72), 1.7) * 13;

    letters.forEach((l) => {
      const g = tg[l.i];
      if (!l.cur || (l.i === 1 && !inDive && Math.abs(l.cur.z - g.z) > 8)) l.cur = { ...g };
      keys.forEach((k) => { l.cur[k] += (g[k] - l.cur[k]) * ease; });
      const c = l.cur, bob = still ? 0 : Math.sin(time * 1.3 + l.i * 1.7), calm = l.i === 1 && inDive ? 0 : 1;
      l.out.position.set(c.x, c.y + bob * 0.07 * calm + l.drop * hh * 2.4, c.z);
      const near = calm * clamp(1.6 - Math.hypot(c.x - ptr.wx, c.y - ptr.wy) / 1.9);
      l.near += (near - l.near) * 0.1;
      const j = l.jelly.s;
      l.out.scale.set(c.s * (2 - j) , c.s * j, c.s * (2 - j));
      l.inner.rotation.set(c.rx - ptr.y * 0.22 * calm - l.near * 0.25 * Math.sign(c.y - ptr.wy || 1), c.ry + ptr.x * 0.3 * calm, c.rz + bob * 0.05 * calm + (still ? 0 : clamp(motion.vel * 0.09, -0.4, 0.4)) * calm * (l.i % 2 ? 1 : -1) + l.near * 0.2);
      l.out.visible = c.z < CZ - 0.2 && Math.abs(c.x) < hw + 3;
    });

    const O = letters[1].cur;
    const shut = inDive ? clamp(1 - dv / 0.16) : db.top < 0 && $('#experience').getBoundingClientRect().top > H ? 0 : 1;
    blink = still ? 1 : (time % 4.2 < 0.13 ? 0.08 : 1);
    eyes.scale.set(shut || 0.0001, (shut * blink) || 0.0001, shut || 0.0001); eyes.visible = shut > 0.01;
    const ex = clamp((ptr.wx - O.x) / 3, -1, 1), ey = clamp((ptr.wy - O.y) / 3, -1, 1);
    pups.forEach((p) => p.position.set(ex * 0.13, ey * 0.13, 0.21 - (ex * ex + ey * ey) * 0.03));

    const p1 = wipe('#g1'), p2 = wipe('#g2'), p3 = wipe('#g3');
    U.t.value = still ? 0 : time; U.wob.value = 0; U.rim.value = 0; U.c.value.set(0, 0);
    let darkness = 0;
    if (p3 > 0 || p2 > 0 || p1 > 0) {
      const [p, a, b] = p3 > 0 ? [p3, BURG, PINK] : p2 > 0 ? [p2, PINK, BURG] : [p1, BURG, PINK];
      U.a.value.copy(a); U.b.value.copy(b); U.c.value.set(0, -1.15); U.wob.value = 0.09 * (p < 1 ? 1 : 0);
      U.r.value = p >= 1 ? 99 : -0.2 + p * (Math.hypot(U.asp.value, 2.15) + 0.5); U.rim.value = p < 1 ? 0.13 : 0;
      darkness = b === BURG ? p : 1 - p;
    } else {
      U.a.value.copy(PINK); U.b.value.copy(BURG);
      const dist = CZ - O.z, hole = (0.97 - TR + 0.05) * O.s / (Math.max(dist, 0.01) * tan);
      U.r.value = db.top > 0 ? -1 : (dv > 0.92 || dist < 0.25) ? 99 : hole * smooth(clamp(dv / 0.16)) || -1;
      darkness = db.top > 0 ? 0 : clamp((dv - 0.6) * 4);
    }
    matL.color.copy(tone.copy(BURG).lerp(PINK, darkness));

    const tb = $('#tech').getBoundingClientRect();
    const show = tb.top < H * 0.45 && tb.bottom > 0;
    pile.visible = show;
    if (show && balls.length) {
      if (!live) { live = true; resetBalls(); if (still) for (let i = 0; i < 900; i++) simulate(1 / 60); }
      pile.position.y = tb.top > 0 ? -tb.top / H * 2 * hh : tb.bottom < H ? (H - tb.bottom) / H * 2 * hh : 0;
      if (!still) { simulate(dt / 2); simulate(dt / 2); }
      balls.forEach((b) => { b.m.position.set(b.x, b.y, 0); b.m.scale.setScalar(b.r); b.m.rotation.set(Math.atan2(b.y, CZ), -Math.atan2(b.x, CZ), b.a); });
    } else live = false;

    R.clear(); R.render(bgS, bgC); R.render(scene, cam);
  });
}
