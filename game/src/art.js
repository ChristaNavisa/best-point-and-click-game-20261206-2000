// The Last Light of Tanjung Karang — painted art.
// One file, one job: everything the eye sees, drawn fresh on a 2D canvas with
// gradients and shapes — the dusk sky, the sea, the lamp room, Nenek, Mira, and
// the five inventory icons. Every random-looking speck comes from a fixed seed,
// so the same scene paints the same pixels every time.
import { PALETTE, VIEW } from './config.js';

// A tiny seeded generator: stars and waves sit in the same place on every run.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 430);
  g.addColorStop(0, PALETTE.duskTop);
  g.addColorStop(0.55, PALETTE.duskMid);
  g.addColorStop(0.85, PALETTE.horizon);
  g.addColorStop(1, PALETTE.horizonSoft);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, 430);
  const rand = mulberry32(20261206);
  ctx.fillStyle = '#f4ead2';
  for (let i = 0; i < 46; i += 1) {
    const x = rand() * VIEW.width;
    const y = rand() * 190;
    const r = 0.6 + rand() * 1.4;
    ctx.globalAlpha = 0.35 + rand() * 0.55;
    ellipse(ctx, x, y, r, r);
  }
  ctx.globalAlpha = 1;
  // The low sun, half down behind the sea.
  const sun = ctx.createRadialGradient(315, 395, 8, 315, 395, 120);
  sun.addColorStop(0, '#fff3c4');
  sun.addColorStop(0.45, '#f2b25c');
  sun.addColorStop(1, 'rgba(242,178,92,0)');
  ctx.fillStyle = sun;
  ellipse(ctx, 315, 395, 120, 120);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(315, 395, 34, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSea(ctx) {
  const g = ctx.createLinearGradient(0, 380, 0, 520);
  g.addColorStop(0, PALETTE.seaLight);
  g.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 380, VIEW.width, 140);
  // Sun road on the water.
  const road = ctx.createLinearGradient(0, 380, 0, 520);
  road.addColorStop(0, 'rgba(242,178,92,0.55)');
  road.addColorStop(1, 'rgba(242,178,92,0)');
  ctx.fillStyle = road;
  ctx.beginPath();
  ctx.moveTo(255, 385);
  ctx.lineTo(375, 385);
  ctx.lineTo(430, 520);
  ctx.lineTo(200, 520);
  ctx.closePath();
  ctx.fill();
  const rand = mulberry32(77);
  ctx.strokeStyle = 'rgba(244,234,210,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i += 1) {
    const x = rand() * VIEW.width;
    const y = 395 + rand() * 110;
    const w = 18 + rand() * 42;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 4, x + w, y);
    ctx.stroke();
  }
  // Fishing boats coming home, lamps lit — kept inside the window's sea band.
  drawBoat(ctx, 170, 392, 0.75);
  drawBoat(ctx, 470, 396, 0.9);
  drawBoat(ctx, 760, 390, 0.7);
  drawBoat(ctx, 1050, 394, 0.85);
}

