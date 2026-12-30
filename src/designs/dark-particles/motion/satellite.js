import * as T from "three";
import { $, $$, clamp, smooth, span } from "@/lib/dom";
import { drives, paint, vents } from "./textures";

const TURN = Math.PI * 2;
const rand = (i, k) => {
  const v = Math.sin(i * 91.7 + k * 263.1) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};

const cells = () => paint(256, 340, (g) => {
  g.fillStyle = "#c9d0dc";
  g.fillRect(0, 0, 256, 340);
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 4; c++) {
      const shade = g.createLinearGradient(c * 63, r * 56, c * 63 + 60, r * 56 + 54);
      shade.addColorStop(0, "#2a3550");
      shade.addColorStop(1, "#0f1524");
      g.fillStyle = shade;
      g.fillRect(6 + c * 62, 6 + r * 55, 58, 51);
    }
  }
});

const lock = (pink) => paint(256, 256, (g) => {
  g.fillStyle = "#12161d";
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = pink;
  g.fillStyle = pink;
  g.lineWidth = 16;
  g.beginPath();
  g.arc(128, 108, 34, Math.PI, 0);
  g.stroke();
  g.beginPath();
  g.roundRect(78, 108, 100, 78, 14);
  g.fill();
});

const word = (text, family, color) => paint(384, 160, (g) => {
  g.font = `600 104px ${family}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = color;
  g.fillText(text, 192, 84);
});

export function createSatellite({ pink, family }) {
  const group = new T.Group(), pieces = [];
  const hex = `#${pink.getHexString()}`;
  const caption = $(".mission p"), labels = $$(".mission li");

  const foil = new T.MeshStandardMaterial({ color: 0x4a5364, roughness: 0.32, metalness: 0.85 });
  const steel = new T.MeshStandardMaterial({ color: 0xc4ccd8, roughness: 0.25, metalness: 0.9, side: T.DoubleSide });
  const panel = new T.MeshStandardMaterial({ map: cells(), roughness: 0.28, metalness: 0.5 });
  const cable = new T.MeshStandardMaterial({ color: 0x59616f, roughness: 0.5, emissive: pink, emissiveIntensity: 0 });
  const lamp = new T.MeshBasicMaterial();
  const face = (map) => new T.MeshStandardMaterial({ map, roughness: 0.5, metalness: 0.35 });

  const piece = (object, home, start, { turn = [0, 0, 0], absorbed = false } = {}) => {
    const i = pieces.length;
    pieces.push({
      object, start, absorbed, i,
      home: new T.Vector3(...home), turn: new T.Euler(...turn),
      away: new T.Vector3(rand(i, 1), rand(i, 2), rand(i, 3)),
      tumble: new T.Vector3(rand(i, 4), rand(i, 5), rand(i, 6)).multiplyScalar(3),
    });
    group.add(object);
    return object;
  };
  const mesh = (geometry, material, parent, x = 0, y = 0, z = 0) => {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z);
    parent?.add(m);
    return m;
  };

  const bus = new T.Group();
  mesh(new T.BoxGeometry(1.1, 1.3, 1.1), foil, bus);
  const trim = new T.BoxGeometry(1.18, 0.06, 1.18), sheet = new T.PlaneGeometry(1, 0.34);
  [-0.65, 0.65].forEach((y) => mesh(trim, steel, bus, 0, y));
  const fronts = [face(drives()), face(vents())];
  [0.42, 0.04, -0.4].forEach((y, i) => mesh(sheet, fronts[i % 2], bus, 0, y, 0.552));
  piece(bus, [0, 0, 0], 0);

  const store = new T.Group(), disc = new T.CylinderGeometry(0.44, 0.44, 0.22, 48), ring = new T.TorusGeometry(0.44, 0.018, 10, 64);
  [-0.27, 0, 0.27].forEach((y) => {
    mesh(disc, foil, store, 0, y);
    mesh(ring, steel, store, 0, y + 0.11).rotation.x = Math.PI / 2;
  });
  piece(store, [0, -1.1, 0], 0.12);

  const dish = new T.Group(), curve = Array.from({ length: 14 }, (_, i) => new T.Vector2((i / 13) * 0.72, (i / 13) ** 2 * 0.3));
  mesh(new T.LatheGeometry(curve, 56), steel, dish, 0, 0.2);
  mesh(new T.CylinderGeometry(0.05, 0.09, 0.3, 16), foil, dish, 0, 0.08);
  mesh(new T.CylinderGeometry(0.012, 0.012, 0.5, 8), steel, dish, 0, 0.45);
  mesh(new T.SphereGeometry(0.05, 16, 12), lamp, dish, 0, 0.72);
  piece(dish, [0, 0.72, 0], 0.2, { turn: [0.35, 0, 0] });

  const guard = new T.Group();
  mesh(new T.CylinderGeometry(0.3, 0.3, 0.1, 6), steel, guard).rotation.x = Math.PI / 2;
  mesh(new T.PlaneGeometry(0.32, 0.32), face(lock(hex)), guard, 0, 0, 0.056);
  piece(guard, [0.24, -0.2, 0.62], 0.28);

  const wing = new T.BoxGeometry(0.74, 1.02, 0.045), arm = new T.CylinderGeometry(0.03, 0.03, 0.3, 10);
  [1.12, 1.9, 2.68].forEach((x, n) => [-1, 1].forEach((side, k) => {
    const part = new T.Group();
    mesh(wing, panel, part);
    mesh(arm, steel, part, -side * 0.42).rotation.z = Math.PI / 2;
    piece(part, [side * x, 0.05, 0], 0.32 + n * 0.1 + k * 0.04, { turn: [-0.25, 0, 0] });
  }));

  const wires = [
    [[-0.55, -0.45, 0.4], [-0.95, -0.85, 0.5], [-1.12, -0.35, 0.1]],
    [[0.55, -0.45, 0.4], [0.95, -0.85, 0.5], [1.12, -0.35, 0.1]],
    [[-0.4, -0.55, 0.56], [-0.6, -0.95, 0.72], [-0.36, -1.1, 0.3]],
    [[0.4, 0.55, 0.56], [0.7, 0.95, 0.5], [0.08, 0.82, 0.08]],
  ];
  wires.forEach((points, i) => {
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    piece(mesh(new T.TubeGeometry(path, 32, 0.022, 8), cable), [0, 0, 0], 0.56 + i * 0.05);
  });

  const bolt = new T.CylinderGeometry(0.05, 0.05, 0.07, 6);
  [-0.46, 0.46].forEach((x) => [-0.56, 0.56].forEach((y) => {
    piece(mesh(bolt, steel), [x, y, 0.58], 0.5 + rand(pieces.length, 7) * 0.1, { turn: [Math.PI / 2, 0, 0] });
  }));

  ["{ }", "null", "404", "{ }", "404", "null"].forEach((text, i) => {
    const material = new T.SpriteMaterial({ map: word(text, family, i % 2 ? hex : "#ffffff"), transparent: true, depthWrite: false });
    const sprite = new T.Sprite(material);
    sprite.userData.size = [0.96, 0.4];
    piece(sprite, [0, 0, 0], 0.08 + i * 0.09, { absorbed: true });
  });

  const wave = new T.TorusGeometry(1, 0.006, 8, 120);
  const signals = [0, 1, 2].map(() => {
    const material = new T.MeshBasicMaterial({ color: pink, transparent: true, depthWrite: false });
    const m = mesh(wave, material, group, 0, 1.45, 0.25);
    m.rotation.x = Math.PI / 2 + 0.35;
    return m;
  });

  const anchors = [[0, 1.75, 0.2], [0, -1.72, 0], [1.25, -0.92, 0.3], [-1.25, -0.92, 0.3]].map((p) => new T.Vector3(...p));
  const at = new T.Vector3(), dim = new T.Color("#2b313c"), from = new T.Quaternion(), to = new T.Quaternion(), loose = new T.Euler();

  const update = (t, { camera, hw, hh, tall, enter, build, exit }) => {
    group.visible = enter > 0 && exit < 1;
    const shown = group.visible ? 1 - span(exit, 0, 0.5) : 0;
    caption.style.opacity = span(build, 0.1, 0.3) * shown;
    if (!group.visible) {
      labels.forEach((l) => { l.style.opacity = 0; });
      return;
    }

    const size = tall ? Math.min(hw * 0.4, hh * 0.21) : Math.min(hw * 0.15, hh * 0.26);
    const reach = tall ? [hw / size, (hh * 0.7) / size] : [(hw * 0.82) / size, (hh * 0.7) / size];
    const done = smooth(span(build, 0.82, 1));
    group.scale.setScalar(size);
    group.position.set(exit * hw * 1.7, hh * (tall ? 0.16 : 0.14) + exit * hh * 0.7 + Math.sin(t * 0.8) * 0.07, 0);
    group.rotation.set(0.18, -0.55 + build * 0.3 + Math.sin(t * 0.3) * 0.12, (tall ? 0.95 : 0.12) * smooth(span(build, 0.2, 0.9)));

    pieces.forEach(({ object, home, turn, away, tumble, start, absorbed, i }) => {
      const k = smooth(span(build, 0.06 + start, 0.24 + start)), free = 1 - k;
      object.position.set(
        home.x + (away.x * reach[0] + Math.sin(t * 0.4 + i) * 0.25 - home.x) * free,
        home.y + (away.y * reach[1] + Math.cos(t * 0.5 + i * 2) * 0.25 - home.y) * free,
        home.z + (away.z * 2.4 - (1 - enter) * 9) * free,
      );
      from.setFromEuler(loose.set(tumble.x + t * 0.25, tumble.y + t * 0.2, tumble.z));
      object.quaternion.slerpQuaternions(from, to.setFromEuler(turn), k);
      const grown = Math.max(0.001, enter * (absorbed ? clamp(free * 1.6) : 1));
      const [sx, sy] = object.userData.size ?? [1, 1];
      object.scale.set(sx * grown, sy * grown, grown);
    });

    const flicker = done > 0 && done < 1 ? (Math.sin(t * 38) > 0 ? 1 : 0.35) : 1;
    lamp.color.copy(dim).lerp(pink, done * flicker);
    cable.emissiveIntensity = span(build, 0.72, 0.9) * 0.9 * flicker;
    signals.forEach((m, i) => {
      const life = (t * 0.3 + i / 3) % 1;
      m.scale.setScalar(0.25 + life * 2.6);
      m.material.opacity = (1 - life) * 0.6 * done;
      m.visible = done > 0;
    });

    group.updateMatrixWorld();
    labels.forEach((label, i) => {
      at.copy(anchors[i]).applyMatrix4(group.matrixWorld).project(camera);
      const edge = label.offsetWidth / 2 + 12;
      const x = clamp((at.x * 0.5 + 0.5) * innerWidth, edge, innerWidth - edge), y = (0.5 - at.y * 0.5) * innerHeight;
      label.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      label.style.opacity = span(done, 0.15 + i * 0.18, 0.4 + i * 0.18) * shown;
    });
  };

  return { group, update };
}
