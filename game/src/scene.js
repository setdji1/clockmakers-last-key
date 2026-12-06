// The painted workshop: every wall, prop and glow is drawn in code on the
// canvas, in the order back to front. The scene reads its puzzle state so
// the clock face, the drawer and the music box visibly change as you play.
import { PALETTE, VIEW_W, VIEW_H, DIALOGUE_Y, STAGE } from './config.js';

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWallAndFloor(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, 470);
  wall.addColorStop(0, PALETTE.wallTop);
  wall.addColorStop(1, PALETTE.wallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_W, 470);

  // Wooden wainscot along the bottom of the wall.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 420, VIEW_W, 50);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(0, 420, VIEW_W, 4);
  for (let x = 20; x < VIEW_W; x += 90) {
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(x, 424, 3, 46);
  }

  const floor = ctx.createLinearGradient(0, 470, 0, DIALOGUE_Y);
  floor.addColorStop(0, PALETTE.floorTop);
  floor.addColorStop(1, PALETTE.floorBottom);
  ctx.fillStyle = floor;
  ctx.fillRect(0, 470, VIEW_W, DIALOGUE_Y - 470);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  for (let y = 486; y < DIALOGUE_Y; y += 22) ctx.fillRect(0, y, VIEW_W, 2);
}

function drawWindow(ctx, time) {
  // Dusk sky, a sleepy street and the cat on the sill.
  const x = 60;
  const y = 70;
  const w = 230;
  const h = 250;
  ctx.fillStyle = PALETTE.woodDark;
  roundedRect(ctx, x - 12, y - 12, w + 24, h + 24, 10);
  ctx.fill();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, PALETTE.duskSkyTop);
  sky.addColorStop(0.6, PALETTE.duskSky);
  sky.addColorStop(1, '#f2b06b');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Low sun and rooftops.
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.arc(x + 165, y + 150, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2440';
  ctx.beginPath();
  ctx.moveTo(x, y + 200);
  ctx.lineTo(x + 70, y + 150);
  ctx.lineTo(x + 140, y + 200);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 120, y + 210);
  ctx.lineTo(x + 185, y + 165);
  ctx.lineTo(x + 230, y + 210);
  ctx.closePath();
  ctx.fill();
  // Window crossbars and sill.
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(x + w / 2 - 5, y, 10, h);
  ctx.fillRect(x, y + h / 2 - 5, w, 10);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(x - 18, y + h, w + 36, 14);
  // Miso the cat, tail swaying with time.
  const sway = Math.sin(time * 0.0012) * 6;
  ctx.fillStyle = '#2b2b33';
  ctx.beginPath();
  ctx.ellipse(x + 60, y + h - 26, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 82, y + h - 40, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 74, y + h - 50);
  ctx.lineTo(x + 78, y + h - 62);
  ctx.lineTo(x + 84, y + h - 50);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 86, y + h - 50);
  ctx.lineTo(x + 90, y + h - 62);
  ctx.lineTo(x + 94, y + h - 50);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 36, y + h - 18);
  ctx.quadraticCurveTo(x + 14, y + h - 34 + sway, x + 26, y + h - 48);
  ctx.lineTo(x + 32, y + h - 46);
  ctx.quadraticCurveTo(x + 22, y + h - 32, x + 42, y + h - 14);
  ctx.closePath();
  ctx.fill();
}

