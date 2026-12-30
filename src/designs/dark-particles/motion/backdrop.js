import * as T from "three";

export function createBackdrop({ pink }) {
  const rows = 30, cols = 120, narrowCols = 33, stars = 2600;
  const total = rows * cols + stars;
  const position = new Float32Array(total * 3), seed = new Float32Array(total * 3);
  for (let i = 0; i < total; i++) {
    const wave = i < rows * cols;
    position.set(wave
      ? [0, -0.8, 4 - (Math.floor(i / cols) / rows) * 18]
      : [Math.random() * 2 - 1, Math.random() * 2 - 1, 2 - Math.random() * 14], i * 3);
    seed.set([Math.random(), Math.random(), wave ? (i % cols) + 1 : 0], i * 3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(position, 3));
  geometry.setAttribute("seed", new T.BufferAttribute(seed, 3));

  const uniforms = { time: { value: 0 }, view: { value: new T.Vector2() }, leave: { value: 0 }, columns: { value: cols }, share: { value: 1 }, dpr: { value: 1 }, pink: { value: pink } };
  const points = new T.Points(geometry, new T.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `attribute vec3 seed;uniform float time,leave,dpr,columns,share;uniform vec2 view;varying float light;varying float tint;
      void main(){
        float depth=(12.-position.z)/12.;
        float wave=step(.5,seed.z);
        float across=mix(position.x,(seed.z-1.)/(columns-1.)*2.-1.,wave);
        float shown=mix(step(fract(seed.x*97.),share),step(seed.z,columns+.5),wave);
        vec3 p=vec3(across*view.x*1.15*depth,position.y*view.y,position.z);
        if(wave>.5)p.y+=(sin(p.x*.8+time*.6)+sin(p.z*.9-time*.8)+sin((p.x+p.z)*.5+time*.4))*.22-leave*3.;
        else p.y*=depth;
        p.z+=leave*leave*9.;
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((.8+pow(seed.x,4.)*1.8)*dpr*24./-v.z,1.2*dpr,7.*dpr);
        light=shown*(.45+.55*seed.y)*(.7+.3*sin(time*2.+seed.x*50.))*(1.-leave)*smoothstep(.3,2.,-v.z);
        tint=step(.86,seed.y);
      }`,
    fragmentShader: `uniform vec3 pink;varying float light;varying float tint;
      void main(){
        float a=smoothstep(.5,.12,length(gl_PointCoord-.5))*light;
        gl_FragColor=vec4(mix(vec3(.93,.96,1.),pink,tint),a);
        #include <colorspace_fragment>
      }`,
  }));
  points.frustumCulled = false;

  const update = (time, { hw, hh, dpr, leave, narrow }) => {
    points.visible = leave < 1;
    uniforms.time.value = time;
    uniforms.view.value.set(hw, hh);
    uniforms.dpr.value = dpr;
    uniforms.leave.value = leave;
    uniforms.columns.value = narrow ? narrowCols : cols;
    uniforms.share.value = narrow ? 0.42 : 1;
  };

  return { points, update };
}
