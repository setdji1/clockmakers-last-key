// The inventory strip along the bottom of the screen: what Wren carries,
// drawn as little brass-framed slots, with the selected item lifted and
// glowing. The strip always shows two objects from the very first frame.
import { INVENTORY_Y, INVENTORY_H, PALETTE } from './config.js';

export const ITEMS = {
  NOTE: { id: 'note', name: "Wren's Note", icon: 'note' },
  OIL: { id: 'oil', name: 'Oil Can', icon: 'oil' },
  KEY: { id: 'key', name: 'Brass Key', icon: 'key' },
  GEAR: { id: 'gear', name: 'Brass Gear', icon: 'gear' },
};

export function createInventory() {
  return {
    items: [ITEMS.NOTE, ITEMS.OIL],
    selected: null,
  };
}

export function addItem(inventory, item) {
  if (!inventory.items.some((i) => i.id === item.id)) inventory.items.push(item);
}

export function hasItem(inventory, id) {
  return inventory.items.some((i) => i.id === id);
}

export function selectItem(inventory, id) {
  inventory.selected = inventory.selected === id ? null : id;
}

function drawItemIcon(ctx, icon, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (icon === 'note') {
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(-13, -15, 26, 30);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, -6);
    ctx.lineTo(8, -6);
    ctx.moveTo(-8, 0);
    ctx.lineTo(8, 0);
    ctx.moveTo(-8, 6);
    ctx.lineTo(4, 6);
    ctx.stroke();
  } else if (icon === 'oil') {
    ctx.fillStyle = '#5a6b7a';
    ctx.beginPath();
    ctx.arc(0, 4, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-4, -14, 8, 12);
    ctx.beginPath();
    ctx.moveTo(4, -10);
    ctx.lineTo(14, -16);
    ctx.lineTo(14, -8);
    ctx.lineTo(4, -4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.brassLight;
    ctx.beginPath();
    ctx.arc(0, 4, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (icon === 'key') {
    ctx.strokeStyle = PALETTE.brassLight;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-6, 0, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.lineTo(15, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(11, 7);
    ctx.moveTo(15, 0);
    ctx.lineTo(15, 7);
    ctx.stroke();
  } else if (icon === 'gear') {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.fillRect(Math.cos(a) * 11 - 2.5, Math.sin(a) * 11 - 2.5, 5, 5);
    }
    ctx.fillStyle = PALETTE.brassDark;
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// The strip: a label, one slot per item, and the selected item's name.
export function drawInventory(ctx, inventory) {
  const x = 24;
  const y = INVENTORY_Y;
  const w = 1280 - 48;
  ctx.fillStyle = 'rgba(24,14,32,0.92)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, INVENTORY_H, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassLight;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', x + 16, y + INVENTORY_H / 2);
  inventory.items.forEach((item, i) => {
    const sx = x + 130 + i * 66;
    const sy = y + INVENTORY_H / 2;
    const selected = inventory.selected === item.id;
    ctx.fillStyle = selected ? 'rgba(255,217,122,0.25)' : 'rgba(255,255,255,0.07)';
    ctx.beginPath();
    ctx.roundRect(sx - 22, sy - 22, 44, 44, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.glow : PALETTE.brass;
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, item.icon, sx, sy);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(item.name, sx, sy + 32);
    ctx.textBaseline = 'middle';
  });
  ctx.textAlign = 'left';
  const hint = inventory.selected
    ? 'Selected — click something to use it, or press Esc to put it away.'
    : 'Click an item to pick it up, then click where it belongs. Keys 1-4 work too.';
  ctx.fillStyle = 'rgba(247,234,208,0.65)';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(hint, x + w - 16, y + INVENTORY_H / 2);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

// Which slot, if any, holds this point (scene coordinates).
export function inventorySlotAt(inventory, px, py) {
  const x = 24;
  const y = INVENTORY_Y;
  for (let i = 0; i < inventory.items.length; i++) {
    const sx = x + 130 + i * 66;
    if (px >= sx - 22 && px <= sx + 22 && py >= y + 8 && py <= y + INVENTORY_H - 8) {
      return inventory.items[i];
    }
  }
  return null;
}
