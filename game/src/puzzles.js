// The puzzle state machine: the story's three steps, in order, each solved
// from what the story told you — never by combining everything with
// everything. Each step returns the lines the game should say.
import { STAGE, STAGE_NAMES } from './config.js';
import { ALDEN_LINES, WREN_LINES } from './dialogue.js';
import { ITEMS, addItem, hasItem } from './inventory.js';

export function createPuzzleState() {
  return { stage: STAGE.INTRO };
}

export function stageName(state) {
  return STAGE_NAMES[state.stage];
}

// What happens when Wren reaches a hotspot and uses it. The caller walks
// Wren there first, then calls this; `usedItem` is the selected inventory
// item's id, or null for a plain click.
export function useHotspot(state, inventory, hotspotId, usedItem, sounds) {
  const stage = state.stage;
  const lines = [];

  if (hotspotId === 'drawer') {
    if (stage === STAGE.INTRO) {
      state.stage = STAGE.HAS_KEY;
      addItem(inventory, ITEMS.KEY);
      sounds.playClick();
      lines.push(WREN_LINES.drawerKey);
      return { lines, stage: state.stage, pickedUp: 'key' };
    }
    lines.push(WREN_LINES.drawerEmpty);
    return { lines, stage: state.stage };
  }

  if (hotspotId === 'clock') {
    if (stage === STAGE.INTRO) {
      lines.push(WREN_LINES.clockNoKey);
      return { lines, stage: state.stage };
    }
    if (stage === STAGE.HAS_KEY) {
      if (usedItem === 'key' || usedItem === null) {
        state.stage = STAGE.WOUND;
        sounds.playChime();
        sounds.startTicking();
        lines.push(WREN_LINES.clockWithKey, WREN_LINES.clockWound);
        return { lines, stage: state.stage, wound: true };
      }
      lines.push(WREN_LINES.useWrong);
      return { lines, stage: state.stage };
    }
    if (stage === STAGE.WOUND) {
      state.stage = STAGE.HAS_GEAR;
      addItem(inventory, ITEMS.GEAR);
      sounds.playClick();
      lines.push('Wren: "A brass gear, hidden in the clock\'s little drawer all along. It even has the music box\'s mark on it."');
      return { lines, stage: state.stage, pickedUp: 'gear' };
    }
    lines.push(WREN_LINES.clockDone);
    return { lines, stage: state.stage };
  }

  if (hotspotId === 'musicbox') {
    if (stage < STAGE.HAS_GEAR) {
      lines.push(WREN_LINES.musicboxNoGear);
      return { lines, stage: state.stage };
    }
    if (stage === STAGE.HAS_GEAR) {
      if (usedItem === 'gear' || usedItem === null) {
        state.stage = STAGE.DONE;
        sounds.playMelody();
        sounds.stopTicking();
        lines.push(WREN_LINES.musicboxGear, WREN_LINES.win);
        return { lines, stage: state.stage, won: true };
      }
      lines.push(WREN_LINES.useWrong);
      return { lines, stage: state.stage };
    }
    lines.push(WREN_LINES.musicboxDone);
    return { lines, stage: state.stage };
  }

  if (hotspotId === 'alden') {
    lines.push(...ALDEN_LINES[stage]);
    return { lines, stage: state.stage };
  }

  if (hotspotId === 'window') {
    lines.push(WREN_LINES.window);
    return { lines, stage: state.stage };
  }

  if (hotspotId === 'bookshelf') {
    lines.push(WREN_LINES.bookshelf);
    return { lines, stage: state.stage };
  }

  if (hotspotId === 'note') {
    lines.push(WREN_LINES.note);
    return { lines, stage: state.stage };
  }

  return { lines, stage: state.stage };
}

// The hint the game shows when the player seems stuck: one gentle nudge
// for the current stage, never the whole answer.
export function hintForStage(state) {
  switch (state.stage) {
    case STAGE.INTRO:
      return 'Hint: something glints in the desk drawer.';
    case STAGE.HAS_KEY:
      return 'Hint: the grandfather clock is waiting for its key.';
    case STAGE.WOUND:
      return 'Hint: the clock hid a little drawer — look below its face.';
    case STAGE.HAS_GEAR:
      return 'Hint: the music box on the shelf is missing exactly one gear.';
    default:
      return 'The workshop is warm again. Click around, or press R to play again.';
  }
}

export function isFinished(state) {
  return state.stage === STAGE.DONE;
}

export function hasKeyItem(inventory) {
  return hasItem(inventory, 'key');
}
