// The game loop and the glue: boots the canvas, owns the single game
// object, walks Wren to a hotspot before using it, and draws the painted
// scene, the characters, the dialogue and the inventory every frame.
import { VIEW_W, VIEW_H, STAGE } from './config.js';
import { createSoundBank } from './audio.js';
import { drawScene } from './scene.js';
import { createWalker, updateWalker, drawCharacters, WREN_HOME } from './character.js';
import { HOTSPOTS, drawHotspotGlow, drawHoverLabel } from './hotspots.js';
import {
  createDialogue,
  queueLines,
  advanceDialogue,
  hideDialogue,
  drawDialogueBox,
  WREN_LINES,
} from './dialogue.js';
import {
  createInventory,
  selectItem,
  drawInventory,
} from './inventory.js';
import {
  createPuzzleState,
  useHotspot,
  hintForStage,
  isFinished,
} from './puzzles.js';
import { createInput } from './input.js';
import { applyShotPreset } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');

const sounds = createSoundBank();
const walker = createWalker(WREN_HOME.x, WREN_HOME.y, 260);
const dialogue = createDialogue();
const inventory = createInventory();
const puzzle = createPuzzleState();

const game = { puzzle, inventory, dialogue, walker, sounds };

// One pending action: Wren walks to the hotspot first, then uses it.
let pendingUse = null;
let lastTime = 0;

function setStatus(text) {
  statusLine.textContent = text;
}

function showLines(lines) {
  if (lines.length === 0) return;
  queueLines(dialogue, lines);
  setStatus(lines.join(' '));
}

function onHotspot(hotspot) {
  // A line still waiting is advanced first, so clicks never skip story.
  if (dialogue.visible && dialogue.queue.length > 0) {
    advanceDialogue(dialogue);
    return;
  }
  hideDialogue(dialogue);
  sounds.playClick();
  walker.targetX = hotspot.walkTo;
  pendingUse = { hotspot, usedItem: inventory.selected };
}

function finishPendingUse() {
  if (!pendingUse) return;
  const { hotspot, usedItem } = pendingUse;
  pendingUse = null;
  const result = useHotspot(puzzle, inventory, hotspot.id, usedItem, sounds);
  if (result.pickedUp || result.wound || result.won) inventory.selected = null;
  showLines(result.lines);
  if (result.won) setStatus('You win! The music box plays again.');
}

function onWalkTo(x) {
  if (dialogue.visible && dialogue.queue.length > 0) {
    advanceDialogue(dialogue);
    return;
  }
  hideDialogue(dialogue);
  walker.targetX = Math.max(40, Math.min(VIEW_W - 40, x));
  pendingUse = null;
}

const input = createInput(canvas, {
  hotspots: () => HOTSPOTS,
  inventory: () => inventory,
  onUnlockAudio: () => sounds.unlock(),
  onSelectItem: (id) => {
    selectItem(inventory, id);
    sounds.playClick();
    const item = inventory.items.find((i) => i.id === id);
    setStatus(item ? `${item.name} selected.` : '');
  },
  onHotspot,
  onWalkTo,
  onFocusHotspot: (hotspot) => {
    setStatus(`${hotspot.cursor} ${hotspot.label}`);
  },
  onDeselect: () => {
    inventory.selected = null;
  },
  onToggleMute: () => {
    const muted = sounds.toggleMute();
    setStatus(muted ? 'Sound off.' : 'Sound on.');
  },
  onHint: () => {
    queueLines(dialogue, [`Wren: "${hintForStage(puzzle)}"`]);
  },
  onRestart: () => {
    if (!isFinished(puzzle)) return;
    puzzle.stage = STAGE.INTRO;
    inventory.items = inventory.items.slice(0, 2);
    inventory.selected = null;
    walker.x = WREN_HOME.x;
    walker.targetX = WREN_HOME.x;
    sounds.stopTicking();
    queueLines(dialogue, [WREN_LINES.intro]);
  },
});

// A screenshot preset from the query string (?shot=start|mid|end), or the
// opening scene with Wren's first line.
const shot = new URLSearchParams(window.location.search).get('shot');
if (!applyShotPreset(game, shot)) {
  queueLines(dialogue, [WREN_LINES.intro]);
}
window.__game = game;

function frame(time) {
  const dt = Math.min(0.05, (time - lastTime) / 1000 || 0);
  lastTime = time;

  // Only use the hotspot once Wren has actually arrived there.
  if (pendingUse && walker.x === walker.targetX) finishPendingUse();
  updateWalker(walker, dt);

  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  drawScene(ctx, puzzle.stage, time);
  if (input.hovered && !pendingUse) drawHotspotGlow(ctx, input.hovered, time);
  drawCharacters(ctx, walker, time, dialogue.talking);
  if (input.hovered && !pendingUse) drawHoverLabel(ctx, input.hovered);
  drawDialogueBox(ctx, dialogue);
  drawInventory(ctx, inventory);

  // The win banner, once the music box plays.
  if (isFinished(puzzle)) {
    ctx.fillStyle = 'rgba(20,12,28,0.45)';
    ctx.fillRect(0, 180, VIEW_W, 90);
    ctx.fillStyle = '#f2c96b';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('The clock sings again!', VIEW_W / 2, 225);
    ctx.fillStyle = '#f7ead0';
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Press R to play again — thank you for playing.', VIEW_W / 2, 255);
    ctx.textAlign = 'left';
  }

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
