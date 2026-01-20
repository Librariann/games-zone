'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdSpace from '@/components/AdSpace';
import { storage } from '@/lib/storage';
import type { MemoryScore } from '@/types';

type GameState = 'idle' | 'showing' | 'waiting' | 'playing' | 'success' | 'fail';

const BUTTON_COLORS = [
  { base: 'from-[#f8827a] to-[#e04848]', glow: 'rgba(248, 130, 122, 0.28)', name: 'red' },
  { base: 'from-[#6dd3dc] to-[#40c8d8]', glow: 'rgba(109, 211, 220, 0.28)', name: 'cyan' },
  { base: 'from-[#6ee7a8] to-[#3cd97a]', glow: 'rgba(110, 231, 168, 0.28)', name: 'green' },
  { base: 'from-[#fcd46a] to-[#f5b83a]', glow: 'rgba(252, 212, 106, 0.28)', name: 'yellow' },
  { base: 'from-[#b8a0f8] to-[#a78bfa]', glow: 'rgba(167, 139, 250, 0.28)', name: 'violet' },
  { base: 'from-[#f5c6ec] to-[#eb9fe0]', glow: 'rgba(245, 198, 236, 0.28)', name: 'pink' },
  { base: 'from-[#78b6f8] to-[#5a9cf0]', glow: 'rgba(120, 182, 248, 0.28)', name: 'blue' },
  { base: 'from-[#fdac6a] to-[#f99540]', glow: 'rgba(253, 172, 106, 0.28)', name: 'orange' },
  { base: 'from-[#4adbc8] to-[#28c8b4]', glow: 'rgba(74, 219, 200, 0.28)', name: 'teal' },
];

