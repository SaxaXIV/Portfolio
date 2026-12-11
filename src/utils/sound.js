/**
 * Subtle optional Web Audio synthesizer for card interactions.
 * Never auto-plays; fires only when the user enables the Sound toggle.
 */
let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(frequency, duration = 0.08, type = 'sine', gainPeak = 0.045, delay = 0) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

export function playUiTick(enabled) {
  if (!enabled) return;
  playTone(620, 0.045, 'triangle', 0.025);
}

export function playCardOpen(enabled) {
  if (!enabled) return;
  playTone(440, 0.08, 'sine', 0.035, 0);
  playTone(659.25, 0.11, 'sine', 0.03, 0.045);
}

export function playCardCollect(enabled) {
  if (!enabled) return;
  playTone(523.25, 0.09, 'triangle', 0.04, 0);
  playTone(783.99, 0.12, 'triangle', 0.035, 0.06);
  playTone(1046.5, 0.16, 'sine', 0.03, 0.12);
}

export function playGoldenUnlock(enabled) {
  if (!enabled) return;
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
    playTone(freq, 0.22, 'triangle', 0.04, idx * 0.075);
  });
}
