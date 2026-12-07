// The Last Light of Tanjung Karang — rendering.
// One file, one job: one frame, in order — the painted room, the glowing hotspot
// under the cursor, Mira, the lamp-chain strip, the dialogue box, the inventory,
// and the choice and ending panels. It never changes the state.
import { HOTSPOTS, ITEMS, PALETTE, VIEW } from './config.js';
import { inventoryInOrder } from './state.js';
import { CHAIN } from './chain.js';
import { ENDINGS } from './dialogue.js';
import {
  drawChainLamp,
  drawCrank,
  drawDrawer,
  drawItemIcon,
  drawLamp,
  drawLogbookTable,
  drawMira,
  drawNenek,
  drawRoom,
  drawRope,
  drawWorkbench,
} from './art.js';

function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) || null;
}

// The words the cursor says: what clicking here will answer with.
export function cursorLabel(state) {
  const hot = state.hover ? hotspotById(state.hover) : null;
  if (!hot) return null;
  if (state.selected) {
    const item = ITEMS[state.selected];
    return `Use ${item.name} on ${hot.label.replace(/^The /, 'the ')}`;
  }
  return hot.label;
}

function drawHotspotGlow(ctx, state) {
  const hot = state.hover ? hotspotById(state.hover) : null;
  if (!hot) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,215,106,0.95)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(hot.x, hot.y, hot.w, hot.h);
  ctx.setLineDash([]);
  const label = cursorLabel(state) || '';
  ctx.font = 'bold 15px Georgia, serif';
  const tw = ctx.measureText(label).width;
  const lx = Math.max(8, Math.min(VIEW.width - tw - 28, hot.x + hot.w / 2 - tw / 2));
  const ly = Math.max(66, hot.y - 34);
  ctx.fillStyle = 'rgba(36,26,18,0.92)';
  ctx.fillRect(lx - 8, ly - 18, tw + 16, 26);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(lx - 8, ly - 18, tw + 16, 26);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(label, lx, ly + 1);
  ctx.restore();
}

function drawChainStrip(ctx, state) {
  ctx.fillStyle = 'rgba(36,26,18,0.85)';
  ctx.fillRect(0, 0, VIEW.width, 44);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('The Last Light of Tanjung Karang', 16, 28);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '13px Georgia, serif';
  ctx.fillText('LAMP CHAIN', 480, 27);
  for (let i = 0; i < CHAIN.length; i += 1) {
    const x = 600 + i * 34;
    drawChainLamp(ctx, x, 22, i < state.step, i === state.step);
  }
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '13px Georgia, serif';
  ctx.fillText(`${state.step}/9`, 600 + CHAIN.length * 34 + 8, 27);
  ctx.fillStyle = state.flags.lampLit ? '#ffd76a' : PALETTE.inkDim;
  ctx.font = '13px Georgia, serif';
  ctx.fillText(state.flags.lampLit ? 'THE LAMP BURNS' : 'the lamp is dark', 1120, 27);
}

function drawDialogue(ctx, state) {
  const x = 20;
  const y = VIEW.hudY + 12;
  const w = 700;
  const h = 96;
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = PALETTE.brass;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(state.dialogue.speaker, x + 16, y + 24);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '16px Georgia, serif';
  wrapText(ctx, state.dialogue.text, x + 16, y + 48, w - 32, 22);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line !== '') ctx.fillText(line, x, lineY);
}

