import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  ChevronRight, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  Rocket, 
  Stars, 
  Map as MapIcon,
  RotateCcw,
  Home
} from 'lucide-react';
import { Exercise, Level, WordPair, ExerciseType } from './types';
import { LEVELS, VOCABULARY } from './constants';

// --- Utility for Speech Synthesis ---
const speak = (text: string) => {
  if (!window.speechSynthesis) return;
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = 'es-ES';
  window.speechSynthesis.speak(msg);
};

// --- Components ---

const ProgressBar = ({ current, total }: { current: number; total: number }) => (
  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
    <motion.div 
      className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
    />
  </div>
);

const LifeCounter = ({ lives }: { lives: number }) => (
  <div className="flex items-center gap-1 bg-gray-900/50 px-3 py-1 rounded-full border border-gray-700">
    <Heart className="w-5 h-5 text-red-500 fill-red-500" />
    <span className="font-bold text-white">{lives}</span>
  </div>
);

// Exercise Components
const MatchExercise = ({ onComplete }: { onComplete: (correct: boolean) => void }) => {
  const [pairs, setPairs] = useState<{ hy: string; es: string; id: string }[]>([]);
  const [selectedHy, setSelectedHy] = useState<string | null>(null);
  const [selectedEs, setSelectedEs] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [wrongSelection, setWrongSelection] = useState<{ hy: string; es: string } | null>(null);

  useEffect(() => {
    // Get 5 random pairs
    const shuffled = [...VOCABULARY].sort(() => 0.5 - Math.random()).slice(0, 5);
    setPairs(shuffled);
  }, []);

  const shuffledHy = useMemo(() => [...pairs].sort(() => 0.5 - Math.random()), [pairs]);
  const shuffledEs = useMemo(() => [...pairs].sort(() => 0.5 - Math.random()), [pairs]);

  useEffect(() => {
    if (selectedHy && selectedEs) {
      const pair = pairs.find(p => p.hy === selectedHy && p.es === selectedEs);
      if (pair) {
        setMatchedIds(prev => new Set(Array.from(prev).concat(pair.id)));
        setSelectedHy(null);
        setSelectedEs(null);
        speak(pair.es);
      } else {
        setWrongSelection({ hy: selectedHy, es: selectedEs });
        setTimeout(() => {
          setWrongSelection(null);
          setSelectedHy(null);
          setSelectedEs(null);
        }, 500);
      }
    }
  }, [selectedHy, selectedEs, pairs]);

  useEffect(() => {
    if (matchedIds.size === pairs.length && pairs.length > 0) {
      onComplete(true);
    }
  }, [matchedIds, pairs, onComplete]);

  return (
    <div className="grid grid-cols-2 gap-8 w-full max-w-md mx-auto">
      <div className="flex flex-col gap-3">
        {shuffledHy.map((p) => (
          <button
            key={`hy-${p.id}`}
            disabled={matchedIds.has(p.id)}
            onClick={() => setSelectedHy(p.hy)}
            className={`p-4 rounded-xl border-2 transition-all text-sm font-medium ${
              matchedIds.has(p.id) 
                ? 'opacity-0 pointer-events-none' 
                : selectedHy === p.hy 
                  ? 'border-blue-400 bg-blue-900/50 text-white'
                  : 'border-gray-700 bg-gray-800/50 text-gray-300 hover:border-gray-500'
            }`}
          >
            {p.hy}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {shuffledEs.map((p) => (
          <button
            key={`es-${p.id}`}
            disabled={matchedIds.has(p.id)}
            onClick={() => setSelectedEs(p.es)}
            className={`p-4 rounded-xl border-2 transition-all text-sm font-medium ${
              matchedIds.has(p.id) 
                ? 'opacity-0 pointer-events-none' 
                : selectedEs === p.es 
                  ? 'border-blue-400 bg-blue-900/50 text-white'
                  : 'border-gray-700 bg-gray-800/50 text-gray-300 hover:border-gray-500'
            }`}
          >
            {p.es}
          </button>
        ))}
      </div>
    </div>
  );
};

const ScrambleExercise = ({ exercise, onComplete }: { exercise: Exercise; onComplete: (correct: boolean) => void }) => {
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const targetWords = exercise.target.split(' ');
  const scrambled = exercise.scrambledWords || [];

  const handleWordClick = (word: string, index: number) => {
    setSelectedWords([...selectedWords, word]);
  };

  const handleRemoveWord = (index: number) => {
    setSelectedWords(selectedWords.filter((_, i) => i !== index));
  };

  const checkResult = () => {
    if (selectedWords.join(' ') === exercise.target) {
      onComplete(true);
    } else {
      onComplete(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Result Area */}
      <div className="w-full max-w-lg min-h-[64px] border-b-2 border-gray-700 flex flex-wrap gap-2 py-4 justify-center">
        {selectedWords.map((word, i) => (
          <motion.button
            layoutId={`word-${word}-${i}`}
            key={i}
            onClick={() => handleRemoveWord(i)}
            className="px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-lg text-white font-medium"
          >
            {word}
          </motion.button>
        ))}
      </div>

      {/* Scrambled Area */}
      <div className="flex flex-wrap gap-3 justify-center max-w-lg">
        {scrambled.map((word, i) => {
          const usedCount = selectedWords.filter(w => w === word).length;
          const totalInScrambled = scrambled.filter(w => w === word).length;
          const isUsed = usedCount >= totalInScrambled;

          return (
            <div key={i} className="relative w-[100px] h-[40px]">
              {/* Placeholder */}
              <div className="absolute inset-0 bg-gray-800/50 border border-dashed border-gray-700 rounded-lg" />
              
              {!isUsed && (
                <motion.button
                  layoutId={`word-${word}-${i}`}
                  onClick={() => handleWordClick(word, i)}
                  className="absolute inset-0 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white font-medium hover:bg-gray-600 transition-colors z-10"
                >
                  {word}
                </motion.button>
              )}
            </div>
          );
        })}
      </div>

      {selectedWords.length > 0 && selectedWords.length === targetWords.length && (
        <button 
          onClick={checkResult}
          className="mt-4 px-8 py-3 bg-green-600 hover:bg-green-500 text-white rounded-full font-bold transition-all shadow-lg"
        >
          Ստուգել
        </button>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'MAP' | 'GAME' | 'GAMEOVER' | 'VICTORY'>('MAP');
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [lives, setLives] = useState(10);
  const [unlockedLevels, setUnlockedLevels] = useState<number[]>([1]);
  const [feedback, setFeedback] = useState<'CORRECT' | 'WRONG' | null>(null);

  const currentExercise = currentLevel?.exercises[exerciseIndex];

  const handleComplete = (correct: boolean) => {
    if (correct) {
      setFeedback('CORRECT');
      if (currentExercise?.audioText) speak(currentExercise.audioText);
    } else {
      setFeedback('WRONG');
      setLives(prev => Math.max(0, prev - 1));
    }
  };

  const nextTask = () => {
    setFeedback(null);
    if (lives <= 0) {
      setView('GAMEOVER');
      return;
    }

    if (currentLevel && exerciseIndex < currentLevel.exercises.length - 1) {
      setExerciseIndex(prev => prev + 1);
    } else {
      // Level complete
      if (currentLevel) {
        const nextId = currentLevel.id + 1;
        if (!unlockedLevels.includes(nextId)) {
          setUnlockedLevels(prev => [...prev, nextId]);
        }
      }
      setView('VICTORY');
    }
  };

  const startLevel = (level: Level) => {
    setCurrentLevel(level);
    setExerciseIndex(0);
    setView('GAME');
    setLives(10);
    setFeedback(null);
  };

  const resetGame = () => {
    setView('MAP');
    setLives(10);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 relative">
      {/* Space Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <Stars className="w-full h-full text-blue-900" />
      </div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />

      <main className="relative z-10 w-full max-w-2xl mx-auto px-6 py-8 flex flex-col min-h-screen">
        
        {/* Navigation Bar */}
        {(view === 'GAME' || view === 'MAP') && (
          <header className="flex items-center justify-between gap-4 mb-8">
            <button 
              onClick={() => setView('MAP')}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <Home className="w-6 h-6 text-gray-400" />
            </button>
            {view === 'GAME' && currentLevel && (
              <ProgressBar current={exerciseIndex} total={currentLevel.exercises.length} />
            )}
            <LifeCounter lives={lives} />
          </header>
        )}

        <AnimatePresence mode="wait">
          {view === 'MAP' && (
            <motion.div 
              key="map"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center py-12"
            >
              <h1 className="text-3xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Տիեզերական Ճանապարհորդություն
              </h1>
              
              <div className="relative flex flex-col items-center gap-16">
                {LEVELS.map((level, i) => {
                  const isUnlocked = unlockedLevels.includes(level.id);
                  const isCurrent = unlockedLevels[unlockedLevels.length - 1] === level.id;

                  return (
                    <motion.button
                      key={level.id}
                      whileHover={isUnlocked ? { scale: 1.05 } : {}}
                      whileTap={isUnlocked ? { scale: 0.95 } : {}}
                      disabled={!isUnlocked}
                      onClick={() => startLevel(level)}
                      className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-2xl ${
                        isUnlocked 
                          ? 'bg-blue-600 hover:bg-blue-500 border-4 border-blue-400' 
                          : 'bg-gray-800 border-4 border-gray-700 grayscale cursor-not-allowed'
                      }`}
                    >
                      {isCurrent && (
                        <motion.div 
                          className="absolute -inset-2 border-2 border-blue-400 rounded-full"
                          animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                      <Rocket className={`w-10 h-10 ${isUnlocked ? 'text-white' : 'text-gray-500'}`} />
                      <div className="absolute -bottom-10 whitespace-nowrap text-sm font-bold">
                        Level {level.id}: {level.title}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === 'GAME' && currentExercise && (
            <motion.div 
              key={currentExercise.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex-1 flex flex-col items-center justify-center gap-12">
                
                <h2 className="text-2xl font-bold text-center text-gray-100 max-w-sm">
                  {currentExercise.prompt}
                </h2>

                {currentExercise.type === 'SELECT' && (
                  <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                    {currentExercise.choices?.map((choice) => (
                      <button
                        key={choice}
                        disabled={!!feedback}
                        onClick={() => handleComplete(choice === currentExercise.target)}
                        className="p-6 rounded-2xl border-2 border-gray-700 bg-gray-900/50 hover:bg-gray-800 hover:border-gray-500 transition-all font-medium text-lg"
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                )}

                {currentExercise.type === 'MATCH' && (
                  <MatchExercise onComplete={handleComplete} />
                )}

                {currentExercise.type === 'SCRAMBLE' && (
                  <ScrambleExercise exercise={currentExercise} onComplete={handleComplete} />
                )}

                {currentExercise.type === 'FILL' && (
                  <div className="flex flex-wrap gap-4 justify-center w-full max-w-md">
                    {currentExercise.choices?.map((choice) => (
                      <button
                        key={choice}
                        disabled={!!feedback}
                        onClick={() => handleComplete(choice === currentExercise.target)}
                        className="px-6 py-3 rounded-xl border-2 border-gray-700 bg-gray-900/50 hover:bg-gray-800 hover:border-gray-500 transition-all font-medium"
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                )}

                {currentExercise.audioText && (
                  <button 
                    onClick={() => speak(currentExercise.audioText!)}
                    className="p-3 bg-blue-600/20 rounded-full hover:bg-blue-600/40 transition-colors"
                  >
                    <Volume2 className="w-6 h-6 text-blue-400" />
                  </button>
                )}
              </div>

              {/* Feedback Overlay */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ y: 200 }}
                    animate={{ y: 0 }}
                    exit={{ y: 200 }}
                    className={`absolute bottom-0 left-0 right-0 p-8 pt-10 rounded-t-3xl shadow-[0_-20px_50px_rgba(0,0,0,0.5)] z-20 ${
                      feedback === 'CORRECT' ? 'bg-green-900/90' : 'bg-red-900/90'
                    }`}
                  >
                    <div className="max-w-2xl mx-auto flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {feedback === 'CORRECT' ? (
                          <CheckCircle2 className="w-12 h-12 text-green-400" />
                        ) : (
                          <XCircle className="w-12 h-12 text-red-400" />
                        )}
                        <div>
                          <h3 className="text-xl font-bold">
                            {feedback === 'CORRECT' ? 'Ճիշտ է!' : 'Սխալ է'}
                          </h3>
                          <p className="text-gray-300">
                            {feedback === 'CORRECT' ? 'Գերազանց աշխատանք:' : `Ճիշտ պատասխանն էր: ${currentExercise.target}`}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={nextTask}
                        className={`px-8 py-3 rounded-full font-bold text-lg shadow-lg ${
                          feedback === 'CORRECT' 
                            ? 'bg-green-500 hover:bg-green-400 text-green-950' 
                            : 'bg-red-500 hover:bg-red-400 text-red-950'
                        }`}
                      >
                        Շարունակել
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {view === 'GAMEOVER' && (
            <motion.div 
              key="gameover"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center p-8 text-center"
            >
              <div className="w-24 h-24 bg-red-600/20 rounded-full flex items-center justify-center mb-6">
                <RotateCcw className="w-12 h-12 text-red-500" />
              </div>
              <h1 className="text-4xl font-black mb-4">Խաղն ավարտվեց</h1>
              <p className="text-gray-400 mb-8 max-w-sm">
                Դուք սպառեցիք ձեր բոլոր սրտիկները: Փորձեք նորից:
              </p>
              <button
                onClick={resetGame}
                className="px-12 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-200 transition-all"
              >
                Նորից սկսել
              </button>
            </motion.div>
          )}

          {view === 'VICTORY' && (
            <motion.div 
              key="victory"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center p-8 text-center"
            >
              <div className="w-24 h-24 bg-yellow-500/20 rounded-full flex items-center justify-center mb-6 border-4 border-yellow-500/50 animate-bounce">
                <MapIcon className="w-12 h-12 text-yellow-500" />
              </div>
              <h1 className="text-4xl font-black mb-4">Մակարդակը հաղթված է:</h1>
              <p className="text-gray-400 mb-8 max-w-sm">
                Դուք հաջողությամբ ավարտեցիք այս մակարդակը: Բացվեց նոր ճանապարհ:
              </p>
              <button
                onClick={resetGame}
                className="px-12 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)]"
              >
                Վերադառնալ քարտեզ
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
