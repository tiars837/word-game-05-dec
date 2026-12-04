// Vowel Vault — tiny WebAudio sound effects. No audio files, no network:
// every sound is a few oscillators built at play time.
'use strict';

const SoundFX = {
  ctx: null,
  muted: false,

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },

  tone(freq, startAt, dur, type, vol) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startAt);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + startAt);
    gain.gain.exponentialRampToValueAtTime(vol || 0.12, ctx.currentTime + startAt + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startAt + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + startAt);
    osc.stop(ctx.currentTime + startAt + dur + 0.05);
  },

  /** A lock clicks open: two rising notes. */
  unlock() { this.tone(660, 0, 0.12, 'sine', 0.14); this.tone(990, 0.09, 0.18, 'sine', 0.14); },

  /** A wrong vowel trips the alarm: a low buzz. */
  alarm() { this.tone(140, 0, 0.28, 'sawtooth', 0.10); this.tone(110, 0.05, 0.28, 'sawtooth', 0.10); },

  /** A word cracked: a short rising arpeggio. */
  win() {
    this.tone(523, 0, 0.14, 'triangle', 0.14);
    this.tone(659, 0.10, 0.14, 'triangle', 0.14);
    this.tone(784, 0.20, 0.22, 'triangle', 0.14);
  },

  /** A round lost: two falling notes. */
  lose() { this.tone(392, 0, 0.2, 'triangle', 0.12); this.tone(262, 0.16, 0.3, 'triangle', 0.12); },

  /** The vault empties: a little fanfare. */
  fanfare() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((n, i) => this.tone(n, i * 0.12, 0.22, 'triangle', 0.15));
  },

  /** A soft tick when the timer is nearly out. */
  tick() { this.tone(880, 0, 0.05, 'square', 0.05); },

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  },
};
