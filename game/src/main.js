// Vowel Vault — the game itself: one vault, six words, five vowel keys.
// The player restores each word's stolen vowels in order, left to right.
// A right vowel opens its lock; a wrong one trips the alarm and costs a key.
'use strict';

const ROUNDS_PER_GAME = 6;
const ROUND_SECONDS = 45;
const KEYS_PER_ROUND = 3;

const Vault = {
  screen: 'how',
  deck: [],
  roundIndex: 0,
  word: '',
  hint: '',
  vowelAt: [],
  fillAt: 0,
  keys: KEYS_PER_ROUND,
  timeLeft: ROUND_SECONDS,
  timerId: null,
  advanceId: null,
  bannerShown: false,
  score: 0,
  streak: 0,
  bestStreak: 0,
  cracked: 0,
  alarms: 0,
  results: [],
  lastTickSecond: -1,

  el(id) { return document.getElementById(id); },

  show(name) {
    this.screen = name;
    this.el('screen-how').classList.toggle('hidden', name !== 'how');
    this.el('screen-game').classList.toggle('hidden', name !== 'game');
    this.el('screen-end').classList.toggle('hidden', name !== 'end');
  },

  setHud() {
    this.el('hud-score').textContent = this.score;
    this.el('hud-streak').textContent = this.streak;
    this.el('hud-round').textContent = (Math.min(this.roundIndex + 1, ROUNDS_PER_GAME)) + '/' + ROUNDS_PER_GAME;
  },

  setTimerBar() {
    const bar = this.el('timer-bar');
    const pct = Math.max(0, (this.timeLeft / ROUND_SECONDS) * 100);
    bar.style.width = pct + '%';
    bar.classList.toggle('low', this.timeLeft <= 10);
  },

  feedback(text, kind) {
    const f = this.el('feedback');
    f.textContent = text;
    f.className = 'feedback' + (kind ? ' ' + kind : '');
  },

  buildSlots() {
    const row = this.el('word-row');
    row.innerHTML = '';
    for (let i = 0; i < this.word.length; i++) {
      const ch = this.word[i];
      const slot = document.createElement('div');
      const isVowel = VOWELS.indexOf(ch) >= 0;
      const pos = this.vowelAt.indexOf(i);
      if (!isVowel) {
        slot.className = 'slot consonant';
        slot.textContent = ch;
      } else if (pos < this.fillAt) {
        slot.className = 'slot open';
        slot.textContent = ch;
      } else {
        slot.className = 'slot lock' + (pos === this.fillAt ? ' next' : '');
        slot.textContent = '?';
      }
      slot.id = 'slot-' + i;
      row.appendChild(slot);
    }
  },

  buildTiles() {
    const box = this.el('tiles');
    box.innerHTML = '';
    VOWELS.forEach((v) => {
      const b = document.createElement('button');
      b.className = 'tile';
      b.textContent = v;
      b.id = 'tile-' + v;
      b.addEventListener('click', () => this.guess(v));
      box.appendChild(b);
    });
  },

  buildKeys() {
    const row = this.el('keys-row');
    row.innerHTML = '';
    for (let i = 0; i < KEYS_PER_ROUND; i++) {
      const k = document.createElement('div');
      k.className = 'key' + (i < this.keys ? '' : ' lost');
      k.textContent = i < this.keys ? 'KEY' : 'LOST';
      row.appendChild(k);
    }
  },

  startGame() {
    this.deck = shuffledWords().slice(0, ROUNDS_PER_GAME);
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.cracked = 0;
    this.alarms = 0;
    this.results = [];
    this.roundIndex = 0;
    this.show('game');
    this.buildTiles();
    this.startRound();
  },

  startRound() {
    const pick = this.deck[this.roundIndex];
    this.word = pick.word;
    this.hint = pick.hint;
    this.vowelAt = [];
    for (let i = 0; i < this.word.length; i++) {
      if (VOWELS.indexOf(this.word[i]) >= 0) this.vowelAt.push(i);
    }
    this.fillAt = 0;
    this.keys = KEYS_PER_ROUND;
    this.timeLeft = ROUND_SECONDS;
    this.lastTickSecond = -1;
    this.bannerShown = false;
    this.el('round-banner').classList.add('hidden');
    this.el('hint-text').textContent = this.hint;
    this.buildSlots();
    this.buildKeys();
    this.setHud();
    this.setTimerBar();
    this.feedback('Put the vowels back, left to right.');
    this.stopTimer();
    this.timerId = setInterval(() => this.tick(), 100);
  },

  tick() {
    this.timeLeft = Math.max(0, this.timeLeft - 0.1);
    this.setTimerBar();
    const whole = Math.ceil(this.timeLeft);
    if (this.timeLeft <= 5 && whole !== this.lastTickSecond && this.timeLeft > 0) {
      this.lastTickSecond = whole;
      SoundFX.tick();
    }
    if (this.timeLeft <= 0) this.roundLost('Time ran out!');
  },

  stopTimer() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  },

  stopAdvance() {
    if (this.advanceId !== null) {
      clearTimeout(this.advanceId);
      this.advanceId = null;
    }
  },

  guess(vowel) {
    if (this.screen !== 'game' || this.bannerShown) return;
    if (this.fillAt >= this.vowelAt.length) return;
    const expected = this.word[this.vowelAt[this.fillAt]];
    const slot = this.el('slot-' + this.vowelAt[this.fillAt]);
    if (vowel === expected) {
      this.fillAt++;
      SoundFX.unlock();
      this.buildSlots();
      if (this.fillAt >= this.vowelAt.length) {
        this.feedback('Click! The last lock opens.', 'good');
        this.roundWon();
      } else {
        this.feedback('Click! "' + vowel + '" opens a lock. Next blank, please.', 'good');
      }
    } else {
      this.alarms++;
      this.keys--;
      this.score = Math.max(0, this.score - 10);
      SoundFX.alarm();
      this.buildKeys();
      this.setHud();
      this.feedback('Wrong vowel! The alarm screams. −10 points, one key gone.', 'bad');
      if (slot) {
        slot.classList.add('shake');
        setTimeout(() => slot.classList.remove('shake'), 350);
      }
      if (this.keys <= 0) this.roundLost('Out of keys!');
    }
  },

  roundWon() {
    this.stopTimer();
    const timeBonus = Math.round(this.timeLeft) * 2;
    const streakBonus = this.streak * 25;
    const points = 100 + timeBonus + streakBonus;
    this.score += points;
    this.streak++;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.cracked++;
    this.results.push({ word: this.word, cracked: true, points });
    this.setHud();
    SoundFX.win();
    const banner = this.el('round-banner');
    banner.className = 'round-banner';
    banner.textContent = 'VAULT CRACKED!  +' + points + '  (100 + ' + timeBonus + ' time + ' + streakBonus + ' streak)';
    banner.classList.remove('hidden');
    this.bannerShown = true;
    this.advanceId = setTimeout(() => this.nextRound(), 1900);
  },

  roundLost(reason) {
    if (this.bannerShown) return;
    this.stopTimer();
    this.streak = 0;
    this.results.push({ word: this.word, cracked: false, points: 0 });
    this.setHud();
    SoundFX.lose();
    const banner = this.el('round-banner');
    banner.className = 'round-banner fail';
    banner.textContent = 'THE VAULT STAYS SHUT — ' + reason + ' The word was ' + this.word + '.';
    banner.classList.remove('hidden');
    this.bannerShown = true;
    this.advanceId = setTimeout(() => this.nextRound(), 2400);
  },

  nextRound() {
    this.stopAdvance();
    this.roundIndex++;
    if (this.roundIndex >= ROUNDS_PER_GAME) this.endGame();
    else this.startRound();
  },

  endGame() {
    this.stopTimer();
    this.show('end');
    this.el('end-score').textContent = this.score;
    this.el('end-words').textContent = this.cracked + ' / ' + ROUNDS_PER_GAME;
    this.el('end-streak').textContent = this.bestStreak;
    this.el('end-alarms').textContent = this.alarms;
    const title = this.el('end-title');
    const sub = this.el('end-sub');
    if (this.cracked === ROUNDS_PER_GAME) {
      title.textContent = 'VAULT EMPTIED!';
      sub.textContent = 'Every word cracked. The vowels are home.';
      SoundFX.fanfare();
    } else if (this.cracked >= 3) {
      title.textContent = 'VAULT HALF OPEN';
      sub.textContent = 'A good haul — some words are still locked away.';
      SoundFX.win();
    } else {
      title.textContent = 'THE VAULT WINS';
      sub.textContent = 'The vowels are still behind steel. Try again, keymaster.';
      SoundFX.lose();
    }
    const list = this.el('end-list');
    list.innerHTML = '';
    this.results.forEach((r) => {
      const line = document.createElement('div');
      if (r.cracked) {
        line.innerHTML = '<b>✓ ' + r.word + '</b> — cracked, +' + r.points;
      } else {
        line.innerHTML = '<span class="miss">✗ ' + r.word + '</span> — still locked';
      }
      list.appendChild(line);
    });
  },

  onKey(e) {
    const key = (e.key || '').toUpperCase();
    if (key === 'M') {
      const muted = SoundFX.toggleMute();
      this.feedback(muted ? 'Sound off.' : 'Sound on.');
      return;
    }
    if (this.screen === 'how' && key === 'ENTER') { this.startGame(); return; }
    if (this.screen === 'end' && key === 'ENTER') { this.startGame(); return; }
    if (this.screen === 'game') {
      if (this.bannerShown && key === 'ENTER') { this.nextRound(); return; }
      if (VOWELS.indexOf(key) >= 0 && key.length === 1) this.guess(key);
    }
  },

  init() {
    this.el('btn-start').addEventListener('click', () => this.startGame());
    this.el('btn-again').addEventListener('click', () => this.startGame());
    document.addEventListener('keydown', (e) => this.onKey(e));
    this.setHud();
    this.setTimerBar();
    // Test hook: the play-test driver reads state and drives guesses through it.
    window.__vault = {
      state: () => ({
        screen: Vault.screen,
        round: Vault.roundIndex + 1,
        word: Vault.word,
        hint: Vault.hint,
        fillAt: Vault.fillAt,
        vowelAt: Vault.vowelAt.slice(),
        keys: Vault.keys,
        timeLeft: Vault.timeLeft,
        score: Vault.score,
        streak: Vault.streak,
        cracked: Vault.cracked,
        bannerShown: Vault.bannerShown,
      }),
      start: () => Vault.startGame(),
      guess: (v) => Vault.guess(v),
      next: () => Vault.nextRound(),
    };
  },
};

document.addEventListener('DOMContentLoaded', () => Vault.init());