function drawInventory(ctx, state) {
  const x = 740;
  const y = VIEW.hudY + 12;
  const w = 520;
  const h = 96;
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = PALETTE.brass;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('SATCHEL', x + 16, y + 24);
  const items = inventoryInOrder(state);
  for (let i = 0; i < 5; i += 1) {
    const sx = x + 100 + i * 82;
    const sy = y + 18;
    ctx.fillStyle = state.selected === items[i] ? 'rgba(255,215,106,0.25)' : 'rgba(244,234,210,0.07)';
    ctx.fillRect(sx, sy, 68, 60);
    ctx.strokeStyle = state.selected === items[i] ? '#ffd76a' : '#5a4632';
    ctx.lineWidth = state.selected === items[i] ? 3 : 1.5;
    ctx.strokeRect(sx, sy, 68, 60);
    if (items[i]) {
      drawItemIcon(ctx, items[i], sx + 14, sy + 10, 40);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '11px Georgia, serif';
      ctx.fillText(ITEMS[items[i]].name, sx + 4, sy + 56);
    }
  }
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '11px Georgia, serif';
  ctx.fillText('Click an item, then a hotspot, to use it.', x + 16, y + 44);
}

function drawBeam(ctx, state) {
  if (!state.flags.lampLit || !state.flags.shuttersOpen) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(916, 300, 90, 235);
  g.addColorStop(0, 'rgba(255,215,106,0.75)');
  g.addColorStop(1, 'rgba(255,215,106,0.05)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(916, 260);
  ctx.lineTo(90, 120);
  ctx.lineTo(90, 380);
  ctx.lineTo(916, 340);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawChoice(ctx, state) {
  ctx.fillStyle = 'rgba(20,16,10,0.72)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const w = 640;
  const h = 260;
  const x = (VIEW.width - w) / 2;
  const y = 180;
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Where does the light go?', x + 32, y + 48);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '15px Georgia, serif';
  wrapText(ctx, 'Nenek takes your hand. “Home to the boats — or held on the rocks?”', x + 32, y + 84, w - 64, 22);
  drawChoiceButton(ctx, x + 32, y + 150, 272, 64, 'Guide the boats home');
  drawChoiceButton(ctx, x + 336, y + 150, 272, 64, 'Warn the reef rocks');
}

function drawChoiceButton(ctx, x, y, w, h, label) {
  ctx.fillStyle = '#3d2f28';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 16px Georgia, serif';
  const tw = ctx.measureText(label).width;
  ctx.fillText(label, x + (w - tw) / 2, y + 38);
}

function drawEnding(ctx, state) {
  const end = ENDINGS[state.ending];
  if (!end) return;
  ctx.fillStyle = 'rgba(20,16,10,0.66)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const w = 760;
  const h = 300;
  const x = (VIEW.width - w) / 2;
  const y = 150;
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(end.title, x + 36, y + 56);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '17px Georgia, serif';
  wrapText(ctx, end.text, x + 36, y + 96, w - 72, 26);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Nine steps, one light. Tanjung Karang keeps its watch. — Press R to play again.', x + 36, y + h - 28);
}

export function drawGame(ctx, state) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  drawRoom(ctx, state);
  drawWorkbench(ctx, state);
  drawDrawer(ctx, state);
  drawLogbookTable(ctx, state);
  drawNenek(ctx, state);
  drawLamp(ctx, state);
  drawCrank(ctx, state);
  drawRope(ctx, state);
  drawBeam(ctx, state);
  drawMira(ctx, state);
  drawHotspotGlow(ctx, state);
  drawChainStrip(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  if (state.choice === 'aim') drawChoice(ctx, state);
  if (state.ending) drawEnding(ctx, state);
}

// Geometry the input layer needs: the choice buttons and the inventory slots.
export function choiceButtonAt(state, px, py) {
  if (state.choice !== 'aim') return null;
  const y = 180 + 150;
  if (py >= y && py <= y + 64) {
    if (px >= 352 && px <= 624) return 'home';
    if (px >= 656 && px <= 928) return 'reef';
  }
  return null;
}

export function inventorySlotAt(px, py) {
  const x = 740;
  const y = VIEW.hudY + 12;
  if (py < y + 18 || py > y + 78) return -1;
  for (let i = 0; i < 5; i += 1) {
    const sx = x + 100 + i * 82;
    if (px >= sx && px <= sx + 68) return i;
  }
  return -1;
}
