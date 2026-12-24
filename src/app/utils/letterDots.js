// The dots a child follows to write a letter: one list of points per stroke, in
// a 100 x 100 box.

// Written the way they are taught: stroke order and starting points matter.
const PATHS = {
  A: ['M50 12 L22 88', 'M50 12 L78 88', 'M33 60 L67 60'],
  B: ['M28 12 L28 88', 'M28 12 L50 12 C72 12 72 49 50 49 L28 49', 'M28 49 L54 49 C80 49 80 88 54 88 L28 88'],
  C: ['M74 26 C62 6 24 8 24 50 C24 92 62 94 74 74'],
  s: ['M66 42 C58 30 34 32 34 46 C34 62 68 56 68 74 C68 90 40 92 30 80'],
  a: ['M64 46 C54 30 30 40 30 63 C30 88 56 92 64 74', 'M66 38 L66 88'],
  t: ['M48 16 L48 74 C48 88 58 90 68 84', 'M32 38 L68 38'],
  1: ['M36 27 L52 12 L52 88'],
  2: ['M28 30 C30 6 74 6 72 32 C71 48 48 64 28 88 L74 88'],
  3: ['M30 20 C48 4 74 14 70 32 C67 45 54 49 44 49 C60 49 76 56 74 70 C72 92 42 94 27 80'],
  4: ['M60 12 L24 64 L80 64', 'M62 38 L62 88'],
  5: ['M36 12 L34 46 C48 36 76 40 75 64 C74 90 42 94 27 80', 'M36 12 L70 12'],
  6: ['M66 14 C44 20 28 44 28 66 C28 94 74 94 73 68 C72 44 38 44 29 62'],
};
const GAP = 6;

function along(d) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  const length = path.getTotalLength();
  const steps = Math.max(2, Math.round(length / GAP));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const { x, y } = path.getPointAtLength((length * i) / steps);
    return [x, y];
  });
}

// Thins a filled shape to its centre line (Zhang-Suen).
function thin(on, size) {
  const around = [-size, -size + 1, 1, size + 1, size, size - 1, -1, -size - 1];
  let changed = true;
  while (changed) {
    changed = false;
    for (const pass of [0, 1]) {
      const gone = [];
      for (let i = size; i < on.length - size; i++) {
        if (!on[i]) continue;
        const p = around.map(step => on[i + step]);
        const filled = p.reduce((a, b) => a + b, 0);
        const turns = p.reduce((n, v, k) => n + (!v && p[(k + 1) % 8] ? 1 : 0), 0);
        if (filled < 2 || filled > 6 || turns !== 1) continue;
        const [n, , e, , s, , w] = p;
        if (pass === 0 ? n * e * s || e * s * w : n * e * w || n * s * w) continue;
        gone.push(i);
      }
      gone.forEach(i => { on[i] = 0; });
      changed = changed || gone.length > 0;
    }
  }
}

// For letters without written strokes (Tamil): the centre line of the letter as
// the device's font draws it.
async function fromFont(letter) {
  await document.fonts?.ready;
  const size = 200;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const font = (px) => `400 ${px}px "Noto Sans Tamil", "Latha", "Tamil Sangam MN", sans-serif`;
  ctx.font = font(100);
  const box = ctx.measureText(letter);
  const wide = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
  const tall = box.actualBoundingBoxAscent + box.actualBoundingBoxDescent;
  const scale = 160 / Math.max(wide, tall);
  ctx.font = font(100 * scale);
  ctx.fillText(
    letter,
    (size - wide * scale) / 2 + box.actualBoundingBoxLeft * scale,
    (size - tall * scale) / 2 + box.actualBoundingBoxAscent * scale,
  );
  const alpha = ctx.getImageData(0, 0, size, size).data;
  const on = Uint8Array.from({ length: size * size }, (_, i) => (alpha[i * 4 + 3] > 110 ? 1 : 0));
  thin(on, size);

  const dots = [];
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      const point = [x / 2, y / 2];
      if (on[y * size + x] && dots.every(d => Math.hypot(d[0] - point[0], d[1] - point[1]) >= GAP * 0.8)) dots.push(point);
    }
  }
  return dots.length ? [dots] : [];
}

// `written` says whether the strokes are in writing order. Dots taken from a
// font aren't, so nothing should show a child where to start or which way to go.
export async function dotsFor(letter) {
  return PATHS[letter]
    ? { written: true, strokes: PATHS[letter].map(along) }
    : { written: false, strokes: await fromFont(letter) };
}
