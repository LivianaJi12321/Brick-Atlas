// A place becomes a tower: one floor per photo, with the place's landmark on the roof.
import { BrickBuilder } from './bricks.js';

const W = 5, FLOOR_H = 1.7, MAX_FLOORS = 10;   // more photos than MAX_FLOORS → each floor stands for several
const FALLBACK = ['#e8dfc8', '#a9aeae', '#f5f3ec'];
const white = '#f5f3ec', dark = '#3f5f5a', glass = '#7fb0c4',
  wood = '#a7784a', red = '#d9503f', green = '#5f9a55';

function shell(b, y, wall, ledge) {
  b.box(0, y, 0, W, FLOOR_H, W, wall);
  b.box(0, y + FLOOR_H - 0.2, 0, W + 0.4, 0.2, W + 0.4, ledge);
}

const FLOORS = {
  house(b, y, [a, c, d]) {
    shell(b, y, a, c);
    for (const x of [-1.5, 1.5]) {
      b.box(x, y + 0.45, W / 2 + 0.04, 1, 0.85, 0.1, glass);
      b.box(x - 0.65, y + 0.45, W / 2 + 0.06, 0.2, 0.85, 0.1, d);
      b.box(x + 0.65, y + 0.45, W / 2 + 0.06, 0.2, 0.85, 0.1, d);
    }
  },
  tree(b, y, [a, c]) {
    shell(b, y, a, c);
    for (const x of [-1.5, 1.5]) {
      b.box(x, y, W / 2 + 0.4, 1.1, 0.5, 0.7, wood);
      b.box(x, y + 0.5, W / 2 + 0.4, 0.8, 0.5, 0.8, green);
      b.box(x, y + 1, W / 2 + 0.4, 0.4, 0.5, 0.4, green);
    }
  },
  lighthouse(b, y, [a], i) {
    b.cylinder(0, y, 0, 2.2, 2.3, FLOOR_H, i % 2 ? white : red, 16);
    b.box(0, y + 0.6, 2.25, 0.5, 0.6, 0.12, dark);
  },
  cafe(b, y, [a, c]) {
    shell(b, y, a, c);
    for (const x of [-1.5, 1.5]) b.box(x, y + 0.1, W / 2 + 0.05, 1.2, 0.8, 0.1, glass);
    for (let k = -2; k <= 2; k++) b.box(k, y + 1, W / 2 + 0.45, 1, 0.25, 0.9, k % 2 ? white : red);
  },
  tower(b, y) {
    shell(b, y, glass, '#5d8fa8');
    for (const x of [-2, -1, 0, 1, 2]) {
      b.box(x, y, W / 2 + 0.03, 0.12, FLOOR_H, 0.08, dark);
      b.box(W / 2 + 0.03, y, x, 0.08, FLOOR_H, 0.12, dark);
    }
  },
  mountain(b, y, p, i) {
    b.box(0, y, 0, W, FLOOR_H, W, i % 2 ? '#a8aca6' : '#bcc0b9');
    b.box(0, y + FLOOR_H - 0.35, 0, W + 0.2, 0.35, W + 0.2, '#f7f8f5');
  },
  beach(b, y, [a]) {
    shell(b, y, '#f0dc98', '#e2c876');
    b.box(1.5, y, W / 2 + 0.5, 0.15, 1.5, 0.15, white);
    b.cylinder(1.5, y + 1.4, W / 2 + 0.5, 0.9, 0.9, 0.2, a, 10);
  },
  night(b, y) {
    shell(b, y, '#2f4a52', '#3f5f5a');
    for (const x of [-1.6, -0.5, 0.5, 1.6]) b.box(x, y + 0.55, W / 2 + 0.04, 0.6, 0.6, 0.1, '#ffd86b');
  },
};

export function buildTowerMesh(floors) {
  if (!floors.length) return null;
  const step = Math.ceil(floors.length / MAX_FLOORS);
  const shown = floors.filter((_, i) => i % step === 0);
  const b = new BrickBuilder();
  b.studded(0, 0, 0, W + 1, 0.6, W + 1, '#e8dfc8');
  let y = 0.6;
  shown.forEach((f, i) => {
    (FLOORS[f.kind] || FLOORS.house)(b, y, f.palette || FALLBACK, i);
    y += FLOOR_H;
  });
  b.studded(0, y, 0, W + 0.6, 0.5, W + 0.6, shown.at(-1).palette?.[1] || '#c9694a');
  return { mesh: b.mesh(), height: y + 0.5 + 0.18 };
}
