// The clickable things in the workshop: where they are on the canvas, what
// the cursor says about them, and the label that appears when you hover.
// A hotspot's availability can depend on the puzzle stage.
import { PALETTE } from './config.js';

// Cursor words: the cursor is the game's first answer to the player.
export const CURSOR = {
  LOOK: '🔍 Look',
  TAKE: '✋ Take',
  USE: '🔧 Use',
  TALK: '💬 Talk',
  WALK: '🚶 Walk',
};

// id, label, shape, cursor, when it is clickable, and where Wren walks to.
export const HOTSPOTS = [
  {
    id: 'window',
    label: 'Window — dusk over the rooftops',
    kind: 'look',
    cursor: CURSOR.LOOK,
    x: 60, y: 58, w: 230, h: 262,
    walkTo: 300,
    always: true,
  },
  {
    id: 'bookshelf',
    label: 'Bookshelf — clockmaking manuals',
    kind: 'look',
    cursor: CURSOR.LOOK,
    x: 312, y: 82, w: 200, h: 300,
    walkTo: 420,
    always: true,
  },
  {
    id: 'clock',
    label: 'Grandfather clock — stopped at midnight',
    kind: 'use',
    cursor: CURSOR.USE,
    x: 550, y: 64, w: 190, h: 420,
    walkTo: 645,
    always: true,
  },
  {
    id: 'alden',
    label: 'Master Alden — the old clockmaker',
    kind: 'talk',
    cursor: CURSOR.TALK,
    x: 736, y: 360, w: 70, h: 120,
    walkTo: 700,
    always: true,
  },
  {
    id: 'musicbox',
    label: 'Music box — silent, its gear missing',
    kind: 'use',
    cursor: CURSOR.USE,
    x: 850, y: 176, w: 200, h: 120,
    walkTo: 940,
    always: true,
  },
  {
    id: 'drawer',
    label: 'Desk drawer — something glints inside',
    kind: 'take',
    cursor: CURSOR.TAKE,
    x: 838, y: 348, w: 130, h: 56,
    walkTo: 900,
    always: true,
  },
  {
    id: 'note',
    label: "Wren's note — read it again",
    kind: 'look',
    cursor: CURSOR.LOOK,
    x: 980, y: 396, w: 120, h: 70,
    walkTo: 1040,
    always: true,
  },
];

export function hotspotAt(hotspots, px, py) {
  for (let i = hotspots.length - 1; i >= 0; i--) {
    const h = hotspots[i];
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}

// A soft glowing outline and a label tag, so a hotspot always looks usable.
export function drawHotspotGlow(ctx, hotspot, time) {
  const pulse = 0.45 + Math.sin(time * 0.004) * 0.2;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 217, 122, ${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 6]);
  ctx.lineDashOffset = -time * 0.02;
  ctx.strokeRect(hotspot.x - 4, hotspot.y - 4, hotspot.w + 8, hotspot.h + 8);
  ctx.setLineDash([]);
  ctx.restore();
}

export function drawHoverLabel(ctx, hotspot) {
  const label = `${hotspot.cursor}  ${hotspot.label}`;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(label).width + 24;
  const x = Math.max(8, Math.min(1280 - w - 8, hotspot.x + hotspot.w / 2 - w / 2));
  const y = hotspot.y - 34 < 8 ? hotspot.y + hotspot.h + 10 : hotspot.y - 34;
  ctx.fillStyle = 'rgba(20,12,28,0.88)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 26, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 12, y + 14);
  ctx.textBaseline = 'alphabetic';
}
