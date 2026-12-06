// Mouse and keyboard: turn pointer positions into scene coordinates,
// track the hovered hotspot, cycle hotspots with Tab, pick inventory with
// number keys, and hand completed clicks to the game.
import { VIEW_W, VIEW_H } from './config.js';
import { hotspotAt } from './hotspots.js';
import { inventorySlotAt } from './inventory.js';

export function createInput(canvas, handlers) {
  const state = {
    mouseX: -1,
    mouseY: -1,
    hovered: null,
    hoveredItem: null,
    focusedIndex: -1,
  };

  function toScene(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * VIEW_W,
      y: ((clientY - rect.top) / rect.height) * VIEW_H,
    };
  }

  function updateHover(clientX, clientY) {
    const p = toScene(clientX, clientY);
    state.mouseX = p.x;
    state.mouseY = p.y;
    state.hovered = hotspotAt(handlers.hotspots(), p.x, p.y);
    state.hoveredItem = inventorySlotAt(handlers.inventory(), p.x, p.y);
    const cursor = state.hoveredItem
      ? 'pointer'
      : state.hovered
        ? 'pointer'
        : 'default';
    canvas.style.cursor = cursor;
    return state.hovered;
  }

  canvas.addEventListener('pointermove', (event) => {
    updateHover(event.clientX, event.clientY);
  });

  canvas.addEventListener('pointerdown', (event) => {
    handlers.onUnlockAudio();
    const p = toScene(event.clientX, event.clientY);
    const item = inventorySlotAt(handlers.inventory(), p.x, p.y);
    if (item) {
      handlers.onSelectItem(item.id);
      return;
    }
    const hotspot = hotspotAt(handlers.hotspots(), p.x, p.y);
    if (hotspot) {
      handlers.onHotspot(hotspot);
      return;
    }
    handlers.onWalkTo(p.x);
  });

  window.addEventListener('keydown', (event) => {
    handlers.onUnlockAudio();
    if (event.key === 'Tab') {
      event.preventDefault();
      const list = handlers.hotspots();
      const dir = event.shiftKey ? -1 : 1;
      state.focusedIndex = (state.focusedIndex + dir + list.length) % list.length;
      state.hovered = list[state.focusedIndex];
      handlers.onFocusHotspot(state.hovered);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      if (state.hovered) {
        event.preventDefault();
        handlers.onHotspot(state.hovered);
      }
      return;
    }
    if (event.key === 'Escape') {
      handlers.onDeselect();
      return;
    }
    if (event.key >= '1' && event.key <= '9') {
      const items = handlers.inventory().items;
      const item = items[Number(event.key) - 1];
      if (item) handlers.onSelectItem(item.id);
      return;
    }
    if (event.key === 'm' || event.key === 'M') {
      handlers.onToggleMute();
      return;
    }
    if (event.key === 'h' || event.key === 'H') {
      handlers.onHint();
      return;
    }
    if (event.key === 'r' || event.key === 'R') {
      handlers.onRestart();
    }
  });

  return state;
}
