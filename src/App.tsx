import { useState } from 'react';
import {
  generateShuffledQuestions,
  type AnsweredRecord,
  type ShuffledQuestion,
} from './data/questions';
import {
  playCorrectSound,
  playFanfareSound,
  playStartSound,
  playTapSound,
  playTryAgainSound,
} from './utils/sound';
import { stopSpeech } from './utils/speech';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { ResultScreen } from './components/ResultScreen';
import { ReviewScreen } from './components/ReviewScreen';

type GamePhase = 'start' | 'playing' | 'results' | 'review';

const BACKDROP_URL = '/src/assets/images/paint_splash_backdrop_1798721357828.jpg';
const PLAYER_STORAGE_KEY = 'color-mixing-adventure-player-name';
const VOICE_STORAGE_KEY = 'color-mixing-adventure-voice-enabled';

function getSavedVoicePreference(): boolean {
  try {
    const saved = window.localStorage.getItem(VOICE_STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
}

function getSavedPlayerName(): string {
  try {
    return window.localStorage.getItem(PLAYER_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function savePlayerName(name: string) {
  try {
    window.localStorage.setItem(PLAYER_STORAGE_KEY, name);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('start');
  const [playerName, setPlayerName] = useState<string>(() => getSavedPlayerName());
  const [questions, setQuestions] = useState<ShuffledQuestion[]>(() => generateShuffledQuestions());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [history, setHistory] = useState<AnsweredRecord[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => getSavedVoicePreference());
  const [backdropFailed, setBackdropFailed] = useState(false);

  const currentQuestion = questions[currentIndex];
  const correctCount = history.filter((item) => item.isCorrect).length;

  function handleToggleSound() {
    setSoundEnabled((prev) => !prev);
  }

  function handleToggleVoice() {
    setVoiceEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(VOICE_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (!next) stopSpeech();
      return next;
    });
  }

  function startNewSession(name: string) {
    const cleanName = name.trim();
    if (!cleanName) return;
    setPlayerName(cleanName);
    savePlayerName(cleanName);
    setQuestions(generateShuffledQuestions());
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setHistory([]);
    setPhase('playing');
    playStartSound(soundEnabled);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectAnswer(colorName: string) {
    // Prevent duplicate answers for the same question
    if (selectedAnswer !== null || !currentQuestion) return;

    const isCorrect = colorName === currentQuestion.correctAnswer;
    setSelectedAnswer(colorName);
    setHistory((prev) => [
      ...prev,
      {
        question: currentQuestion,
        selectedAnswer: colorName,
        isCorrect,
      },
    ]);

    if (isCorrect) {
      playCorrectSound(soundEnabled);
    } else {
      playTryAgainSound(soundEnabled);
    }
  }

  function handleNextQuestion() {
    if (selectedAnswer === null) return;
    stopSpeech();

    if (currentIndex + 1 >= questions.length) {
      setPhase('results');
      playFanfareSound(soundEnabled);
    } else {
      playTapSound(soundEnabled);
      setCurrentIndex((idx) => idx + 1);
      setSelectedAnswer(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePlayAgain() {
    stopSpeech();
    startNewSession(playerName);
  }

  function handleChangePlayer() {
    stopSpeech();
    playTapSound(soundEnabled);
    setPhase('start');
    setSelectedAnswer(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleReviewAnswers() {
    stopSpeech();
    playTapSound(soundEnabled);
    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBackToResults() {
    stopSpeech();
    playTapSound(soundEnabled);
    setPhase('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-sky-50 via-white to-amber-50">
      {/* Illustrated art studio frame backdrop with clean CSS fallback */}
      {!backdropFailed && (
        <img
          src={BACKDROP_URL}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="fixed inset-0 w-full h-full object-cover pointer-events-none select-none opacity-85"
        />
      )}
      <div
        className="fixed inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.18) 100%)',
        }}
      />

      <div className="relative z-10 min-h-screen w-full">
        {phase === 'start' && (
          <StartScreen
            initialName={playerName}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onToggleSound={handleToggleSound}
            onToggleVoice={handleToggleVoice}
            onStart={startNewSession}
          />
        )}

        {phase === 'playing' && currentQuestion && (
          <GameScreen
            playerName={playerName}
            question={currentQuestion}
            questionIndex={currentIndex}
            totalQuestions={questions.length}
            correctSoFar={correctCount}
            selectedAnswer={selectedAnswer}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onToggleSound={handleToggleSound}
            onToggleVoice={handleToggleVoice}
            onSelectAnswer={handleSelectAnswer}
            onNextQuestion={handleNextQuestion}
          />
        )}

        {phase === 'results' && (
          <ResultScreen
            playerName={playerName}
            correctCount={correctCount}
            totalQuestions={questions.length}
            voiceEnabled={voiceEnabled}
            onPlayAgain={handlePlayAgain}
            onChangePlayer={handleChangePlayer}
            onReviewAnswers={handleReviewAnswers}
          />
        )}

        {phase === 'review' && (
          <ReviewScreen
            playerName={playerName}
            history={history}
            onBackToResults={handleBackToResults}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </div>
    </div>
  );
}