function drawBoat(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#101826';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(24, 12);
  ctx.lineTo(-24, 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#101826';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -30);
  ctx.stroke();
  ctx.fillStyle = '#101826';
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(0, -6);
  ctx.lineTo(22, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ellipse(ctx, -8, -2, 3, 3);
  ctx.restore();
}

export function drawRoom(ctx, state) {
  // Back wall.
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.sceneHeight);
  g.addColorStop(0, PALETTE.wall);
  g.addColorStop(1, PALETTE.wallDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, VIEW.sceneHeight);
  // The big arched window: the sea and the dusk, framed in wood.
  ctx.save();
  ctx.beginPath();
  ctx.rect(90, 60, 450, 350);
  ctx.clip();
  drawSky(ctx);
  drawSea(ctx);
  ctx.restore();
  ctx.strokeStyle = PALETTE.wood;
  ctx.lineWidth = 14;
  ctx.strokeRect(90, 60, 450, 350);
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(315, 60);
  ctx.lineTo(315, 410);
  ctx.moveTo(90, 235);
  ctx.lineTo(540, 235);
  ctx.stroke();
  ctx.fillStyle = 'rgba(20,16,10,0.25)';
  ctx.fillRect(90, 60, 450, 350);
  // A round porthole window high on the right wall.
  ctx.fillStyle = PALETTE.duskTop;
  ellipse(ctx, 1180, 120, 52, 52);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(1180, 120, 52, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ellipse(ctx, 1180, 120, 5, 5);
  // Wooden floor planks.
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, 520, VIEW.width, 80);
  ctx.fillStyle = PALETTE.floorDark;
  for (let x = 0; x < VIEW.width; x += 86) ctx.fillRect(x, 520, 3, 80);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(0, 520, VIEW.width, 6);
  ctx.fillStyle = 'rgba(255,215,106,0.06)';
  ctx.fillRect(0, 560, VIEW.width, 40);
  // Framed chart of the cape on the wall.
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(566, 96, 84, 108);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 5;
  ctx.strokeRect(566, 96, 84, 108);
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(578, 190);
  ctx.quadraticCurveTo(600, 150, 636, 130);
  ctx.quadraticCurveTo(640, 165, 622, 192);
  ctx.stroke();
  ctx.fillStyle = '#8a2f2f';
  ellipse(ctx, 622, 138, 4, 4);
}

export function drawWorkbench(ctx, state) {
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(58, 500, 272, 16);
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(70, 516, 12, 44);
  ctx.fillRect(306, 516, 12, 44);
  // Shelf above with jars.
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(58, 438, 272, 10);
  ctx.fillStyle = '#7d8a6a';
  roundRect(ctx, 84, 402, 26, 36, 6);
  ctx.fill();
  ctx.fillStyle = '#a8763e';
  roundRect(ctx, 124, 406, 24, 32, 6);
  ctx.fill();
  ctx.fillStyle = '#6a7d8a';
  roundRect(ctx, 162, 400, 26, 38, 6);
  ctx.fill();
  if (!state.flags.oilPoured) {
    // The oil can, waiting on the bench.
    ctx.fillStyle = '#3f5a6a';
    roundRect(ctx, 226, 462, 54, 38, 8);
    ctx.fill();
    ctx.fillStyle = '#2c4150';
    ctx.beginPath();
    ctx.moveTo(280, 470);
    ctx.lineTo(304, 452);
    ctx.lineTo(308, 460);
    ctx.lineTo(282, 480);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    ellipse(ctx, 252, 460, 10, 5);
  }
  if (state.step < 3) {
    // The clean cloth, folded on the bench rail.
    ctx.fillStyle = '#e8e2d2';
    roundRect(ctx, 96, 470, 64, 30, 6);
    ctx.fill();
    ctx.strokeStyle = '#b8ac8e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, 485);
    ctx.lineTo(160, 485);
    ctx.stroke();
  }
  // A small brass compass, set dressing.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(296, 492, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(296, 492);
  ctx.lineTo(304, 484);
  ctx.stroke();
}

export function drawDrawer(ctx, state) {
  ctx.fillStyle = '#4a3220';
  roundRect(ctx, 348, 418, 126, 142, 8);
  ctx.fill();
  ctx.strokeStyle = '#2c1d12';
  ctx.lineWidth = 3;
  ctx.strokeRect(360, 432, 102, 52);
  ctx.strokeRect(360, 494, 102, 52);
  ctx.fillStyle = PALETTE.brass;
  ellipse(ctx, 411, 458, 7, 7);
  ellipse(ctx, 411, 520, 7, 7);
  if (state.flags.drawerOpen) {
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(360, 432, 102, 40);
    ctx.fillStyle = '#241a12';
    ctx.fillRect(364, 436, 94, 32);
    ctx.fillStyle = PALETTE.brass;
    ctx.font = '11px Georgia, serif';
    ctx.fillText('open', 396, 458);
  } else {
    ctx.fillStyle = '#c9b48f';
    ctx.font = '11px Georgia, serif';
    ctx.fillText('locked', 392, 458);
  }
}

export function drawLogbookTable(ctx, state) {
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(500, 508, 122, 12);
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(512, 520, 10, 40);
  ctx.fillRect(600, 520, 10, 40);
  // The logbook, open.
  ctx.fillStyle = '#e8d9b0';
  ctx.beginPath();
  ctx.moveTo(516, 508);
  ctx.lineTo(556, 496);
  ctx.lineTo(596, 508);
  ctx.lineTo(556, 514);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(522 + i * 2, 505 - i);
    ctx.lineTo(550, 500 - i);
    ctx.stroke();
  }
  // A quill in its pot.
  ctx.fillStyle = '#3f5a6a';
  roundRect(ctx, 592, 486, 16, 22, 4);
  ctx.fill();
  ctx.strokeStyle = '#f4ead2';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(600, 486);
  ctx.quadraticCurveTo(612, 470, 620, 458);
  ctx.stroke();
}

