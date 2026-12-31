import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Equal,
  Heart,
  Mic,
  Plus,
  Star,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { COLOR_PALETTE, type ShuffledQuestion } from '../data/questions';
import { ColorSwatchDot, PaintSplash } from './PaintSplash';
import { StarBurst } from './CelebrationEffects';
import { isSpeechSupported, speakEnglish, stopSpeech } from '../utils/speech';

interface GameScreenProps {
  playerName: string;
  question: ShuffledQuestion;
  questionIndex: number;
  totalQuestions: number;
  correctSoFar: number;
  selectedAnswer: string | null;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onToggleSound: () => void;
  onToggleVoice: () => void;
  onSelectAnswer: (colorName: string) => void;
  onNextQuestion: () => void;
}

const OPTION_ACCENTS: Record<'A' | 'B' | 'C', { badgeBg: string; badgeText: string }> = {
  A: { badgeBg: 'bg-sky-500', badgeText: 'text-white' },
  B: { badgeBg: 'bg-amber-500', badgeText: 'text-white' },
  C: { badgeBg: 'bg-violet-500', badgeText: 'text-white' },
};

export function GameScreen({
  playerName,
  question,
  questionIndex,
  totalQuestions,
  correctSoFar,
  selectedAnswer,
  soundEnabled,
  voiceEnabled,
  onToggleSound,
  onToggleVoice,
  onSelectAnswer,
  onNextQuestion,
}: GameScreenProps) {
  const [speakingTag, setSpeakingTag] = useState<string | null>(null);
  const speechReady = isSpeechSupported();

  const isAnswered = selectedAnswer !== null;
  const isCorrect = isAnswered && selectedAnswer === question.correctAnswer;
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const progressPercent = ((questionIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100;

  const questionSpeechText = `${question.color1} plus ${question.color2}. What color will we get?`;
  const feedbackSpeechText = isCorrect
    ? `Amazing! You got it right! ${question.color1} plus ${question.color2} makes ${question.correctAnswer}!`
    : `Good try! Let's learn together! ${question.color1} plus ${question.color2} makes ${question.correctAnswer}!`;

  // Auto-read the question when moving to a new question
  useEffect(() => {
    if (!voiceEnabled || !speechReady || isAnswered) return;
    const timer = window.setTimeout(() => {
      speakEnglish(questionSpeechText, true, {
        onStart: () => setSpeakingTag('question'),
        onEnd: () => setSpeakingTag(null),
      });
    }, 320);

    return () => {
      window.clearTimeout(timer);
    };
  }, [question.id, voiceEnabled, speechReady, isAnswered, questionSpeechText]);

  // Auto-read the feedback after the player picks an answer
  useEffect(() => {
    if (!voiceEnabled || !speechReady || !isAnswered) return;
    const timer = window.setTimeout(() => {
      speakEnglish(feedbackSpeechText, true, {
        onStart: () => setSpeakingTag('feedback'),
        onEnd: () => setSpeakingTag(null),
      });
    }, 420);

    return () => {
      window.clearTimeout(timer);
    };
  }, [question.id, isAnswered, voiceEnabled, speechReady, feedbackSpeechText]);

  // Clean up speech when leaving the game screen
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  function speakPhrase(text: string, tag: string) {
    speakEnglish(text, true, {
      onStart: () => setSpeakingTag(tag),
      onEnd: () => setSpeakingTag((prev) => (prev === tag ? null : prev)),
    });
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center px-3 py-4 sm:px-6 sm:py-6">
      <div className="w-full max-w-4xl flex flex-col gap-4 sm:gap-5">
        {/* Clean compact game HUD */}
        <header className="w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-[0_8px_24px_rgba(15,23,42,0.08)] border border-white px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate max-w-[120px] sm:max-w-[240px]">
                {playerName}
              </span>
              <span className="text-slate-300 font-bold" aria-hidden="true">·</span>
              <span className="font-display text-base sm:text-lg font-semibold text-sky-700 whitespace-nowrap shrink-0 tabular-nums">
                Question {questionIndex + 1} of {totalQuestions}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <div
                className="flex items-center gap-1 text-amber-600 font-display font-bold text-lg tabular-nums mr-1"
                aria-label={`${correctSoFar} correct answers`}
              >
                <Star size={21} fill="#FACC15" color="#D97706" strokeWidth={2} />
                <span>{correctSoFar}</span>
              </div>

              {speechReady && (
                <button
                  type="button"
                  onClick={() => {
                    if (voiceEnabled) stopSpeech();
                    onToggleVoice();
                  }}
                  aria-label={voiceEnabled ? 'Turn auto English voice off' : 'Turn auto English voice on'}
                  title={voiceEnabled ? 'Auto Voice On' : 'Auto Voice Off'}
                  className={`h-11 px-3 rounded-2xl flex items-center gap-1.5 font-display text-sm font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 ${
                    voiceEnabled
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  <Mic size={19} />
                  <span className="hidden md:inline">{voiceEnabled ? 'Voice' : 'Muted'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'Turn sound effects off' : 'Turn sound effects on'}
                title={soundEnabled ? 'Sound Effects On' : 'Sound Effects Off'}
                className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-700 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
              >
                {soundEnabled ? <Volume2 size={21} /> : <VolumeX size={21} className="text-slate-400" />}
              </button>
            </div>
          </div>

          {/* Rainbow progress bar */}
          <div
            className="mt-3 h-4 w-full rounded-full bg-slate-100 overflow-hidden p-0.5"
            role="progressbar"
            aria-valuenow={Math.round(progressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progress: Question ${questionIndex + 1} of ${totalQuestions}`}
          >
            <div
              className="h-full rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${Math.max(4, progressPercent)}%`,
                background: 'linear-gradient(90deg, #F43F5E 0%, #F59E0B 32%, #10B981 66%, #3B82F6 100%)',
              }}
            />
          </div>
        </header>

        {/* Main Interactive Mixing Stage */}
        <main
          key={question.id}
          className="w-full bg-white/94 backdrop-blur-sm rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_20px_50px_rgba(30,64,175,0.10)] border border-white px-5 py-6 sm:px-10 sm:py-8 animate-pop-in"
        >
          {/* Paint splash mixing equation (tap any color to hear its English name!) */}
          <div className="relative flex flex-wrap items-center justify-center gap-3 sm:gap-5 md:gap-7 py-1">
            <button
              type="button"
              onClick={() => speakPhrase(question.color1, 'color1')}
              aria-label={`Hear color ${question.color1}`}
              title={`Tap to hear "${question.color1}"`}
              className={`rounded-3xl p-1 transition-transform active:scale-95 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                speakingTag === 'color1' ? 'scale-105' : ''
              }`}
            >
              <PaintSplash
                colorName={question.color1}
                size="lg"
                showFace
                label={question.color1}
                variant={0}
              />
            </button>

            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm border-2 border-amber-200 animate-pulse-plus shrink-0 -mt-7"
              aria-hidden="true"
            >
              <Plus size={30} strokeWidth={3.5} />
            </div>

            <button
              type="button"
              onClick={() => speakPhrase(question.color2, 'color2')}
              aria-label={`Hear color ${question.color2}`}
              title={`Tap to hear "${question.color2}"`}
              className={`rounded-3xl p-1 transition-transform active:scale-95 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                speakingTag === 'color2' ? 'scale-105' : ''
              }`}
            >
              <PaintSplash
                colorName={question.color2}
                size="lg"
                showFace
                label={question.color2}
                variant={1}
              />
            </button>

            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shadow-sm border-2 border-sky-200 shrink-0 -mt-7"
              aria-hidden="true"
            >
              <Equal size={28} strokeWidth={3.5} />
            </div>

            <div className="relative">
              {isAnswered && isCorrect && <StarBurst triggerKey={`burst-${question.id}`} />}
              {isAnswered ? (
                <button
                  type="button"
                  onClick={() => speakPhrase(question.correctAnswer, 'result')}
                  aria-label={`Hear color ${question.correctAnswer}`}
                  title={`Tap to hear "${question.correctAnswer}"`}
                  className="animate-splash-mix rounded-3xl p-1 transition-transform active:scale-95 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                >
                  <PaintSplash
                    colorName={question.correctAnswer}
                    size="lg"
                    showFace
                    label={question.correctAnswer}
                    variant={2}
                  />
                </button>
              ) : (
                <div className="p-1">
                  <PaintSplash
                    size="lg"
                    mystery
                    label="???"
                    variant={2}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Question Prompt + Listen button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-4 sm:mt-5 mb-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-center text-balance">
              What color will we get?
            </h1>
            {speechReady && (
              <button
                type="button"
                onClick={() => speakPhrase(questionSpeechText, 'question')}
                aria-label="Listen to the question in English"
                className={`inline-flex items-center gap-2 min-h-[48px] px-5 rounded-2xl font-display text-lg font-bold shadow-[0_4px_0_#0284C7] active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                  speakingTag === 'question'
                    ? 'bg-sky-600 text-white scale-105'
                    : 'bg-sky-500 hover:bg-sky-600 text-white'
                }`}
              >
                <Volume2 size={22} strokeWidth={2.5} />
                <span>{speakingTag === 'question' ? 'Speaking...' : 'Listen'}</span>
              </button>
            )}
          </div>

          {/* 3 Large, Colorful, Touch-Friendly Choice Cards with separate Listen icon */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {question.options.map((option) => {
              const colorMeta = COLOR_PALETTE[option.colorName];
              const isSelected = selectedAnswer === option.colorName;
              const isRightOption = option.colorName === question.correctAnswer;
              const accent = OPTION_ACCENTS[option.label];
              const isSpeakingOption = speakingTag === `opt-${option.label}`;

              let cardStateClass =
                'bg-white hover:bg-sky-50/60 border-slate-200 text-slate-900 hover:-translate-y-0.5';
              let bottomShadow = colorMeta?.border ?? '#CBD5E1';

              if (isAnswered) {
                if (isRightOption) {
                  cardStateClass =
                    'bg-emerald-50 border-emerald-500 text-emerald-950 scale-[1.02]';
                  bottomShadow = '#059669';
                } else if (isSelected && !isRightOption) {
                  cardStateClass =
                    'bg-rose-50 border-rose-400 text-rose-950 animate-wiggle-soft';
                  bottomShadow = '#E11D48';
                } else {
                  cardStateClass =
                    'bg-slate-50 border-slate-200 text-slate-400 opacity-65';
                  bottomShadow = '#CBD5E1';
                }
              }

              return (
                <div
                  key={option.label}
                  style={{
                    boxShadow: `0 6px 0 ${bottomShadow}, 0 10px 20px rgba(15,23,42,0.06)`,
                  }}
                  className={`relative rounded-3xl border-[3px] transition-all duration-150 ${cardStateClass}`}
                >
                  {/* Main answer selection button */}
                  <button
                    type="button"
                    disabled={isAnswered}
                    onClick={() => onSelectAnswer(option.colorName)}
                    className={`w-full min-h-[108px] sm:min-h-[148px] rounded-3xl px-4 py-4 sm:py-5 pr-16 sm:pr-4 flex sm:flex-col items-center sm:justify-center gap-4 sm:gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer active:translate-y-0.5'
                    }`}
                    aria-label={`${option.label}. ${option.colorName}`}
                  >
                    {/* Letter label badge */}
                    <span
                      className={`font-display w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 sm:absolute sm:top-3 sm:left-3 ${
                        isAnswered && isRightOption
                          ? 'bg-emerald-500 text-white'
                          : isAnswered && isSelected && !isRightOption
                            ? 'bg-rose-500 text-white'
                            : isAnswered
                              ? 'bg-slate-200 text-slate-500'
                              : `${accent.badgeBg} ${accent.badgeText}`
                      }`}
                    >
                      {option.label}
                    </span>

                    {/* Color swatch visual */}
                    <ColorSwatchDot colorName={option.colorName} size="lg" />

                    {/* Color name */}
                    <span className="font-display text-2xl sm:text-[26px] font-bold leading-tight text-left sm:text-center flex-1 sm:flex-none">
                      {option.colorName}
                    </span>

                    {/* Accessible status icon after answer */}
                    {isAnswered && isRightOption && (
                      <span
                        className="sm:absolute sm:bottom-3 sm:right-3 text-emerald-600 shrink-0"
                        aria-label="Correct answer"
                      >
                        <CheckCircle2 size={26} strokeWidth={2.5} />
                      </span>
                    )}
                    {isAnswered && isSelected && !isRightOption && (
                      <span
                        className="sm:absolute sm:bottom-3 sm:right-3 text-rose-500 shrink-0"
                        aria-label="Selected answer"
                      >
                        <XCircle size={26} strokeWidth={2.5} />
                      </span>
                    )}
                  </button>

                  {/* Independent English speaker button so kids can listen BEFORE choosing */}
                  {speechReady && (
                    <button
                      type="button"
                      onClick={() => speakPhrase(option.colorName, `opt-${option.label}`)}
                      aria-label={`Listen to ${option.colorName}`}
                      title={`Hear "${option.colorName}"`}
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center absolute top-1/2 -translate-y-1/2 right-3 sm:top-3 sm:translate-y-0 sm:right-3 transition-all active:scale-90 cursor-pointer border-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                        isSpeakingOption
                          ? 'bg-sky-500 text-white border-sky-600 scale-110'
                          : 'bg-white/95 text-sky-600 border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      <Volume2 size={20} strokeWidth={2.5} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Feedback Banner + Next Question Button */}
          {isAnswered && (
            <div
              className={`mt-7 rounded-3xl p-5 sm:p-6 border-2 flex flex-col md:flex-row items-center justify-between gap-5 animate-slide-up-fade ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-amber-50 border-amber-300'
              }`}
              role="status"
              aria-live="polite"
            >
              <div className="flex items-center gap-4 text-center md:text-left">
                {isCorrect ? (
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-emerald-200 flex items-center justify-center shrink-0 animate-bounce-star">
                    <Star size={36} fill="#FACC15" color="#D97706" strokeWidth={2} />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-200 flex items-center justify-center shrink-0">
                    <Heart size={32} fill="#FB7185" color="#E11D48" strokeWidth={2} />
                  </div>
                )}

                <div>
                  <h2
                    className={`font-display text-2xl sm:text-3xl font-bold leading-tight ${
                      isCorrect ? 'text-emerald-800' : 'text-amber-900'
                    }`}
                  >
                    {isCorrect
                      ? 'Amazing! You got it right!'
                      : "Good try! Let's learn together!"}
                  </h2>
                  <div className="mt-1.5 flex flex-wrap items-center justify-center md:justify-start gap-2 text-lg font-bold text-slate-700">
                    <span>
                      {question.color1} + {question.color2} ={' '}
                      <span className="text-slate-900 underline decoration-2 underline-offset-4 decoration-slate-400">
                        {question.correctAnswer}
                      </span>
                    </span>
                    <ColorSwatchDot colorName={question.correctAnswer} size="sm" />
                    {speechReady && (
                      <button
                        type="button"
                        onClick={() => speakPhrase(feedbackSpeechText, 'feedback')}
                        aria-label="Listen to feedback again"
                        className={`ml-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-sm font-display font-bold border transition-colors cursor-pointer ${
                          speakingTag === 'feedback'
                            ? 'bg-sky-500 text-white border-sky-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-sky-50 hover:text-sky-700'
                        }`}
                      >
                        <Volume2 size={16} strokeWidth={2.5} />
                        <span>Hear</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onNextQuestion}
                className={`w-full md:w-auto min-h-[66px] px-8 rounded-2xl font-display text-xl sm:text-2xl font-bold text-white flex items-center justify-center gap-3 transition-all active:translate-y-1 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 ${
                  isCorrect
                    ? 'bg-emerald-500 hover:bg-emerald-600 shadow-[0_5px_0_#047857] focus-visible:ring-emerald-300'
                    : 'bg-sky-500 hover:bg-sky-600 shadow-[0_5px_0_#0369A1] focus-visible:ring-sky-300'
                }`}
              >
                <span>{isLastQuestion ? 'SEE RESULTS' : 'NEXT QUESTION'}</span>
                <ArrowRight size={26} strokeWidth={3} />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
