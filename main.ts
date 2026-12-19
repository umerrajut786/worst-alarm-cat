// World's Worst Alarm Clock: Wake the Cat. One caption-free 1024x1024 PNG
// written to /output/entry.png, drawn pixel by pixel with only the Node
// standard library: a frantic alarm clock clashing cymbals beside a huge,
// serenely asleep orange cat that has not moved a whisker.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { deflateSync } from 'node:zlib';

const W = 1024;
const H = 1024;
type RGB = [number, number, number];
const px = new Uint8Array(W * H * 3);

function set(x: number, y: number, [r, g, b]: RGB): void {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  px[i] = r; px[i + 1] = g; px[i + 2] = b;
}
function ellipse(cx: number, cy: number, rx: number, ry: number, c: RGB): void {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) set(x, y, c);
    }
}
function ring(cx: number, cy: number, rx: number, ry: number, w: number, c: RGB): void {
  for (let y = Math.floor(cy - ry - w); y <= cy + ry + w; y++)
    for (let x = Math.floor(cx - rx - w); x <= cx + rx + w; x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (Math.abs(d - 1) * Math.min(rx, ry) <= w / 2) set(x, y, c);
    }
}
function line(x0: number, y0: number, x1: number, y1: number, w: number, c: RGB): void {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= steps; i++)
    ellipse(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, w / 2, w / 2, c);
}
function rect(x0: number, y0: number, x1: number, y1: number, c: RGB): void {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) set(x, y, c);
}
function tri(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, c: RGB): void {
  const minX = Math.floor(Math.min(ax, bx, cx)), maxX = Math.ceil(Math.max(ax, bx, cx));
  const minY = Math.floor(Math.min(ay, by, cy)), maxY = Math.ceil(Math.max(ay, by, cy));
  const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  for (let y = minY; y <= maxY; y++)
    for (let x = minX; x <= maxX; x++) {
      const w0 = ((bx - x) * (cy - y) - (by - y) * (cx - x)) / area;
      const w1 = ((cx - x) * (ay - y) - (cy - y) * (ax - x)) / area;
      const w2 = 1 - w0 - w1;
      if (w0 >= 0 && w1 >= 0 && w2 >= 0) set(x, y, c);
    }
}

const wall: RGB = [38, 48, 92];
const floor: RGB = [24, 30, 62];
const rug: RGB = [94, 58, 120];
const rugEdge: RGB = [140, 96, 168];
const orange: RGB = [242, 140, 40];
const orangeDark: RGB = [205, 102, 24];
const cream: RGB = [255, 226, 178];
const pink: RGB = [244, 150, 160];
const red: RGB = [220, 48, 56];
const redDark: RGB = [160, 28, 40];
const gold: RGB = [250, 196, 64];
const white: RGB = [250, 248, 240];
const ink: RGB = [30, 26, 40];
const sweat: RGB = [120, 205, 255];

// Night room: wall, floor, a round rug, moon and stars in the window.
rect(0, 0, W, 760, wall);
rect(0, 760, W, H, floor);
ellipse(560, 860, 470, 130, rugEdge);
ellipse(560, 856, 440, 116, rug);
rect(66, 70, 330, 350, [18, 24, 58]);
rect(66, 70, 330, 88, white); rect(66, 332, 330, 350, white);
rect(66, 70, 84, 350, white); rect(312, 70, 330, 350, white);
rect(190, 70, 206, 350, white);
ellipse(262, 140, 42, 42, [252, 238, 170]);
ellipse(284, 126, 38, 38, [18, 24, 58]);
for (const [sx, sy] of [[120, 130], [150, 250], [110, 300], [250, 270], [290, 310]] as const) {
  line(sx - 12, sy, sx + 12, sy, 5, white);
  line(sx, sy - 12, sx, sy + 12, 5, white);
}

ellipse(790, 872, 190, 34, [70, 42, 96]);          // clock's shadow: it is airborne

// The cat: a huge orange loaf curled on the rug, fast asleep.
ellipse(640, 800, 330, 150, orangeDark);          // body shadow side
ellipse(630, 782, 330, 148, orange);              // body
ellipse(700, 812, 210, 96, cream);                // belly patch
for (let i = 0; i < 4; i++)                        // back stripes, short and slanted
  line(600 + i * 95, 652 + i * 8, 578 + i * 95, 716 + i * 8, 17, orangeDark);
line(930, 850, 985, 760, 44, orange);              // tail curling up
line(985, 760, 955, 680, 40, orange);
ellipse(952, 672, 30, 34, cream);                  // tail tip
ellipse(430, 700, 150, 132, orange);               // head resting on paws
tri(330, 620, 300, 500, 420, 560, orange);          // left ear
tri(345, 600, 330, 532, 398, 566, pink);
tri(500, 575, 565, 478, 575, 610, orange);          // right ear
tri(512, 574, 552, 514, 556, 596, pink);
ellipse(430, 748, 92, 62, cream);                  // muzzle
ellipse(430, 716, 20, 13, pink);                   // nose
for (const eyeX of [372, 492])                     // closed eyes: contented downward arcs
  for (let i = 0; i < 12; i++) {
    const a0 = (i / 12) * Math.PI, a1 = ((i + 1) / 12) * Math.PI;
    line(eyeX - Math.cos(a0) * 32, 682 + Math.sin(a0) * 18,
         eyeX - Math.cos(a1) * 32, 682 + Math.sin(a1) * 18, 9, ink);
  }