export function drawNenek(ctx, state) {
  // Rocking chair.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(648, 470, 116, 14);
  ctx.fillRect(648, 470, 12, 90);
  ctx.fillRect(752, 470, 12, 90);
  ctx.beginPath();
  ctx.moveTo(648, 560);
  ctx.quadraticCurveTo(706, 586, 764, 560);
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#4a3220';
  ctx.stroke();
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(648, 380, 12, 96);
  // Nenek: grey bun, deep-red shawl, hands folded, remembering everything.
  ctx.fillStyle = '#8a2f2f';
  ctx.beginPath();
  ctx.moveTo(664, 596);
  ctx.lineTo(676, 470);
  ctx.quadraticCurveTo(706, 452, 736, 470);
  ctx.lineTo(748, 596);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8c39a';
  ellipse(ctx, 706, 442, 17, 20);
  ctx.fillStyle = '#cfd0d3';
  ctx.beginPath();
  ctx.arc(706, 426, 18, Math.PI, 0);
  ctx.fill();
  ellipse(ctx, 706, 408, 8, 8);
  ctx.fillStyle = '#241a12';
  ellipse(ctx, 700, 442, 2, 2);
  ellipse(ctx, 712, 442, 2, 2);
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(700, 456);
  ctx.quadraticCurveTo(706, 459, 712, 456);
  ctx.stroke();
  // Her shawl fringe and folded hands.
  ctx.fillStyle = '#6e2323';
  ctx.fillRect(676, 520, 60, 10);
  ctx.fillStyle = '#e8c39a';
  ellipse(ctx, 700, 528, 12, 7);
  ellipse(ctx, 714, 528, 12, 7);
}

