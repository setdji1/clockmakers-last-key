// Screenshot presets: the same states a player reaches by playing, set
// from the page's query string so the maker can photograph the game at its
// best. `?shot=start`, `?shot=mid` or `?shot=end` — nothing else changes.
import { STAGE } from './config.js';
import { ITEMS, addItem } from './inventory.js';
import { say, queueLines, ALDEN_LINES } from './dialogue.js';
import { WREN_HOME } from './character.js';

export function applyShotPreset(game, shot) {
  const { puzzle, inventory, dialogue, walker, sounds } = game;
  if (shot === 'start') {
    walker.x = WREN_HOME.x;
    queueLines(dialogue, ALDEN_LINES[STAGE.INTRO]);
    return 'start';
  }
  if (shot === 'mid') {
    puzzle.stage = STAGE.HAS_KEY;
    addItem(inventory, ITEMS.KEY);
    walker.x = 600;
    walker.targetX = 600;
    say(dialogue, 'Wren', 'Key in, turn gently... click! It ticks again!');
    return 'mid';
  }
  if (shot === 'end') {
    puzzle.stage = STAGE.DONE;
    addItem(inventory, ITEMS.KEY);
    addItem(inventory, ITEMS.GEAR);
    walker.x = 900;
    walker.targetX = 900;
    say(dialogue, 'Wren', 'The clock sings again — and so does the whole workshop. Thank you for playing!');
    return 'end';
  }
  return null;
}

// The list of shots the maker takes, in the order they are filed.
export const SHOTS = [
  { name: '1-start.jpg', query: '?shot=start' },
  { name: '2-play.jpg', query: '?shot=mid' },
  { name: '3-end.jpg', query: '?shot=end' },
];