for (const s of [-1, 1])                           // whiskers, utterly still
  for (let i = 0; i < 3; i++)
    line(430 + s * 55, 724 + i * 14, 430 + s * 175, 706 + i * 26, 5, white);
ellipse(350, 842, 92, 40, orange);                 // front paws tucked out
ellipse(520, 848, 92, 40, orange);
for (const px0 of [318, 352, 488, 522]) line(px0, 822, px0, 856, 6, orangeDark);
// Dream bubble: a tiny fish, the only thing on this cat's mind.
ellipse(300, 430, 26, 26, white);
ellipse(262, 382, 44, 44, white);
ellipse(300, 300, 120, 82, white);
ellipse(272, 300, 52, 30, [90, 170, 235]);
tri(318, 300, 366, 268, 366, 332, [90, 170, 235]);
ellipse(248, 292, 7, 7, ink);

// The alarm clock: red, round, mid-leap, clashing gold cymbals, panicking.
const cx = 735, cy = 430;
line(cx - 70, cy + 130, cx - 130, cy + 235, 26, redDark);   // legs kicking
line(cx + 70, cy + 130, cx + 150, cy + 220, 26, redDark);
ellipse(cx - 140, cy + 245, 42, 20, ink);                   // shoes
ellipse(cx + 162, cy + 230, 42, 20, ink);
line(cx - 140, cy - 10, cx - 218, cy - 112, 24, redDark);   // arms up
line(cx + 140, cy - 10, cx + 222, cy - 122, 24, redDark);
ellipse(cx - 232, cy - 130, 66, 66, gold);                  // cymbals
ellipse(cx + 236, cy - 142, 66, 66, gold);
ellipse(cx - 232, cy - 130, 24, 24, [214, 154, 30]);
ellipse(cx + 236, cy - 142, 24, 24, [214, 154, 30]);
for (let i = 0; i < 8; i++) {                               // clash sparks
  const a = (i / 8) * Math.PI * 2;
  line(cx - 232 + Math.cos(a) * 78, cy - 130 + Math.sin(a) * 78,
       cx - 232 + Math.cos(a) * 104, cy - 130 + Math.sin(a) * 104, 7, gold);
  line(cx + 236 + Math.cos(a) * 78, cy - 142 + Math.sin(a) * 78,
       cx + 236 + Math.cos(a) * 104, cy - 142 + Math.sin(a) * 104, 7, gold);
}
ellipse(cx - 108, cy - 168, 62, 44, gold);                  // bells
ellipse(cx + 108, cy - 168, 62, 44, gold);
line(cx - 60, cy - 150, cx, cy - 196, 16, redDark);         // bell arms + hammer
line(cx + 60, cy - 150, cx, cy - 196, 16, redDark);
ellipse(cx, cy - 202, 20, 20, ink);
ellipse(cx, cy, 168, 168, red);                             // body
ellipse(cx, cy, 140, 140, white);                           // face
for (let i = 0; i < 12; i++) {                              // hour ticks (no numerals)
  const a = (i / 12) * Math.PI * 2;
  line(cx + Math.cos(a) * 112, cy + Math.sin(a) * 112,
       cx + Math.cos(a) * 128, cy + Math.sin(a) * 128, i % 3 === 0 ? 11 : 6, ink);
}
line(cx, cy, cx - 62, cy - 78, 15, ink);                    // hands near seven
line(cx, cy, cx + 92, cy - 40, 11, ink);
ellipse(cx, cy, 15, 15, red);
ellipse(cx - 58, cy + 52, 17, 22, ink);                     // wide panicked eyes
ellipse(cx + 58, cy + 52, 17, 22, ink);
ellipse(cx - 52, cy + 44, 6, 8, white);
ellipse(cx + 64, cy + 44, 6, 8, white);
ellipse(cx, cy + 102, 26, 32, ink);                         // open shouting mouth
ellipse(cx, cy + 116, 16, 15, pink);
for (const [dx, dy] of [[-196, -60], [200, -40], [-180, 60], [188, 84]] as const)
  ellipse(cx + dx, cy + dy, 13, 20, sweat);                 // sweat drops flying
for (let i = 0; i < 2; i++) {                               // ringing arcs, kept light
  ring(cx, cy, 192 + i * 30, 192 + i * 30, 7, gold);
}

// Minimal PNG encoder: IHDR + deflated IDAT (filter 0 per row) + IEND.
const crcTable = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c;
}
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 2; // colour type: truecolour RGB
const raw = Buffer.alloc(H * (1 + W * 3));
for (let y = 0; y < H; y++) {
  raw[y * (1 + W * 3)] = 0;
  raw.set(px.subarray(y * W * 3, (y + 1) * W * 3), y * (1 + W * 3) + 1);
}
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);
if (png.length > 1048576) throw new Error(`PNG is ${png.length} bytes, over 1 MiB.`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.png'), png);
console.log(`Wrote entry.png (${W}x${H}, ${png.length} bytes): the clock tries, the cat sleeps.`);
