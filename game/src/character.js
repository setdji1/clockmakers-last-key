// Wren, the apprentice, and Master Alden, the old clockmaker: two small
// characters drawn in code, readable by silhouette — Wren in a green coat
// and red scarf, Alden tall, robed, white-bearded, always by the clock.
import { PALETTE } from './config.js';

// Where each character stands, in scene coordinates.
export const WREN_HOME = { x: 420, y: 500 };
export const ALDEN_SPOT = { x: 770, y: 470 };

export function createWalker(startX, startY, speed) {
  return {
    x: startX,
    y: startY,
    targetX: startX,
    speed,
    walking: false,
    stepPhase: 0,
    facing: 1,
  };
}

// Move the walker toward its target; returns true while still walking.
export function updateWalker(walker, dtSeconds) {
  const dx = walker.targetX - walker.x;
  if (Math.abs(dx) < 4) {
    walker.x = walker.targetX;
    walker.walking = false;
    return false;
  }
  walker.walking = true;
  walker.facing = dx > 0 ? 1 : -1;
  walker.x += Math.sign(dx) * walker.speed * dtSeconds;
  walker.stepPhase += dtSeconds * 9;
  if (Math.abs(walker.targetX - walker.x) < 4) {
    walker.x = walker.targetX;
    walker.walking = false;
  }
  return walker.walking;
}

function drawLegs(ctx, x, y, phase, walking, coat, facing) {
  const swing = walking ? Math.sin(phase) * 10 : 0;
  ctx.strokeStyle = '#2b2018';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 26);
  ctx.lineTo(x - 8 + swing, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 4, y - 26);
  ctx.lineTo(x + 8 - swing, y);
  ctx.stroke();
  void coat;
  void facing;
}

function drawWren(ctx, walker, time) {
  const x = walker.x;
  const y = walker.y;
  const bob = walker.walking ? Math.abs(Math.sin(walker.stepPhase)) * -3 : Math.sin(time * 0.002) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(walker.facing, 1);
  drawLegs(ctx, 0, 0, walker.stepPhase, walker.walking, PALETTE.wrenCoat, walker.facing);
  // Green coat with a brass-buttoned front.
  ctx.fillStyle = PALETTE.wrenCoat;
  ctx.beginPath();
  ctx.moveTo(-13, -58);
  ctx.quadraticCurveTo(0, -64, 13, -58);
  ctx.lineTo(16, -24);
  ctx.lineTo(-16, -24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(0, -50, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -40, 2.4, 0, Math.PI * 2);
  ctx.fill();
  // Arms, one swinging as she walks.
  const armSwing = walker.walking ? Math.sin(walker.stepPhase) * 7 : 0;
  ctx.strokeStyle = PALETTE.wrenCoat;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, -54);
  ctx.lineTo(-19, -34 + armSwing);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(11, -54);
  ctx.lineTo(19, -34 - armSwing);
  ctx.stroke();
  // Red scarf, fluttering behind.
  ctx.fillStyle = PALETTE.wrenScarf;
  ctx.beginPath();
  ctx.moveTo(-10, -60);
  ctx.quadraticCurveTo(-26 - Math.sin(time * 0.003) * 3, -56, -30, -48);
  ctx.lineTo(-24, -44);
  ctx.quadraticCurveTo(-14, -50, -8, -54);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-11, -62, 22, 6);
  // Head, hair in a bun, bright eyes.
  ctx.fillStyle = PALETTE.wrenSkin;
  ctx.beginPath();
  ctx.arc(0, -72, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.wrenHair;
  ctx.beginPath();
  ctx.arc(0, -76, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-4, -86, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(4, -72, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawAlden(ctx, x, y, time, talking) {
  const bob = Math.sin(time * 0.0012) * 1.2;
  ctx.save();
  ctx.translate(x, y + bob);
  // Long violet robe.
  ctx.fillStyle = PALETTE.aldenRobe;
  ctx.beginPath();
  ctx.moveTo(-16, -96);
  ctx.quadraticCurveTo(0, -102, 16, -96);
  ctx.lineTo(22, 0);
  ctx.lineTo(-22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-16, -58, 32, 3);
  // Arms folded, hands tucked in the sleeves.
  ctx.strokeStyle = PALETTE.aldenRobe;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -90);
  ctx.quadraticCurveTo(-6, -66, 0, -64);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, -90);
  ctx.quadraticCurveTo(6, -66, 0, -64);
  ctx.stroke();
  // White beard, head, spectacles and a soft smile.
  ctx.fillStyle = PALETTE.aldenBeard;
  ctx.beginPath();
  ctx.moveTo(-10, -116);
  ctx.quadraticCurveTo(0, -88, 10, -116);
  ctx.quadraticCurveTo(0, -106, -10, -116);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.wrenSkin;
  ctx.beginPath();
  ctx.arc(0, -122, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e0d0';
  ctx.beginPath();
  ctx.arc(0, -132, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-5, -122, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(6, -122, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -122);
  ctx.lineTo(1, -122);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(-5, -122, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(6, -122, 1.4, 0, Math.PI * 2);
  ctx.fill();
  // Talking mouth: opens while his line is on screen.
  if (talking) {
    ctx.fillStyle = '#7a3a2e';
    ctx.beginPath();
    ctx.ellipse(0, -110, 3, 2 + Math.sin(time * 0.012) * 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawCharacters(ctx, walker, time, aldenTalking) {
  drawAlden(ctx, ALDEN_SPOT.x, ALDEN_SPOT.y, time, aldenTalking);
  drawWren(ctx, walker, time);
}
