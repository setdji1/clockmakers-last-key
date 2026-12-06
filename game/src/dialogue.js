// Every line anyone says, and the dialogue box that shows it. Master Alden
// remembers the puzzle stage: his lines change as Wren makes progress, and
// he never repeats his opening once the story has moved on.
import { DIALOGUE_Y, DIALOGUE_H, PALETTE, STAGE } from './config.js';

export const ALDEN_LINES = {
  [STAGE.INTRO]: [
    'Master Alden: "The grandfather clock stopped at midnight, Wren. The town square bell rings at dawn — if our clock sleeps, the whole town wakes late."',
    'Master Alden: "My hands shake too much to wind it now. The brass key is in the desk drawer, where it always is. Go on — the workshop is yours tonight."',
  ],
  [STAGE.HAS_KEY]: [
    'Master Alden: "Ah, the key! You found it. Now — the clock, Wren. Turn it gently, the way I showed you. Listen for the click."',
  ],
  [STAGE.WOUND]: [
    'Master Alden: "It ticks! Oh, listen to it... But look — the drawer under the face sprang open. Something brass is in there. Take it."',
  ],
  [STAGE.HAS_GEAR]: [
    'Master Alden: "A gear from the old music box. It has waited twenty years for its tooth to come home. The box is on the shelf above the desk."',
  ],
  [STAGE.DONE]: [
    'Master Alden: "There it is... the song your grandmother used to hum while she wound the clocks. You did it, Wren. The workshop is warm again."',
  ],
};

export const WREN_LINES = {
  window: 'Wren: "Dusk already. The rooftops look like sleeping cats. Miso agrees — she has not moved in an hour."',
  bookshelf: 'Wren: "Every manual Master Alden ever owned. \'Clockmaking for the Patient\', \'Gears That Sing\'... I have read them all twice."',
  clockNoKey: 'Wren: "The grandfather clock, stopped at midnight. Its keyhole waits. The key must be somewhere in this room."',
  clockWithKey: 'Wren: "Key in, turn gently... click! It ticks again!"',
  clockWound: 'Wren: "Tick... tock... tick... tock. The clock lives. And what is this, in the little drawer below?"',
  clockDone: 'Wren: "The clock keeps perfect time now. Master Alden is already dozing to its ticking."',
  drawerEmpty: 'Wren: "The drawer is empty now. Just dust and one very old biscuit crumb."',
  drawerKey: 'Wren: "There it is — the brass key, warm from the lamplight. Got it!"',
  musicboxNoGear: 'Wren: "The music box. Its lid is shut tight and a gear tooth is missing inside. It has been silent for twenty years."',
  musicboxGear: 'Wren: "The gear fits! One turn of the little crank and..."',
  musicboxDone: 'Wren: "It plays! The whole workshop hums along."',
  note: 'Wren: "My note, in my own handwriting: \'Wind the clock before midnight. Key in the drawer. — W.\' Past-me is very helpful."',
  aldenBusy: 'Master Alden: "Yes, Wren? The clock, child. The clock."',
  useWrong: 'Wren: "That does not fit here. The story wants something else."',
  intro: 'Wren: "Right. One stopped clock, one brass key, one whole town counting on me. No pressure."',
  win: 'Wren: "The clock sings again — and so does the whole workshop. Thank you for playing!"',
};

export function createDialogue() {
  return {
    speaker: '',
    text: '',
    visible: false,
    queue: [],
    talking: false,
  };
}

// Show a line at once, or queue several lines to play in order.
export function say(dialogue, speaker, text) {
  dialogue.speaker = speaker;
  dialogue.text = text;
  dialogue.visible = true;
  dialogue.talking = speaker === 'Master Alden';
}

export function queueLines(dialogue, lines) {
  dialogue.queue = lines.slice();
  advanceDialogue(dialogue);
}

export function advanceDialogue(dialogue) {
  const next = dialogue.queue.shift();
  if (next === undefined) {
    dialogue.visible = false;
    dialogue.talking = false;
    return false;
  }
  const split = next.indexOf(': ');
  if (split > 0) {
    dialogue.speaker = next.slice(0, split);
    dialogue.text = next.slice(split + 2).replace(/^"|"$/g, '');
  } else {
    dialogue.speaker = '';
    dialogue.text = next;
  }
  dialogue.visible = true;
  dialogue.talking = dialogue.speaker === 'Master Alden';
  return true;
}

export function hideDialogue(dialogue) {
  dialogue.visible = false;
  dialogue.queue = [];
  dialogue.talking = false;
}

export function drawDialogueBox(ctx, dialogue) {
  if (!dialogue.visible) return;
  const x = 24;
  const y = DIALOGUE_Y;
  const w = 1280 - 48;
  const h = DIALOGUE_H;
  ctx.fillStyle = 'rgba(24,14,32,0.92)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker name tag.
  ctx.fillStyle = dialogue.speaker === 'Master Alden' ? PALETTE.aldenRobe : PALETTE.wrenCoat;
  ctx.beginPath();
  ctx.roundRect(x + 14, y - 14, 150, 26, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(dialogue.speaker, x + 26, y - 1);
  // The line itself, wrapped to two lines.
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '17px Georgia, serif';
  const words = dialogue.text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > w - 48 && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, x + 22, y + 34 + i * 24);
  });
  // "Click to continue" hint while more lines wait.
  if (dialogue.queue.length > 0) {
    ctx.fillStyle = PALETTE.brassLight;
    ctx.font = 'italic 13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click to continue ▸', x + w - 16, y + h - 12);
    ctx.textAlign = 'left';
  }
  ctx.textBaseline = 'alphabetic';
}