export function drawLamp(ctx, state) {
  const lit = state.flags.lampLit;
  // Brass pedestal.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(852, 596);
  ctx.lineTo(876, 470);
  ctx.lineTo(956, 470);
  ctx.lineTo(980, 596);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(846, 462, 140, 14);
  ctx.fillRect(840, 588, 152, 10);
  // The housing: ribs of brass around the glass.
  ctx.fillStyle = '#2c211b';
  roundRect(ctx, 824, 180, 184, 286, 18);
  ctx.fill();
  // The great lens: a circle of glass.
  const lens = ctx.createRadialGradient(916, 300, 10, 916, 300, 78);
  if (lit) {
    lens.addColorStop(0, '#fffbe0');
    lens.addColorStop(0.6, '#ffe9a8');
    lens.addColorStop(1, '#e8a83a');
  } else {
    lens.addColorStop(0, '#5a6a7a');
    lens.addColorStop(0.7, '#3a4a5a');
    lens.addColorStop(1, '#22303e');
  }
  ctx.fillStyle = lens;
  ctx.beginPath();
  ctx.arc(916, 300, 72, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(916, 300, 72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(201,151,63,0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(916, 228);
  ctx.lineTo(916, 372);
  ctx.moveTo(844, 300);
  ctx.lineTo(988, 300);
  ctx.stroke();
  if (!lit) {
    // A dull reflection on dark glass.
    ctx.fillStyle = 'rgba(244,234,210,0.18)';
    ctx.beginPath();
    ctx.ellipse(892, 272, 22, 10, -0.6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // The flame inside, and light spilling out.
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(916, 306, 12, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8863a';
    ctx.beginPath();
    ctx.ellipse(916, 312, 6, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    const glow = ctx.createRadialGradient(916, 300, 20, 916, 300, 260);
    glow.addColorStop(0, 'rgba(255,215,106,0.5)');
    glow.addColorStop(1, 'rgba(255,215,106,0)');
    ctx.fillStyle = glow;
    ellipse(ctx, 916, 300, 260, 260);
  }
  // The reservoir gauge on the pedestal.
  ctx.fillStyle = '#241a12';
  roundRect(ctx, 890, 500, 52, 60, 6);
  ctx.fill();
  ctx.fillStyle = state.flags.oilPoured ? '#e8a83a' : '#3a2c1e';
  ctx.fillRect(896, 512 + (state.flags.oilPoured ? 8 : 34), 40, state.flags.oilPoured ? 42 : 16);
  ctx.fillStyle = '#c9b48f';
  ctx.font = '10px Georgia, serif';
  ctx.fillText('OIL', 906, 576);
  // The wick, fitted or not.
  if (state.flags.wickFitted || lit) {
    ctx.strokeStyle = '#e8e2d2';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(916, 372);
    ctx.lineTo(916, 388);
    ctx.stroke();
  }
}

export function drawCrank(ctx, state) {
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(809, 505, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(809, 505);
  ctx.lineTo(809 + 22, 505 - 14);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassDark;
  ellipse(ctx, 809, 505, 7, 7);
  ctx.fillStyle = '#c9b48f';
  ctx.font = '10px Georgia, serif';
  ctx.fillText('CRANK', 786, 556);
  if (state.flags.crankWound) {
    ctx.fillStyle = '#8a6a24';
    ctx.font = '10px Georgia, serif';
    ctx.fillText('wound', 790, 572);
  }
}

export function drawRope(ctx, state) {
  ctx.strokeStyle = '#b8a06a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(1076, 56);
  ctx.lineTo(1076, 400);
  ctx.stroke();
  ctx.fillStyle = '#8a6a24';
  ellipse(ctx, 1076, 408, 12, 16);
  ctx.fillStyle = '#c9b48f';
  ctx.font = '10px Georgia, serif';
  ctx.fillText('SHUTTERS', 1036, 446);
  // The shutter panels, closed until the rope is pulled.
  ctx.fillStyle = state.flags.shuttersOpen ? 'rgba(90,70,50,0.25)' : '#4a3220';
  ctx.fillRect(1024, 56, 20, 200);
  ctx.fillRect(1108, 56, 20, 200);
  if (state.flags.shuttersOpen) {
    ctx.strokeStyle = '#8a6a24';
    ctx.lineWidth = 3;
    ctx.strokeRect(1024, 56, 20, 200);
    ctx.strokeRect(1108, 56, 20, 200);
  }
}

export function drawMira(ctx, state) {
  const m = state.mira;
  const bob = m.walking ? Math.abs(Math.sin(m.bob)) * 3 : 0;
  const x = m.x;
  const feet = VIEW.floorY;
  const top = feet - 118 + bob;
  ctx.save();
  ctx.translate(x, 0);
  if (m.facing < 0) ctx.scale(-1, 1);
  // Boots and legs.
  ctx.fillStyle = '#2c211b';
  ctx.fillRect(-14, feet - 16, 12, 16);
  ctx.fillRect(2, feet - 16, 12, 16);
  // Teal dress with an apron.
  ctx.fillStyle = '#2a6a6a';
  ctx.beginPath();
  ctx.moveTo(-20, feet - 16);
  ctx.lineTo(-12, top + 44);
  ctx.lineTo(12, top + 44);
  ctx.lineTo(20, feet - 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e2d2';
  ctx.beginPath();
  ctx.moveTo(-10, feet - 18);
  ctx.lineTo(-7, top + 46);
  ctx.lineTo(7, top + 46);
  ctx.lineTo(10, feet - 18);
  ctx.closePath();
  ctx.fill();
  // Arms, one holding the satchel strap.
  ctx.strokeStyle = '#2a6a6a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-10, top + 52);
  ctx.lineTo(-20, top + 76);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(10, top + 52);
  ctx.lineTo(20, top + 74);
  ctx.stroke();
  // Head, hair, braid.
  ctx.fillStyle = '#e8c39a';
  ellipse(ctx, 0, top + 20, 15, 17);
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(0, top + 12, 16, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-16, top + 10, 6, 34);
  ctx.fillStyle = '#c9973f';
  ellipse(ctx, 0, top - 6, 5, 5);
  ctx.fillStyle = '#241a12';
  ellipse(ctx, 6, top + 20, 2, 2);
  // The keeper's satchel on her hip.
  ctx.fillStyle = '#6b4a2f';
  roundRect(ctx, -26, top + 62, 18, 22, 4);
  ctx.fill();
  ctx.restore();
}

// Small pictograms for the inventory strip, one per item.
export function drawItemIcon(ctx, itemId, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  const s = size / 40;
  ctx.scale(s, s);
  ctx.lineWidth = 2.5;
  if (itemId === 'key') {
    ctx.strokeStyle = '#c9973f';
    ctx.beginPath();
    ctx.arc(8, 20, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(15, 24);
    ctx.lineTo(34, 34);
    ctx.moveTo(28, 30);
    ctx.lineTo(31, 24);
    ctx.moveTo(32, 33);
    ctx.lineTo(35, 27);
    ctx.stroke();
  } else if (itemId === 'matches') {
    ctx.fillStyle = '#8a2f2f';
    roundRect(ctx, 4, 10, 32, 20, 3);
    ctx.fill();
    ctx.strokeStyle = '#f4ead2';
    ctx.beginPath();
    ctx.moveTo(12, 16);
    ctx.lineTo(20, 26);
    ctx.moveTo(20, 14);
    ctx.lineTo(28, 24);
    ctx.stroke();
    ctx.fillStyle = '#e8863a';
    ellipse(ctx, 12, 14, 2, 2);
    ellipse(ctx, 20, 12, 2, 2);
  } else if (itemId === 'wick') {
    ctx.strokeStyle = '#e8e2d2';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(8, 32);
    ctx.quadraticCurveTo(20, 4, 32, 30);
    ctx.stroke();
    ctx.fillStyle = '#e8863a';
    ellipse(ctx, 32, 26, 3, 4);
  } else if (itemId === 'oilcan') {
    ctx.fillStyle = '#3f5a6a';
    roundRect(ctx, 6, 14, 24, 20, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(30, 18);
    ctx.lineTo(38, 10);
    ctx.lineTo(40, 14);
    ctx.lineTo(32, 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c9973f';
    ellipse(ctx, 18, 12, 6, 3);
  } else if (itemId === 'cloth') {
    ctx.fillStyle = '#e8e2d2';
    roundRect(ctx, 6, 10, 28, 22, 4);
    ctx.fill();
    ctx.strokeStyle = '#b8ac8e';
    ctx.beginPath();
    ctx.moveTo(6, 21);
    ctx.lineTo(34, 21);
    ctx.moveTo(6, 27);
    ctx.lineTo(34, 27);
    ctx.stroke();
  }
  ctx.restore();
}

// The little lamp dot for the chain strip: gold when its step is done.
export function drawChainLamp(ctx, x, y, done, current) {
  ctx.fillStyle = done ? '#ffd76a' : '#3a2c1e';
  ctx.beginPath();
  ctx.arc(x, y, current ? 11 : 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = done ? '#fff3c4' : '#8a6a24';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, current ? 11 : 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = done ? '#8a6a24' : '#5a4632';
  ctx.fillRect(x - 1.5, y + 8, 3, 5);
}
