// Friendly English Text-to-Speech helper for young learners (ages 4–6)

let cachedVoice: SpeechSynthesisVoice | null = null;
let activeUtteranceId = 0;

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function pickBestEnglishVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferredNames = [
    'Samantha',
    'Google US English',
    'Microsoft Aria',
    'Microsoft Jenny',
    'Karen',
    'Moira',
    'Tessa',
    'Zira',
    'Allison',
    'Ava',
  ];

  for (const name of preferredNames) {
    const match = voices.find(
      (v) => v.lang.toLowerCase().startsWith('en') && v.name.includes(name),
    );
    if (match) return match;
  }

  // Fallback to en-US first, then any English voice
  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en-')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    null
  );
}

// Preload voices when available in browsers that populate them asynchronously
if (isSpeechSupported()) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = pickBestEnglishVoice();
  };
}

export function stopSpeech(): void {
  if (!isSpeechSupported()) return;
  activeUtteranceId += 1;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech cancellation edge cases
  }
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

export function speakEnglish(
  text: string,
  enabled: boolean,
  options: SpeakOptions = {},
): void {
  if (!enabled || !isSpeechSupported() || !text.trim()) {
    options.onEnd?.();
    return;
  }

  stopSpeech();
  const currentId = activeUtteranceId;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = options.rate ?? 0.88; // Slightly slower for young English learners
  utterance.pitch = options.pitch ?? 1.06; // Warm, friendly tone

  if (!cachedVoice) {
    cachedVoice = pickBestEnglishVoice();
  }
  if (cachedVoice) {
    utterance.voice = cachedVoice;
  }

  utterance.onstart = () => {
    if (currentId === activeUtteranceId) {
      options.onStart?.();
    }
  };
  utterance.onend = () => {
    if (currentId === activeUtteranceId) {
      options.onEnd?.();
    }
  };
  utterance.onerror = () => {
    if (currentId === activeUtteranceId) {
      options.onEnd?.();
    }
  };

  try {
    window.speechSynthesis.speak(utterance);
  } catch {
    options.onEnd?.();
  }
}
