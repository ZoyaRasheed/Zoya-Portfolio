import * as T from "three";

const TURN = Math.PI * 2;

export const paint = (width, height, draw) => {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  draw(c.getContext("2d"));
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
};

export const drives = () => paint(1024, 160, (g) => {
  g.fillStyle = "#0b0e13";
  g.fillRect(0, 0, 1024, 160);
  for (let i = 0; i < 8; i++) {
    const x = 150 + i * 106;
    g.fillStyle = "#1d232d";
    g.fillRect(x, 18, 96, 124);
    g.fillStyle = "#3b4454";
    g.fillRect(x + 8, 28, 80, 5);
    g.fillStyle = "#080a0e";
    for (let r = 0; r < 6; r++) g.fillRect(x + 12, 48 + r * 14, 72, 7);
  }
});

export const vents = () => paint(1024, 160, (g) => {
  g.fillStyle = "#151a22";
  g.fillRect(0, 0, 1024, 160);
  g.fillStyle = "#05070a";
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 46; c++) {
      g.beginPath();
      g.arc(170 + c * 17 + (r % 2) * 8, 32 + r * 19, 5.6, 0, TURN);
      g.fill();
    }
  }
});
