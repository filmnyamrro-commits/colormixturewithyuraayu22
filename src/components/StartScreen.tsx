import { useState, type FormEvent } from 'react';
import { Mic, Palette, Play, Volume2, VolumeX } from 'lucide-react';
import { playTapSound } from '../utils/sound';
import { isSpeechSupported, speakEnglish } from '../utils/speech';

const PALETTE_MASCOT_URL = '/src/assets/images/palette_mascot_1798721356080.jpg';

interface StartScreenProps {
  initialName: string;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onToggleSound: () => void;
  onToggleVoice: () => void;
  onStart: (playerName: string) => void;
}

export function StartScreen({
  initialName,
  soundEnabled,
  voiceEnabled,
  onToggleSound,
  onToggleVoice,
  onStart,
}: StartScreenProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [mascotFailed, setMascotFailed] = useState(false);
  const speechReady = isSpeechSupported();

  const trimmedName = name.trim();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!trimmedName) {
      setError('Please type your name first!');
      setShakeKey((k) => k + 1);
      playTapSound(soundEnabled);
      speakEnglish('Please type your name first!', voiceEnabled);
      return;
    }
    setError('');
    onStart(trimmedName);
  }

  function handleListenTitle() {
    speakEnglish("Color Mixing Adventure! Let's discover magical colors!", true);
  }

  function handleListenWelcome() {
    if (!trimmedName) return;
    speakEnglish(
      `Hello, ${trimmedName}! Are you ready to become a Color Mixing Champion?`,
      true,
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10 relative">
      {/* Audio toggles */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2">
        {speechReady && (
          <button
            type="button"
            onClick={onToggleVoice}
            aria-label={voiceEnabled ? 'Turn English voice off' : 'Turn English voice on'}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm shadow-[0_4px_14px_rgba(15,23,42,0.10)] border active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 ${
              voiceEnabled
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-white/95 text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Mic size={19} className={voiceEnabled ? 'text-emerald-600' : 'text-slate-400'} />
            <span className="hidden sm:inline">{voiceEnabled ? 'Voice On' : 'Voice Off'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Turn sound effects off' : 'Turn sound effects on'}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/95 text-slate-700 font-bold text-sm shadow-[0_4px_14px_rgba(15,23,42,0.10)] border border-slate-200 hover:bg-sky-50 hover:text-sky-700 active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
        >
          {soundEnabled ? <Volume2 size={20} className="text-sky-600" /> : <VolumeX size={20} className="text-slate-400" />}
          <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </div>

      <main className="w-full max-w-4xl bg-white/92 backdrop-blur-sm rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_20px_50px_rgba(30,64,175,0.12)] border border-white/80 p-6 sm:p-10 md:p-12 animate-pop-in">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Mascot illustration side */}
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 flex items-center justify-center">
              <div
                className="w-full h-full rounded-[2rem] bg-gradient-to-br from-amber-50/80 via-white to-sky-50/80 flex items-center justify-center p-3 animate-float-gentle"
              >
                {!mascotFailed ? (
                  <img
                    src={PALETTE_MASCOT_URL}
                    alt="Friendly smiling cartoon paint palette character holding a paintbrush"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotFailed(true)}
                    className="w-full h-full object-contain mix-blend-multiply select-none"
                  />
                ) : (
                  <div className="w-full h-full rounded-3xl bg-amber-100 flex flex-col items-center justify-center gap-3 p-6 text-amber-800">
                    <Palette size={88} strokeWidth={1.8} />
                    <span className="font-display text-lg font-bold text-center">Paint Buddy</span>
                  </div>
                )}
              </div>
            </div>

            {/* Playful paint color row */}
            <div className="flex items-center justify-center gap-3 mt-4" aria-hidden="true">
              {['#EF4444', '#F97316', '#FACC15', '#22C55E', '#3B82F6', '#9333EA'].map((hex) => (
                <span
                  key={hex}
                  className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-sm border-2 border-white"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          {/* Title & Name entry side */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-slate-900 text-balance">
              <span className="text-rose-500">Color</span>{' '}
              <span className="text-amber-500">Mixing</span>{' '}
              <span className="text-sky-600">Adventure!</span>
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <p className="text-lg sm:text-xl font-bold text-slate-600 max-w-md">
                Let's discover magical colors!
              </p>
              {speechReady && (
                <button
                  type="button"
                  onClick={handleListenTitle}
                  aria-label="Listen to title and subtitle in English"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 font-display text-sm font-bold transition-colors active:scale-95 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                >
                  <Volume2 size={18} strokeWidth={2.5} />
                  <span>Listen</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="w-full mt-7 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="player-name-input"
                  className="block font-display text-lg sm:text-xl font-semibold text-slate-800 mb-2.5"
                >
                  What is your name?
                </label>
                <input
                  id="player-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Type your name here..."
                  maxLength={28}
                  autoComplete="off"
                  autoFocus
                  key={shakeKey ? `shake-${shakeKey}` : 'input'}
                  className={`w-full h-16 px-5 rounded-2xl text-xl sm:text-2xl font-bold text-slate-900 placeholder:text-slate-400 bg-sky-50/70 border-2 transition-all focus:outline-none focus:bg-white focus:ring-4 focus:ring-sky-200 ${
                    error
                      ? 'border-rose-400 animate-wiggle-soft bg-rose-50/50'
                      : 'border-sky-200 focus:border-sky-500'
                  }`}
                />
                {error && (
                  <p className="mt-2 text-base font-bold text-rose-600" role="alert">
                    {error}
                  </p>
                )}
              </div>

              {/* Personalized welcome message shown as soon as the child types their name */}
              {trimmedName ? (
                <div
                  className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 px-5 py-4 text-left flex items-center justify-between gap-3 animate-slide-up-fade"
                  role="status"
                  aria-live="polite"
                >
                  <p className="font-display text-lg sm:text-xl font-semibold text-emerald-900 leading-snug">
                    Hello, <span className="text-emerald-700 font-bold">{trimmedName}</span>! Are you ready to become a Color Mixing Champion?
                  </p>
                  {speechReady && (
                    <button
                      type="button"
                      onClick={handleListenWelcome}
                      aria-label="Listen to welcome message"
                      className="w-12 h-12 rounded-2xl bg-white hover:bg-emerald-100 text-emerald-700 border-2 border-emerald-200 flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                    >
                      <Volume2 size={24} strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              ) : (
                <p className="text-base font-semibold text-slate-500">
                  20 fun questions · English voice · Happy sounds
                </p>
              )}

              <button
                type="submit"
                className="w-full h-[72px] rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-2xl sm:text-3xl font-bold tracking-wide shadow-[0_6px_0_#047857,0_12px_24px_rgba(16,185,129,0.28)] active:translate-y-1 active:shadow-[0_2px_0_#047857] transition-all flex items-center justify-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
              >
                <Play size={28} fill="currentColor" strokeWidth={1.5} />
                <span>LET'S PLAY!</span>
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
