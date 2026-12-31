// Gentle, cheerful Web Audio API sound effects tailored for young children

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  startTime: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.16,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.03);
}

export function playTapSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(ctx, 523.25, now, 0.09, 'sine', 0.1);
}

export function playStartSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Bright ascending welcome triad
  playTone(ctx, 392.0, now, 0.14, 'triangle', 0.14); // G4
  playTone(ctx, 523.25, now + 0.09, 0.14, 'triangle', 0.15); // C5
  playTone(ctx, 659.25, now + 0.18, 0.28, 'triangle', 0.16); // E5
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Cheerful marimba/bell chime arpeggio
  playTone(ctx, 523.25, now, 0.16, 'triangle', 0.16); // C5
  playTone(ctx, 659.25, now + 0.08, 0.16, 'triangle', 0.16); // E5
  playTone(ctx, 783.99, now + 0.16, 0.18, 'triangle', 0.17); // G5
  playTone(ctx, 1046.5, now + 0.25, 0.42, 'sine', 0.18); // C6 sparkle
  playTone(ctx, 1318.5, now + 0.31, 0.36, 'sine', 0.09); // E6 shimmer
}

export function playTryAgainSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Warm, gentle encouraging two-note wooden boop
  playTone(ctx, 392.0, now, 0.18, 'sine', 0.12); // G4
  playTone(ctx, 349.23, now + 0.15, 0.26, 'sine', 0.11); // F4
}

export function playFanfareSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Happy graduation/celebration melody
  const notes = [
    { freq: 523.25, t: 0.0, dur: 0.16 }, // C5
    { freq: 659.25, t: 0.12, dur: 0.16 }, // E5
    { freq: 783.99, t: 0.24, dur: 0.16 }, // G5
    { freq: 659.25, t: 0.38, dur: 0.14 }, // E5
    { freq: 1046.5, t: 0.5, dur: 0.55 }, // C6
  ];
  notes.forEach(({ freq, t, dur }) => {
    playTone(ctx, freq, now + t, dur, 'triangle', 0.15);
  });
  // Soft harmony bell
  playTone(ctx, 783.99, now + 0.5, 0.55, 'sine', 0.08);
  playTone(ctx, 523.25, now + 0.5, 0.55, 'sine', 0.08);
}
