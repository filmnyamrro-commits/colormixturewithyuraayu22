import { useEffect, useState } from 'react';
import { Award, CheckCircle2, ClipboardList, RotateCcw, Star, UserRound, Volume2, XCircle } from 'lucide-react';
import { calculateGradeResult } from '../data/questions';
import { ConfettiShower } from './CelebrationEffects';
import { isSpeechSupported, speakEnglish, stopSpeech } from '../utils/speech';

const TROPHY_URL = '/src/assets/images/champion_star_trophy_1798721357773.jpg';

interface ResultScreenProps {
  playerName: string;
  correctCount: number;
  totalQuestions: number;
  voiceEnabled: boolean;
  onPlayAgain: () => void;
  onChangePlayer: () => void;
  onReviewAnswers: () => void;
}

export function ResultScreen({
  playerName,
  correctCount,
  totalQuestions,
  voiceEnabled,
  onPlayAgain,
  onChangePlayer,
  onReviewAnswers,
}: ResultScreenProps) {
  const [trophyFailed, setTrophyFailed] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechReady = isSpeechSupported();
  const incorrectCount = totalQuestions - correctCount;
  const result = calculateGradeResult(correctCount, totalQuestions);
  const spokenGrade = result.grade.replace('+', ' plus').replace('-', ' minus');
  const resultSpeechText = `Congratulations, ${playerName}! You have completed your Color Mixing Adventure! You got ${correctCount} out of ${totalQuestions} correct. Your score is ${result.score} out of 100. Grade ${spokenGrade}. ${result.remark}`;

  useEffect(() => {
    if (!voiceEnabled || !speechReady) return;
    const timer = window.setTimeout(() => {
      speakEnglish(resultSpeechText, true, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    }, 650);
    return () => {
      window.clearTimeout(timer);
      stopSpeech();
    };
  }, [voiceEnabled, speechReady, resultSpeechText]);

  function handleListenResult() {
    speakEnglish(resultSpeechText, true, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 relative">
      <ConfettiShower />

      <main className="w-full max-w-3xl bg-white/95 backdrop-blur-sm rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_24px_60px_rgba(30,64,175,0.14)] border border-white p-6 sm:p-10 text-center animate-pop-in relative z-10">
        {/* Trophy illustration */}
        <div className="mx-auto w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center animate-float-gentle">
          {!trophyFailed ? (
            <img
              src={TROPHY_URL}
              alt="Smiling golden star trophy cup with rainbow ribbon"
              referrerPolicy="no-referrer"
              onError={() => setTrophyFailed(true)}
              className="w-full h-full object-contain mix-blend-multiply select-none"
            />
          ) : (
            <div className="w-32 h-32 rounded-3xl bg-amber-100 flex items-center justify-center text-amber-500">
              <Award size={72} strokeWidth={2} />
            </div>
          )}
        </div>

        {/* Congratulations Heading */}
        <h1 className="font-display mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
          CONGRATULATIONS, <span className="text-sky-600">{playerName.toUpperCase()}!</span>
        </h1>

        <p className="mt-2.5 text-lg sm:text-xl font-bold text-slate-600">
          You have completed your Color Mixing Adventure!
        </p>

        {speechReady && (
          <button
            type="button"
            onClick={handleListenResult}
            className={`mt-4 inline-flex items-center gap-2 min-h-[46px] px-5 rounded-2xl font-display text-base sm:text-lg font-bold shadow-[0_4px_0_#0284C7] active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
              isSpeaking
                ? 'bg-sky-600 text-white scale-105'
                : 'bg-sky-500 hover:bg-sky-600 text-white'
            }`}
          >
            <Volume2 size={20} strokeWidth={2.5} />
            <span>{isSpeaking ? 'Speaking...' : 'Listen to Result'}</span>
          </button>
        )}

        {/* Big Score & Grade Showcase */}
        <div
          className="mt-7 rounded-3xl border-2 px-6 py-6 sm:py-7 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10"
          style={{
            backgroundColor: result.accentBg,
            borderColor: result.accentHex,
          }}
        >
          <div className="flex flex-col items-center">
            <span className="text-sm font-extrabold uppercase tracking-wider text-slate-600">
              Final Grade
            </span>
            <span
              className="font-display text-6xl sm:text-7xl font-bold leading-none mt-1 tabular-nums"
              style={{ color: result.accentHex }}
            >
              {result.grade}
            </span>
          </div>

          <div className="hidden sm:block w-px h-20 bg-slate-300/70" aria-hidden="true" />

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl font-bold text-slate-900 tabular-nums">
                {result.score}
              </span>
              <span className="font-display text-2xl font-bold text-slate-500 tabular-nums">
                / 100
              </span>
            </div>
            <p className="font-display text-xl sm:text-2xl font-bold text-slate-800 mt-1 max-w-sm leading-snug">
              {result.remark}
            </p>
          </div>
        </div>

        {/* Clean stats summary */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-3 py-4 flex flex-col items-center gap-1">
            <CheckCircle2 size={24} className="text-emerald-600" />
            <span className="font-display text-3xl font-bold text-emerald-800 tabular-nums">
              {correctCount}
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-emerald-700">Correct</span>
          </div>

          <div className="rounded-2xl bg-rose-50 border border-rose-200 px-3 py-4 flex flex-col items-center gap-1">
            <XCircle size={24} className="text-rose-500" />
            <span className="font-display text-3xl font-bold text-rose-700 tabular-nums">
              {incorrectCount}
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-rose-600">Incorrect</span>
          </div>

          <div className="rounded-2xl bg-sky-50 border border-sky-200 px-3 py-4 flex flex-col items-center gap-1">
            <Star size={24} fill="#FACC15" color="#0284C7" strokeWidth={2} />
            <span className="font-display text-3xl font-bold text-sky-800 tabular-nums">
              {result.percentage}%
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-sky-700">Percentage</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="min-h-[64px] px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-lg sm:text-xl font-bold shadow-[0_5px_0_#047857] active:translate-y-1 transition-all flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          >
            <RotateCcw size={22} strokeWidth={2.5} />
            <span>PLAY AGAIN</span>
          </button>

          <button
            type="button"
            onClick={onReviewAnswers}
            className="min-h-[64px] px-5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display text-lg sm:text-xl font-bold shadow-[0_5px_0_#D97706] active:translate-y-1 transition-all flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
          >
            <ClipboardList size={22} strokeWidth={2.5} />
            <span>REVIEW ANSWERS</span>
          </button>

          <button
            type="button"
            onClick={onChangePlayer}
            className="min-h-[64px] px-5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-display text-lg sm:text-xl font-bold shadow-[0_5px_0_#0369A1] active:translate-y-1 transition-all flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <UserRound size={22} strokeWidth={2.5} />
            <span>CHANGE PLAYER</span>
          </button>
        </div>
      </main>
    </div>
  );
}