function drawClock(ctx, stage, time) {
  // The tall grandfather clock: the room's focal point.
  const x = 560;
  const y = 74;
  const w = 170;
  const h = 400;
  ctx.fillStyle = PALETTE.woodDark;
  roundedRect(ctx, x - 10, y - 10, w + 20, h + 24, 14);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodMid;
  roundedRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(x + 12, y + 8, 10, h - 16);
  // Face: stopped at midnight until wound, then ticking.
  const cx = x + w / 2;
  const cy = y + 92;
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.sin(a) * 50, cy - Math.cos(a) * 50, i % 3 === 0 ? 4 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  const running = stage >= STAGE.WOUND;
  // The hands move at real clock speed once wound: barely past midnight.
  const elapsed = running ? time / 1000 : 0;
  const minuteAngle = -Math.PI / 2 + (elapsed / 3600) * Math.PI * 2;
  const hourAngle = -Math.PI / 2 + (elapsed / 43200) * Math.PI * 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourAngle) * 30, cy + Math.sin(hourAngle) * 30);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minuteAngle) * 46, cy + Math.sin(minuteAngle) * 46);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  // Brass pendulum behind glass, swinging only once wound.
  const swing = running ? Math.sin(time * 0.0022) * 0.28 : 0;
  ctx.fillStyle = 'rgba(180,220,240,0.18)';
  roundedRect(ctx, x + 28, y + 180, w - 56, 150, 8);
  ctx.fill();
  ctx.save();
  ctx.translate(cx, y + 190);
  ctx.rotate(swing);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 108);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(0, 118, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Keyhole and the hidden compartment that opens after winding.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.arc(cx, y + 372, 7, 0, Math.PI * 2);
  ctx.fill();
  if (stage >= STAGE.WOUND && stage < STAGE.HAS_GEAR) {
    ctx.fillStyle = PALETTE.glow;
    ctx.beginPath();
    ctx.arc(cx, y + 372, 13 + Math.sin(time * 0.005) * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  if (stage >= STAGE.WOUND) {
    ctx.fillStyle = '#1d1426';
    roundedRect(ctx, x + 34, y + 340, w - 68, 54, 6);
    ctx.fill();
  }
  if (stage === STAGE.WOUND) {
    // The hidden gear, waiting to be taken.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(cx, y + 367, 12, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.fillRect(cx + Math.cos(a) * 12 - 2, y + 367 + Math.sin(a) * 12 - 2, 5, 5);
    }
  }
}

function drawDesk(ctx, stage) {
  // The work desk with its drawer, tools and the apprentice's note.
  const x = 820;
  const y = 330;
  const w = 330;
  const h = 140;
  ctx.fillStyle = PALETTE.woodDark;
  roundedRect(ctx, x - 8, y - 8, w + 16, h + 16, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodMid;
  roundedRect(ctx, x, y, w, h, 8);
  ctx.fill();
  // The drawer: closed at first, open with the key's glint once searched.
  const drawerOpen = stage >= STAGE.HAS_KEY;
  ctx.fillStyle = PALETTE.woodLight;
  roundedRect(ctx, x + 18, y + 18, 130, 56, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x + 83, y + 46, 8, 0, Math.PI * 2);
  ctx.fill();
  if (drawerOpen) {
    ctx.fillStyle = '#14101c';
    ctx.fillRect(x + 22, y + 78, 122, 26);
    ctx.fillStyle = PALETTE.glow;
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('empty now', x + 83, y + 96);
  } else {
    ctx.fillStyle = PALETTE.glow;
    ctx.beginPath();
    ctx.arc(x + 120, y + 30, 4 + Math.sin(Date.now() * 0.004) * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tools, gears and the note pinned to the desk.
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(x + 180, y + 24, 90, 8);
  ctx.fillRect(x + 180, y + 40, 60, 8);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x + 300, y + 40, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.arc(x + 300, y + 40, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(x + 210, y + 96);
  ctx.rotate(-0.06);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(-52, -30, 104, 60);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Wind the clock', 0, -8);
  ctx.fillText('before midnight!', 0, 10);
  ctx.restore();
  // Desk legs.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x + 10, y + h, 16, DIALOGUE_Y - y - h);
  ctx.fillRect(x + w - 26, y + h, 16, DIALOGUE_Y - y - h);
}

function drawMusicBox(ctx, stage, time) {
  // The little music box on its shelf, above the desk.
  const x = 880;
  const y = 210;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 30, y + 78, 260, 12);
  const open = stage >= STAGE.DONE;
  const lidAngle = open ? -0.9 : 0;
  ctx.save();
  ctx.translate(x + 40, y + 44);
  ctx.rotate(lidAngle);
  ctx.fillStyle = '#7a2e35';
  roundedRect(ctx, -40, -34, 120, 34, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassLight;
  ctx.fillRect(-40, -6, 120, 5);
  ctx.restore();
  ctx.fillStyle = '#8a2f3a';
  roundedRect(ctx, x, y + 44, 120, 36, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x + 8, y + 50, 104, 4);
  if (stage >= STAGE.HAS_GEAR && stage < STAGE.DONE) {
    // The gear sits in place, waiting to be wound.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(x + 60, y + 62, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  if (open) {
    // A tiny brass dancer spins while the melody plays.
    const a = time * 0.003;
    ctx.fillStyle = PALETTE.brassLight;
    ctx.beginPath();
    ctx.arc(x + 60, y + 8, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 57, y + 14, 6, 22);
    ctx.save();
    ctx.translate(x + 60, y + 30);
    ctx.rotate(Math.sin(a) * 0.5);
    ctx.fillRect(-16, 0, 32, 6);
    ctx.restore();
    const glow = ctx.createRadialGradient(x + 60, y + 20, 4, x + 60, y + 20, 90);
    glow.addColorStop(0, 'rgba(255,217,122,0.35)');
    glow.addColorStop(1, 'rgba(255,217,122,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 40, y - 80, 200, 180);
    // Floating notes.
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText('♪', x + 130 + Math.sin(time * 0.002) * 6, y - 10 + Math.cos(time * 0.0016) * 5);
    ctx.fillText('♫', x - 16, y - 34 + Math.sin(time * 0.0019) * 5);
  }
}

function drawBookshelf(ctx) {
  const x = 320;
  const y = 90;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 8, y - 8, 200, 300);
  const colors = ['#7a2e35', '#2e6b4f', '#8a6420', '#5b4a8a', '#3a5a7a', '#a05a2e'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = y + shelf * 92;
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = colors[(shelf * 7 + i) % colors.length];
      ctx.fillRect(x + 6 + i * 26, sy + 18 + (i % 3) * 4, 20, 62 - (i % 3) * 4);
    }
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(x, sy + 82, 184, 8);
  }
  // A clockmaker's tools hang beside the shelf.
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(540, 120, 6, 90);
  ctx.beginPath();
  ctx.arc(543, 216, 12, 0, Math.PI * 2);
  ctx.fill();
}

function drawLamp(ctx, time) {
  // A hanging lamp over the desk, swaying almost still.
  const sway = Math.sin(time * 0.0006) * 4;
  const x = 985 + sway;
  ctx.strokeStyle = '#1d1426';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(985, 0);
  ctx.lineTo(x, 92);
  ctx.stroke();
  const glow = ctx.createRadialGradient(x, 130, 8, x, 130, 190);
  glow.addColorStop(0, 'rgba(255,217,122,0.28)');
  glow.addColorStop(1, 'rgba(255,217,122,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 190, 0, 380, 330);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(x - 34, 92);
  ctx.lineTo(x + 34, 92);
  ctx.lineTo(x + 18, 128);
  ctx.lineTo(x - 18, 128);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.glow;
  ctx.beginPath();
  ctx.arc(x, 132, 10, 0, Math.PI * 2);
  ctx.fill();
}

function drawTitlePlaque(ctx) {
  ctx.fillStyle = 'rgba(20,12,28,0.55)';
  roundedRect(ctx, 330, 8, 620, 62, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassLight;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText("The Clockmaker's Last Key", 640, 36);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('a point & click tale — click something, or press Tab to look around', 640, 58);
}

// Draw the whole painted scene for the given puzzle stage and clock time.
export function drawScene(ctx, stage, time) {
  drawWallAndFloor(ctx);
  drawWindow(ctx, time);
  drawBookshelf(ctx);
  drawClock(ctx, stage, time);
  drawMusicBox(ctx, stage, time);
  drawDesk(ctx, stage);
  drawLamp(ctx, time);
  drawTitlePlaque(ctx);
  void VIEW_H;
}
