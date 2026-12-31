import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { AnsweredRecord } from '../data/questions';
import { ColorSwatchDot } from './PaintSplash';
import { isSpeechSupported, speakEnglish, stopSpeech } from '../utils/speech';

type ReviewFilter = 'all' | 'correct' | 'incorrect';

interface ReviewScreenProps {
  playerName: string;
  history: AnsweredRecord[];
  onBackToResults: () => void;
  onPlayAgain: () => void;
}

export function ReviewScreen({
  playerName,
  history,
  onBackToResults,
  onPlayAgain,
}: ReviewScreenProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const speechReady = isSpeechSupported();

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  function handleSpeakRecord(record: AnsweredRecord) {
    const baseText = `${record.question.color1} plus ${record.question.color2} equals ${record.question.correctAnswer}.`;
    const fullText = record.isCorrect
      ? `${baseText} Great job!`
      : `${baseText} You picked ${record.selectedAnswer}.`;
    speakEnglish(fullText, true, {
      onStart: () => setSpeakingId(record.question.id),
      onEnd: () => setSpeakingId((prev) => (prev === record.question.id ? null : prev)),
    });
  }

  const correctCount = history.filter((item) => item.isCorrect).length;
  const incorrectCount = history.length - correctCount;

  const filteredHistory = history.filter((item) => {
    if (filter === 'correct') return item.isCorrect;
    if (filter === 'incorrect') return !item.isCorrect;
    return true;
  });

  return (
    <div className="min-h-screen w-full flex flex-col items-center px-3 py-5 sm:px-6 sm:py-8">
      <div className="w-full max-w-4xl flex flex-col gap-5 animate-pop-in">
        {/* Top bar */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-[0_10px_30px_rgba(15,23,42,0.08)] border border-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {playerName}'s Color Review
            </h1>
            <p className="text-base font-semibold text-slate-600 mt-0.5 tabular-nums">
              {correctCount} right · {incorrectCount} to practice · {history.length} total
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackToResults}
              className="min-h-[50px] px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display text-base sm:text-lg font-bold flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            >
              <ArrowLeft size={20} strokeWidth={2.5} />
              <span>Results</span>
            </button>
            <button
              type="button"
              onClick={onPlayAgain}
              className="min-h-[50px] px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-base sm:text-lg font-bold shadow-[0_4px_0_#047857] active:translate-y-0.5 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
            >
              <RotateCcw size={18} strokeWidth={2.5} />
              <span>PLAY AGAIN</span>
            </button>
          </div>
        </div>

        {/* Interactive filter segmented buttons */}
        <div
          className="inline-flex self-start items-center gap-1 p-1.5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm"
          role="tablist"
          aria-label="Filter answers"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl font-display text-sm sm:text-base font-bold transition-colors whitespace-nowrap cursor-pointer ${
              filter === 'all'
                ? 'bg-sky-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All ({history.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'correct'}
            onClick={() => setFilter('correct')}
            className={`px-4 py-2 rounded-xl font-display text-sm sm:text-base font-bold transition-colors whitespace-nowrap cursor-pointer ${
              filter === 'correct'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Correct ({correctCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'incorrect'}
            onClick={() => setFilter('incorrect')}
            className={`px-4 py-2 rounded-xl font-display text-sm sm:text-base font-bold transition-colors whitespace-nowrap cursor-pointer ${
              filter === 'incorrect'
                ? 'bg-rose-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Practice ({incorrectCount})
          </button>
        </div>

        {/* Questions List */}
        {filteredHistory.length === 0 ? (
          <div className="bg-white/92 rounded-3xl p-10 text-center border border-slate-200 shadow-sm">
            <p className="font-display text-2xl font-bold text-slate-800">
              {filter === 'incorrect'
                ? 'Wow! You got every single color right!'
                : 'No questions to show here yet.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredHistory.map((record) => {
              const originalIndex = history.indexOf(record) + 1;
              return (
                <article
                  key={record.question.id}
                  className={`rounded-3xl bg-white/95 p-5 border-2 shadow-sm flex flex-col gap-3.5 ${
                    record.isCorrect ? 'border-emerald-200' : 'border-rose-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-base font-bold text-slate-500 tabular-nums">
                      Question {originalIndex}
                    </span>

                    <div className="flex items-center gap-2.5">
                      {speechReady && (
                        <button
                          type="button"
                          onClick={() => handleSpeakRecord(record)}
                          aria-label={`Listen to Question ${originalIndex}`}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl font-display text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                            speakingId === record.question.id
                              ? 'bg-sky-500 text-white border-sky-600'
                              : 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100'
                          }`}
                        >
                          <Volume2 size={15} strokeWidth={2.5} />
                          <span>Listen</span>
                        </button>
                      )}

                      <span
                        className={`inline-flex items-center gap-1.5 font-display text-sm font-bold ${
                          record.isCorrect ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {record.isCorrect ? (
                          <>
                            <CheckCircle2 size={20} strokeWidth={2.5} />
                            <span>Right</span>
                          </>
                        ) : (
                          <>
                            <XCircle size={20} strokeWidth={2.5} />
                            <span>Let's learn</span>
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Color mixing equation */}
                  <div className="flex flex-wrap items-center gap-2 font-display text-lg font-bold text-slate-900">
                    <ColorSwatchDot colorName={record.question.color1} size="sm" />
                    <span>{record.question.color1}</span>
                    <span className="text-slate-400">+</span>
                    <ColorSwatchDot colorName={record.question.color2} size="sm" />
                    <span>{record.question.color2}</span>
                    <span className="text-slate-400">=</span>
                    <ColorSwatchDot colorName={record.question.correctAnswer} size="sm" />
                    <span className="text-emerald-700">{record.question.correctAnswer}</span>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex flex-col gap-1.5 text-sm sm:text-base font-bold">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Your answer:</span>
                      <span
                        className={`inline-flex items-center gap-2 ${
                          record.isCorrect ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        <ColorSwatchDot colorName={record.selectedAnswer} size="sm" />
                        <span>{record.selectedAnswer}</span>
                      </span>
                    </div>

                    {!record.isCorrect && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Right answer:</span>
                        <span className="inline-flex items-center gap-2 text-emerald-700">
                          <ColorSwatchDot colorName={record.question.correctAnswer} size="sm" />
                          <span>{record.question.correctAnswer}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
