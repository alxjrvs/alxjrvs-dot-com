// Draws the plat, the Blueprint ground of the project index (the JRVS.works
// section): the splash's dice grid read as a site plan seen from above, as on
// jrvs.works. Each die is a block in outline, its pips are lots; blocks group
// 3x3 into neighbourhoods with 8px streets and 32px avenues. It is a mask
// tile: site.css repeats it and fills it with the --pattern token, so its
// colour comes from the palette. Seeded, so every run draws the same plat.
//   node scripts/plat.mjs > public/assets/plat.svg

const COLS = 6; // neighbourhoods across one tile
const ROWS = 4; // and down
const BLOCK = 16;
const STREET = 8;
const AVENUE = 32;
const PITCH = 3 * BLOCK + 2 * STREET + AVENUE; // 96

const FACES = {
  1: [[1, 1]],
  2: [
    [0, 0],
    [2, 2],
  ],
  3: [
    [0, 0],
    [1, 1],
    [2, 2],
  ],
  4: [
    [0, 0],
    [2, 0],
    [0, 2],
    [2, 2],
  ],
  5: [
    [0, 0],
    [2, 0],
    [1, 1],
    [0, 2],
    [2, 2],
  ],
  6: [
    [0, 0],
    [2, 0],
    [0, 1],
    [2, 1],
    [0, 2],
    [2, 2],
  ],
};

let seed = 20261212;
const random = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const W = COLS * PITCH;
const H = ROWS * PITCH;
const blocks = [];
const pips = [];
for (let hy = 0; hy < ROWS; hy++) {
  for (let hx = 0; hx < COLS; hx++) {
    for (let by = 0; by < 3; by++) {
      for (let bx = 0; bx < 3; bx++) {
        const x = AVENUE / 2 + hx * PITCH + bx * (BLOCK + STREET);
        const y = AVENUE / 2 + hy * PITCH + by * (BLOCK + STREET);
        blocks.push(
          `<rect x="${x + 0.5}" y="${y + 0.5}" width="${BLOCK - 1}" height="${BLOCK - 1}" rx="3"/>`,
        );
        for (const [px, py] of FACES[1 + Math.floor(random() * 6)]) {
          pips.push(`<circle cx="${x + 4 + px * 4}" cy="${y + 4 + py * 4}" r="1.25"/>`);
        }
      }
    }
  }
}
process.stdout.write(
  `${[
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`,
    `<g fill="none" stroke="#000" stroke-width="1">${blocks.join("")}</g>`,
    `<g fill="#000">${pips.join("")}</g>`,
    "</svg>",
  ].join("\n")}\n`,
);
