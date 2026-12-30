const noise = (i, k) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};

export const DOTS = Array.from({ length: 16 }, (_, i) => ({
  cx: (50 + noise(i, 1) * 30).toFixed(2),
  cy: (50 + noise(i, 2) * 30).toFixed(2),
  r: (2.6 + Math.abs(noise(i, 3)) * 2.6).toFixed(2),
  style: {
    "--a": `${(noise(i, 4) * 11).toFixed(2)}px`,
    "--b": `${(noise(i, 5) * 11).toFixed(2)}px`,
    animationDelay: `${noise(i, 6).toFixed(2)}s`,
  },
}));
