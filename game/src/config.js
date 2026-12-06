// Shared constants for "The Clockmaker's Last Key": canvas size, palette and
// the geometry every other module reads. Nothing here draws or plays anything.
export const VIEW_W = 1280;
export const VIEW_H = 720;

// The dialogue box and the inventory strip sit at the bottom of the screen;
// the painted scene lives above them.
export const DIALOGUE_Y = 560;
export const DIALOGUE_H = 86;
export const INVENTORY_Y = 650;
export const INVENTORY_H = 68;

// Warm dusk-workshop palette, kept in one place so the art stays one voice.
export const PALETTE = {
  wallTop: '#3a2b4f',
  wallBottom: '#241a33',
  floorTop: '#6b4a2f',
  floorBottom: '#4a2f1d',
  woodDark: '#5a3a22',
  woodMid: '#7a5230',
  woodLight: '#9c6f3e',
  brass: '#d9a441',
  brassLight: '#f2c96b',
  brassDark: '#8a6420',
  glass: '#9fc3d8',
  duskSky: '#e8825a',
  duskSkyTop: '#7a4a8a',
  cream: '#f7ead0',
  ink: '#241a12',
  parchment: '#f3e2b8',
  wrenCoat: '#2e6b4f',
  wrenScarf: '#c0392b',
  wrenSkin: '#f0c8a0',
  wrenHair: '#4a2f1d',
  aldenRobe: '#5b4a8a',
  aldenBeard: '#e8e0d0',
  glow: '#ffd97a',
};

// Puzzle stages, in story order. The NPC remembers the stage, and the
// dialogue, the hotspots and the ending all read it.
export const STAGE = {
  INTRO: 0, // Wren has just walked in; the clock has stopped.
  HAS_KEY: 1, // The brass key is in the inventory.
  WOUND: 2, // The grandfather clock ticks again; the gear is found.
  HAS_GEAR: 3, // The brass gear is in the inventory.
  DONE: 4, // The music box plays; the workshop is warm again.
};

export const STAGE_NAMES = ['intro', 'has-key', 'wound', 'has-gear', 'done'];
