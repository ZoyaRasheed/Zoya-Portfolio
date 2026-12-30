import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { LOGOS } from "../lib/logos";
import { drives, paint, vents } from "./textures";

const TURN = Math.PI * 2;
const UNITS = 8;

const badge = ({ name, path }, family) => paint(512, 512, (g) => {
  g.fillStyle = "rgba(13,16,22,.94)";
  g.strokeStyle = "rgba(255,255,255,.5)";
  g.lineWidth = 5;
  g.beginPath();
  g.roundRect(6, 6, 500, 500, 96);
  g.fill();
  g.stroke();
  g.fillStyle = "#fff";
  g.save();
  g.translate(136, 74);
  g.scale(10, 10);
  g.fill(new Path2D(path));
  g.restore();
  g.font = `600 62px ${family}`;
  g.textAlign = "center";
  g.fillText(name, 256, 424, 440);
});

export function createServer({ renderer, scene, pink, family }) {
  const group = new T.Group(), rack = new T.Group();
  group.add(rack);

  const room = new RoomEnvironment(), baker = new T.PMREMGenerator(renderer);
  scene.environment = baker.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.55;
  baker.dispose();
  room.dispose();

  const metal = new T.MeshStandardMaterial({ color: 0x2a313d, roughness: 0.34, metalness: 0.85 });
  const frame = new T.MeshStandardMaterial({ color: 0x8d96a6, roughness: 0.28, metalness: 0.95 });
  const glow = new T.MeshBasicMaterial({ color: pink });
  const faces = [drives(), vents()].map((map) => new T.MeshStandardMaterial({ map, roughness: 0.5, metalness: 0.4 }));
  const add = (geometry, material, x, y, z) => {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    rack.add(mesh);
    return mesh;
  };

  const unit = new T.BoxGeometry(1.62, 0.29, 1.2), face = new T.PlaneGeometry(1.58, 0.25);
  const rowY = (i) => (i - (UNITS - 1) / 2) * 0.325;
  for (let i = 0; i < UNITS; i++) {
    add(unit, metal, 0, rowY(i), 0);
    add(face, faces[i % 3 === 1 ? 1 : 0], 0, rowY(i), 0.602);
  }
  const post = new T.BoxGeometry(0.07, 2.74, 0.07), plate = new T.BoxGeometry(1.84, 0.07, 1.36), strip = new T.BoxGeometry(0.022, 2.6, 0.022);
  for (const x of [-0.87, 0.87]) {
    for (const z of [-0.63, 0.63]) add(post, frame, x, 0, z);
    add(strip, glow, x, 0, 0.672);
  }
  for (const y of [-1.4, 1.4]) add(plate, frame, 0, y, 0);

  const perUnit = 3, lights = new T.InstancedMesh(new T.SphereGeometry(0.02, 10, 8), new T.MeshBasicMaterial(), UNITS * perUnit);
  const spot = new T.Object3D(), on = new T.Color(pink), white = new T.Color("#fff"), off = new T.Color("#39414f");
  for (let i = 0; i < lights.count; i++) {
    spot.position.set(-0.72 + (i % perUnit) * 0.065, rowY(Math.floor(i / perUnit)), 0.612);
    spot.updateMatrix();
    lights.setMatrixAt(i, spot.matrix);
    lights.setColorAt(i, off);
  }
  rack.add(lights);

  const tile = new T.PlaneGeometry(0.92, 0.92), dot = new T.SphereGeometry(0.035, 12, 10);
  const wire = new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28 });
  const track = new T.Mesh(new T.TorusGeometry(1, 0.0035, 8, 200), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 }));
  track.rotation.x = Math.PI / 2;
  const orbit = new T.Group();
  orbit.rotation.set(0.42, 0, -0.2);
  orbit.scale.setScalar(2.3);
  orbit.add(track);
  group.add(orbit);

  const tools = LOGOS.map((logo, i) => {
    const mesh = new T.Mesh(tile, new T.MeshBasicMaterial({ map: badge(logo, family), transparent: true }));
    const line = new T.Line(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(new Float32Array(6), 3)), wire);
    const packet = new T.Mesh(dot, glow);
    line.frustumCulled = false;
    group.add(mesh, line, packet);
    return { mesh, line, packet, angle: (i / LOGOS.length) * TURN };
  });

  const update = (t, { x, y, turnX, turnY, scale, flight }) => {
    group.visible = flight < 0.98;
    if (!group.visible) return;
    group.position.set(x, y + Math.sin(t * 0.7) * 0.06, flight * flight * 13);
    group.scale.setScalar(scale);
    group.rotation.set(-turnY * 0.1, turnX * 0.16, 0);
    rack.rotation.set(0.16, -0.5 + Math.sin(t * 0.35) * 0.22, 0);
    orbit.updateMatrix();
    tools.forEach(({ mesh, line, packet, angle }, i) => {
      const a = angle + t * 0.16;
      mesh.position.set(Math.cos(a), 0, Math.sin(a)).applyMatrix4(orbit.matrix);
      const { x: px, y: py, z: pz } = mesh.position;
      line.geometry.attributes.position.setXYZ(1, px, py, pz);
      line.geometry.attributes.position.needsUpdate = true;
      const travel = (t * 0.35 + i * 0.27) % 1;
      packet.position.copy(mesh.position).multiplyScalar(i % 2 ? travel : 1 - travel);
    });
    for (let i = 0; i < lights.count; i++) {
      const v = Math.sin(t * (1.8 + (i % 5) * 0.7) + i * 2.4);
      lights.setColorAt(i, v > 0.55 ? on : v > -0.2 ? white : off);
    }
    lights.instanceColor.needsUpdate = true;
  };

  return { group, update };
}