export default function MemoryGame() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [level, setLevel] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [bestLevel, setBestLevel] = useState<number>(1);
  const [lives, setLives] = useState(3);

  const GRID_SIZE = 9;

  useEffect(() => {
    const scores: MemoryScore[] = storage.get('memory-scores', []);
    if (scores.length > 0) {
      const best = Math.max(...scores.map((s) => s.level));
      setBestLevel(best);
    }
  }, []);

  const startGame = () => {
    setLevel(1);
    setLives(3);
    nextRound(1);
  };

  const nextRound = (currentLevel: number) => {
    const newSequence = Array.from({ length: currentLevel + 2 }, () =>
      Math.floor(Math.random() * GRID_SIZE)
    );
    setSequence(newSequence);
    setPlayerSequence([]);
    setGameState('showing');
    showSequence(newSequence);
  };

  const showSequence = async (seq: number[]) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    for (let i = 0; i < seq.length; i++) {
      setActiveButton(seq[i]);
      await new Promise((resolve) => setTimeout(resolve, 600));
      setActiveButton(null);
      await new Promise((resolve) => setTimeout(resolve, 300));
    }

    setGameState('playing');
  };

  const handleButtonClick = (index: number) => {
    if (gameState !== 'playing') return;

    const newPlayerSequence = [...playerSequence, index];
    setPlayerSequence(newPlayerSequence);

    setActiveButton(index);
    setTimeout(() => setActiveButton(null), 300);

    const currentIndex = newPlayerSequence.length - 1;

    if (sequence[currentIndex] !== index) {
      const newLives = lives - 1;
      setLives(newLives);

      if (newLives === 0) {
        setGameState('fail');
        saveScore(level);
      } else {
        setGameState('waiting');
        setTimeout(() => {
          showSequence(sequence);
        }, 1500);
      }
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      setGameState('success');
      const newLevel = level + 1;
      setLevel(newLevel);

      if (newLevel > bestLevel) {
        setBestLevel(newLevel);
      }

      setTimeout(() => {
        nextRound(newLevel);
      }, 1500);
    }
  };

  const saveScore = (finalLevel: number) => {
    const scores: MemoryScore[] = storage.get('memory-scores', []);
    scores.push({ level: finalLevel, date: new Date().toISOString() });
    if (scores.length > 10) scores.shift();
    storage.set('memory-scores', scores);
  };

  const getDifficultyConfig = (lvl: number) => {
    if (lvl <= 3) return { text: 'EASY', color: 'text-[var(--neon-green)]' };
    if (lvl <= 6) return { text: 'NORMAL', color: 'text-[var(--neon-cyan)]' };
    if (lvl <= 10) return { text: 'HARD', color: 'text-[var(--neon-orange)]' };
    return { text: 'EXTREME', color: 'text-[var(--neon-magenta)]' };
  };

  const difficultyConfig = getDifficultyConfig(level);

  return (
    <main className="min-h-screen animated-gradient grid-pattern pt-28 sm:pt-32">
      <div className="flex justify-center gap-8 px-4 lg:px-6">
        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="memory-left-sidebar" size="medium" className="mb-6" />
        </div> */}

        <div className="max-w-3xl flex-1 space-y-16 sm:space-y-20 lg:space-y-24 pb-16">
          <div className="glass-strong rounded-3xl p-10 sm:p-14 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-40 bg-[var(--neon-green)]/4 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-[var(--neon-cyan)]/4 rounded-full blur-3xl" />
          
          <div className="text-center mb-8 relative z-10">
            <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
              <span className="bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)] bg-clip-text text-transparent">
                MEMORY TEST
              </span>
            </h1>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              패턴을 기억하고 순서대로 따라하세요!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14 max-w-md mx-auto relative z-10">
            <div className="glass rounded-2xl p-4 text-center border border-[var(--glass-border)] hover:border-[var(--neon-cyan)]/20 transition-colors duration-300">
              <div className="font-display text-2xl font-semibold text-[var(--neon-cyan)]">
                {level}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">LEVEL</div>
            </div>
            <div className="glass rounded-2xl p-4 text-center border border-[var(--glass-border)] hover:border-[var(--neon-violet)]/20 transition-colors duration-300">
              <div className="font-display text-2xl font-semibold text-[var(--neon-violet)]">
                {bestLevel}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">BEST</div>
            </div>
            <div className="glass rounded-2xl p-4 text-center border border-[var(--glass-border)] hover:border-[var(--neon-magenta)]/20 transition-colors duration-300">
              <div className="font-display text-xl font-semibold">
                {Array.from({ length: 3 }, (_, i) => (
                  <span key={i} className={i < lives ? 'text-[var(--neon-magenta)]' : 'text-[var(--text-muted)]/25'}>
                    ♥
                  </span>
                ))}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">LIVES</div>
            </div>
          </div>

          {gameState === 'idle' && (
            <div className="text-center py-10 relative z-10">
              <button
                onClick={startGame}
                className="px-10 py-3.5 rounded-2xl font-display font-medium text-lg tracking-wider
                  bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-cyan)]
                  text-[var(--bg-primary)] hover:opacity-90
                  shadow-[0_6px_24px_rgba(110,231,168,0.15)]
                  hover:shadow-[0_10px_32px_rgba(110,231,168,0.22)]
                  hover:scale-103 active:scale-97
                  transition-all duration-300"
              >
                START GAME
              </button>
            </div>
          )}

          {gameState === 'fail' && (
            <div className="text-center py-10 relative z-10 animate-bounce-in">
              <div className="text-5xl mb-4">💔</div>
              <div className="font-display text-2xl font-medium text-[var(--neon-magenta)] mb-2">GAME OVER</div>
              <div className="text-[var(--text-secondary)] text-sm mb-6">
                최종 레벨: <span className="font-display font-medium text-[var(--neon-cyan)] text-lg">{level}</span>
              </div>
              <button
                onClick={startGame}
                className="px-7 py-3 rounded-xl font-display font-medium tracking-wider
                  bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-violet)]
                  text-white hover:opacity-90
                  hover:scale-103 active:scale-97
                  transition-all duration-300"
              >
                TRY AGAIN
              </button>
            </div>
          )}

          {gameState !== 'idle' && gameState !== 'fail' && (
            <div className="relative z-10">
              <div className="mb-6 text-center">
                <div className="inline-block glass rounded-xl px-6 py-3 border border-[var(--glass-border)]">
                  <div className="text-xs text-[var(--text-muted)] mb-1 font-display tracking-wider">DIFFICULTY</div>
                  <div className={`font-display font-bold text-lg ${difficultyConfig.color}`}>
                    {difficultyConfig.text}
                  </div>
                </div>
              </div>

              <div className="mb-6 h-8">
                {gameState === 'showing' && (
                  <div className="text-center text-[var(--neon-cyan)] font-display font-semibold tracking-wider animate-pulse">
                    ◉ MEMORIZE THE PATTERN ◉
                  </div>
                )}
                {gameState === 'playing' && (
                  <div className="text-center text-[var(--neon-green)] font-display font-semibold tracking-wider">
                    YOUR TURN ({playerSequence.length}/{sequence.length})
                  </div>
                )}
                {gameState === 'success' && (
                  <div className="text-center text-[var(--neon-green)] font-display font-semibold tracking-wider animate-bounce-in">
                    ✓ SUCCESS! NEXT LEVEL...
                  </div>
                )}
                {gameState === 'waiting' && (
                  <div className="text-center text-[var(--neon-orange)] font-display font-semibold tracking-wider">
                    ✕ WRONG! WATCH AGAIN...
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-5 max-w-sm mx-auto">
                {Array.from({ length: GRID_SIZE }, (_, i) => {
                  const colorConfig = BUTTON_COLORS[i];
                  const isActive = activeButton === i;
                  
                  return (
                    <button
                      key={i}
                      onClick={() => handleButtonClick(i)}
                      disabled={gameState !== 'playing'}
                      className={`
                        h-20 rounded-xl transition-all duration-200
                        bg-gradient-to-br ${colorConfig.base}
                        border border-white/10
                        ${isActive 
                          ? 'scale-95 brightness-125' 
                          : 'brightness-80 hover:brightness-95'
                        }
                        ${gameState === 'playing' 
                          ? 'cursor-pointer hover:scale-105 active:scale-95' 
                          : 'cursor-not-allowed'
                        }
                      `}
                      style={{
                        boxShadow: isActive 
                          ? `0 4px 20px ${colorConfig.glow}, inset 0 0 20px rgba(255,255,255,0.15)` 
                          : '0 2px 10px rgba(0,0,0,0.2)',
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-12 sm:mt-16 glass rounded-2xl p-8 sm:p-10 border border-[var(--glass-border)] max-w-sm mx-auto relative z-10 text-center">
            <h3 className="font-display font-semibold text-[var(--neon-green)] mb-6 tracking-wider text-sm">HOW TO PLAY</h3>
            <ul className="text-[var(--text-secondary)] space-y-3 text-sm">
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--neon-cyan)] text-lg">◈</span>
                <span>패턴이 표시되면 순서를 기억하세요</span>
              </li>
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--neon-green)] text-lg">◈</span>
                <span>기억한 순서대로 버튼을 클릭하세요</span>
              </li>
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--neon-violet)] text-lg">◈</span>
                <span>레벨이 오를수록 패턴이 길어집니다</span>
              </li>
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--neon-magenta)] text-lg">◈</span>
                <span>3번 틀리면 게임이 종료됩니다</span>
              </li>
            </ul>
          </div>
          </div>

          {/* <div className="py-8 sm:py-12">
            <AdSpace slot="memory-middle" size="large" />
          </div> */}

          <div className="glass-strong rounded-3xl p-8 sm:p-10 lg:p-12 relative overflow-hidden">
            <h2 className="font-display text-xl font-semibold text-center mb-8 tracking-wider">
              <span className="text-[var(--text-primary)]">
                MORE GAMES
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              <Link
                href="/games/reaction"
                className="group glass rounded-2xl p-8 border border-[var(--glass-border)]
                  hover:border-[var(--neon-orange)]/30 transition-all duration-300
                  hover:shadow-lg text-center"
              >
                <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">⚡</span>
                <div className="font-display font-semibold text-lg tracking-wide mb-2 group-hover:text-[var(--neon-orange)] transition-colors">
                  반응속도 테스트
                </div>
                <div className="text-sm text-[var(--text-muted)]">당신의 반사신경을 테스트하세요</div>
              </Link>
              <Link
                href="/games/clicker"
                className="group glass rounded-2xl p-8 border border-[var(--glass-border)]
                  hover:border-[var(--neon-cyan)]/30 transition-all duration-300
                  hover:shadow-lg text-center"
              >
                <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">💎</span>
                <div className="font-display font-semibold text-lg tracking-wide mb-2 group-hover:text-[var(--neon-cyan)] transition-colors">
                  클릭커 게임
                </div>
                <div className="text-sm text-[var(--text-muted)]">클릭으로 부를 축적하세요</div>
              </Link>
            </div>
          </div>

          {/* <div className="py-8 sm:py-12">
            <AdSpace slot="memory-bottom" size="large" />
          </div> */}
        </div>

        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="memory-right-sidebar" size="medium" className="mb-6" />
        </div> */}
      </div>
    </main>
  );
}
