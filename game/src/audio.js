// All sound in the game, made with the Web Audio API and no audio files:
// a soft tick, a warm chime, a click for the interface and the music-box
// melody that plays when the final puzzle is solved.
export function createSoundBank() {
  let context = null;
  let muted = false;
  let tickTimer = null;

  function ensureContext() {
    if (!context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
    }
    if (context.state === 'suspended') void context.resume();
    return context;
  }

  function tone(freq, startAt, duration, type, volume) {
    const ctx = ensureContext();
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + startAt);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + startAt + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startAt + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime + startAt);
    osc.stop(ctx.currentTime + startAt + duration + 0.05);
  }

  // A short wooden click for buttons, pickups and hotspot use.
  function playClick() {
    tone(660, 0, 0.09, 'triangle', 0.12);
    tone(330, 0, 0.07, 'sine', 0.08);
  }

  // One soft tick, like a clock hand moving.
  function playTick() {
    tone(1150, 0, 0.04, 'square', 0.03);
  }

  // A warm two-note chime when the grandfather clock is wound.
  function playChime() {
    tone(523.25, 0, 0.9, 'sine', 0.16);
    tone(783.99, 0.12, 1.1, 'sine', 0.14);
    tone(1046.5, 0.3, 1.4, 'sine', 0.12);
  }

  // The music-box melody: a slow waltz in C major, music-box bright.
  function playMelody() {
    const notes = [
      [523.25, 0.0], [659.25, 0.4], [783.99, 0.8], [1046.5, 1.2],
      [783.99, 1.6], [659.25, 2.0], [523.25, 2.4], [587.33, 2.8],
      [659.25, 3.2], [783.99, 3.6], [1046.5, 4.0], [1318.5, 4.4],
      [1046.5, 4.8], [783.99, 5.2], [659.25, 5.6], [523.25, 6.0],
    ];
    for (const [freq, at] of notes) {
      tone(freq, at, 0.7, 'sine', 0.14);
      tone(freq * 2, at, 0.4, 'sine', 0.04);
    }
  }

  // The grandfather clock ticks once a second while it runs.
  function startTicking() {
    if (tickTimer !== null) return;
    tickTimer = window.setInterval(playTick, 1000);
  }

  function stopTicking() {
    if (tickTimer !== null) {
      window.clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  function toggleMute() {
    muted = !muted;
    if (muted) stopTicking();
    return muted;
  }

  function isMuted() {
    return muted;
  }

  // Unlock audio on the first pointer or key press, as browsers require.
  function unlock() {
    ensureContext();
  }

  return { playClick, playTick, playChime, playMelody, startTicking, stopTicking, toggleMute, isMuted, unlock };
}
