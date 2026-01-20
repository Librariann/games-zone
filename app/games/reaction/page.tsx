'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AdSpace from '@/components/AdSpace';
import { storage } from '@/lib/storage';
import type { ReactionScore, ReactionSession } from '@/types';

export default function ReactionGame() {
  const [gameState, setGameState] = useState<'waiting' | 'ready' | 'click' | 'early' | 'result'>('waiting');
  const [reactionTime, setReactionTime] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [attempts, setAttempts] = useState<number>(0);
  const attemptOptions = [1, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const [selectedAttempts, setSelectedAttempts] = useState<number>(10);
  const [sessionTimes, setSessionTimes] = useState<number[]>([]);
  const [sessions, setSessions] = useState<ReactionSession[]>([]);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    const scores: ReactionScore[] = storage.get('reaction-scores', []);
    const storedSessions: ReactionSession[] = storage.get('reaction-leaderboard', []);
    setSessions(storedSessions);
    setAttempts(scores.length);

    const bestTimes = [
      ...scores.map(score => score.time),
      ...storedSessions.map(session => session.bestTime),
    ];

    if (bestTimes.length > 0) {
      setBestScore(Math.min(...bestTimes));
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const startGame = () => {
    setGameState('ready');
    const randomDelay = 2000 + Math.random() * 3000;
    
    timeoutRef.current = setTimeout(() => {
      setGameState('click');
      startTimeRef.current = Date.now();
    }, randomDelay);
  };

  const handleClick = () => {
    if (gameState === 'ready') {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setGameState('early');
      return;
    }

    if (gameState === 'click') {
      const time = Date.now() - startTimeRef.current;
      const currentDate = new Date().toISOString();
      const nextTimes = [...sessionTimes, time];

      setReactionTime(time);
      setGameState('result');
      setAttempts((prev) => prev + 1);
      setSessionTimes(nextTimes);
      setBestScore((prev) => (prev === null ? time : Math.min(prev, time)));

      const scores: ReactionScore[] = storage.get('reaction-scores', []);
      scores.push({ time, date: currentDate });
      if (scores.length > 10) scores.shift();
      storage.set('reaction-scores', scores);

      if (nextTimes.length === selectedAttempts) {
        const averageTime = Math.round(nextTimes.reduce((sum, value) => sum + value, 0) / selectedAttempts);
        const bestTime = Math.min(...nextTimes);
        const newSession: ReactionSession = {
          id: `${Date.now()}`,
          attempts: selectedAttempts,
          averageTime,
          bestTime,
          date: currentDate,
        };

        setSessions((prev) => {
          const updated = [newSession, ...prev].slice(0, 50);
          storage.set('reaction-leaderboard', updated);
          return updated;
        });
      }
    }
  };

  const reset = () => {
    setGameState('waiting');
    setReactionTime(0);

    if (sessionTimes.length >= selectedAttempts) {
      setSessionTimes([]);
    }
  };

  const handleAttemptSelect = (option: number) => {
    if (option === selectedAttempts) return;
    setSelectedAttempts(option);
    setSessionTimes([]);
    setGameState('waiting');
    setReactionTime(0);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleClearLeaderboard = () => {
    storage.remove('reaction-leaderboard');
    setSessions([]);
  };

  const formatDate = (date: string) => {
    const value = new Date(date);
    return value.toLocaleString('ko-KR', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const sessionProgressText = `${Math.min(sessionTimes.length, selectedAttempts)}/${selectedAttempts}`;
  const currentAverage = sessionTimes.length > 0
    ? Math.round(sessionTimes.reduce((sum, time) => sum + time, 0) / sessionTimes.length)
    : null;
  const proGamerAverageText = currentAverage ? `${currentAverage}ms` : '--';

  const leaderboardEntries = sessions
    .filter((session) => session.attempts === selectedAttempts)
    .sort((a, b) => a.averageTime - b.averageTime)
    .slice(0, 10)
    .map((session) => ({
      name: `${formatDate(session.date)} • BEST ${session.bestTime}ms`,
      time: session.averageTime,
    }));

  const getStateConfig = () => {
    switch (gameState) {
      case 'waiting':
        return {
          bg: 'from-[#1e2229] to-[#242830]',
          border: 'border-[var(--neon-cyan)]/25',
          glow: 'shadow-md',
          text: '클릭해서 시작',
          subtext: 'TAP TO START',
          icon: '⚡',
        };
      case 'ready':
        return {
          bg: 'from-[#2a2038] to-[#362648]',
          border: 'border-[var(--neon-magenta)]/35',
          glow: 'shadow-md animate-pulse',
          text: '기다리세요...',
          subtext: 'WAIT FOR GREEN',
          icon: '◉',
        };
      case 'click':
        return {
          bg: 'from-[#153828] to-[#1a4432]',
          border: 'border-[var(--neon-green)]/50',
          glow: 'shadow-[0_6px_32px_rgba(110,231,168,0.18)] animate-pulse',
          text: '지금 클릭!',
          subtext: 'CLICK NOW!',
          icon: '◎',
        };
      case 'early':
        return {
          bg: 'from-[#352814] to-[#3e3018]',
          border: 'border-[var(--neon-orange)]/35',
          glow: 'shadow-md',
          text: '너무 빨라요!',
          subtext: 'TOO EARLY',
          icon: '✕',
        };
      case 'result':
        return {
          bg: 'from-[#1e2229] to-[#242830]',
          border: 'border-[var(--neon-cyan)]/30',
          glow: 'shadow-md',
          text: `${reactionTime}ms`,
          subtext: reactionTime < 200 ? 'INCREDIBLE!' : reactionTime < 300 ? 'GREAT!' : 'GOOD',
          icon: '★',
        };
    }
  };

  const config = getStateConfig();

  return (
    <main className="min-h-screen animated-gradient grid-pattern pt-28 sm:pt-32">
      <div className="flex justify-center gap-8 px-4 lg:px-6">
        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="reaction-left-sidebar" size="medium" className="mb-6" />
        </div> */}

        <div className="max-w-3xl flex-1 space-y-16 sm:space-y-20 lg:space-y-24 pb-16">
          <div className="glass-strong rounded-3xl p-10 sm:p-14 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-40 bg-[var(--neon-orange)]/4 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-[var(--neon-magenta)]/4 rounded-full blur-3xl" />
          
          <div className="text-center mb-8 relative z-10">
            <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
              <span className="bg-gradient-to-r from-[var(--neon-orange)] to-[var(--neon-magenta)] bg-clip-text text-transparent">
                REACTION TEST
              </span>
            </h1>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              초록색으로 변하면 최대한 빨리 클릭하세요!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:gap-6 mb-8 max-w-md mx-auto relative z-10">
            <div className="glass rounded-2xl p-5 text-center border border-[var(--glass-border)] hover:border-[var(--neon-cyan)]/15 transition-colors duration-300">
              <div className="font-display text-2xl font-semibold text-[var(--neon-cyan)]">
                {bestScore ? `${bestScore}ms` : '---'}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">BEST</div>
            </div>
            <div className="glass rounded-2xl p-5 text-center border border-[var(--glass-border)] hover:border-[var(--neon-magenta)]/15 transition-colors duration-300">
              <div className="font-display text-2xl font-semibold text-[var(--neon-magenta)]">
                {attempts}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">ATTEMPTS</div>
            </div>
          </div>

          <div className="glass rounded-2xl p-5 mb-8 max-w-md mx-auto relative z-10 border border-[var(--glass-border)]">
            <div className="text-xs text-[var(--text-muted)] font-display tracking-wider mb-3 text-center">몇 번 할까요?</div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {attemptOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAttemptSelect(option)}
                    className={`px-3 py-2 rounded-xl font-display font-medium text-sm tracking-wider transition-all duration-200
                      ${selectedAttempts === option 
                        ? 'bg-[var(--neon-cyan)]/10 border border-[var(--neon-cyan)]/40 text-[var(--neon-cyan)]' 
                        : 'bg-white/3 border border-[var(--glass-border)] text-[var(--text-secondary)] hover:border-[var(--neon-cyan)]/25 hover:text-[var(--neon-cyan)]'
                      }`}
                  >
                    {option}
                  </button>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5 mb-10 sm:mb-14 max-w-md mx-auto relative z-10 border border-[var(--glass-border)] hover:border-[var(--neon-green)]/15 transition-colors duration-300">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-[var(--text-muted)] font-display tracking-wider mb-1">세션 진행</div>
                <div className="font-display text-base font-semibold text-[var(--text-primary)]">{sessionProgressText}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[var(--text-muted)] font-display tracking-wider mb-1">평균 기록</div>
                <div className="font-display text-base font-semibold text-[var(--neon-green)]">{proGamerAverageText}</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center relative z-10">
            <div
              className={`
                w-full max-w-lg aspect-[4/3] rounded-3xl cursor-pointer
                bg-gradient-to-br ${config.bg}
                border-2 ${config.border}
                ${config.glow}
                flex flex-col items-center justify-center
                transition-all duration-300
                select-none
              `}
              onClick={gameState === 'waiting' ? startGame : handleClick}
            >
              <div className="text-5xl mb-4 animate-float">{config.icon}</div>
              <div className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
                {config.text}
              </div>
              <div className="font-display text-xs tracking-[0.25em] text-white/50">
                {config.subtext}
              </div>
              
              {(gameState === 'result' || gameState === 'early') && (
                <button
                  onClick={(e) => { e.stopPropagation(); reset(); }}
                  className="mt-8 px-8 py-3 rounded-xl font-display font-semibold tracking-wider
                    bg-white/10 border border-white/20 text-white
                    hover:bg-white/20 hover:border-white/40 transition-all"
                >
                  {gameState === 'early'
                    ? 'RETRY'
                    : sessionTimes.length >= selectedAttempts
                      ? 'NEW SESSION'
                      : 'NEXT'
                  }
                </button>
              )}
            </div>
          </div>

          <div className="mt-12 sm:mt-16 glass rounded-2xl p-6 sm:p-8 border border-[var(--glass-border)] hover:border-[var(--neon-orange)]/20 transition-colors max-w-lg mx-auto relative z-10 text-center">
            <div className="font-display text-sm font-semibold text-[var(--neon-orange)] tracking-wider mb-2">⚡ 반응속도 도전 ⚡</div>
            <p className="text-[var(--text-secondary)] text-sm">
              프로게이머 평균은 180ms 이하입니다. 상위 1%는 150ms를 돌파합니다. 당신의 순위는?
            </p>
          </div>

          <div className="mt-8 glass rounded-2xl p-8 sm:p-10 border border-[var(--glass-border)] max-w-lg mx-auto relative z-10">
            <div className="flex items-center justify-center gap-3 mb-6">
              <h3 className="font-display font-semibold text-[var(--neon-magenta)] tracking-wider text-sm">🏆 내 리더보드</h3>
              <button
                onClick={handleClearLeaderboard}
                className="px-2 py-1 rounded-lg text-xs font-display tracking-wide
                  bg-white/5 border border-[var(--glass-border)] text-[var(--text-muted)]
                  hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 transition-all"
              >
                리더보드 전체 삭제
              </button>
            </div>
            {leaderboardEntries.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-3xl mb-3">📭</div>
                <p className="text-[var(--text-muted)] text-sm font-display">아직 기록이 없습니다</p>
                <p className="text-[var(--text-muted)]/60 text-xs mt-1">게임을 플레이하고 기록을 남겨보세요!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {leaderboardEntries.map((entry, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all
                      ${index === 0 
                        ? 'bg-[var(--neon-cyan)]/10 border border-[var(--neon-cyan)]/20' 
                        : index === 1 
                          ? 'bg-[var(--neon-magenta)]/10 border border-[var(--neon-magenta)]/15' 
                          : index === 2 
                            ? 'bg-[var(--neon-orange)]/10 border border-[var(--neon-orange)]/15' 
                            : 'bg-white/5 border border-[var(--glass-border)]'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-display font-bold text-lg w-6 text-center
                        ${index === 0 ? 'text-[var(--neon-cyan)]' : index === 1 ? 'text-[var(--neon-magenta)]' : index === 2 ? 'text-[var(--neon-orange)]' : 'text-[var(--text-muted)]'}`}>
                        {index + 1}
                      </span>
                      <span className="font-display text-sm text-[var(--text-primary)]">{entry.name}</span>
                    </div>
                    <span className={`font-display font-semibold text-sm
                      ${index === 0 ? 'text-[var(--neon-cyan)]' : 'text-[var(--text-secondary)]'}`}>
                      {entry.time}ms
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 glass rounded-2xl p-8 sm:p-10 border border-[var(--glass-border)] max-w-lg mx-auto relative z-10 text-center">
            <h3 className="font-display font-semibold text-[var(--neon-cyan)] mb-6 tracking-wider text-sm">HOW TO PLAY</h3>
            <ul className="text-[var(--text-secondary)] space-y-3 text-sm">
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--neon-cyan)] text-lg">◈</span>
                <span>클릭하면 게임이 시작됩니다</span>
              </li>
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--neon-magenta)] text-lg">◈</span>
                <span>보라색 화면에서는 기다리세요</span>
              </li>
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--neon-green)] text-lg">◈</span>
                <span>초록색으로 변하면 바로 클릭!</span>
              </li>
              <li className="flex flex-col items-center gap-1">
                <span className="text-[var(--text-muted)] text-lg">◈</span>
                <span>평균 반응속도: 200-300ms</span>
              </li>
            </ul>
          </div>
          </div>

          {/* <div className="py-8 sm:py-12">
            <AdSpace slot="reaction-middle" size="large" />
          </div> */}

          <div className="glass-strong rounded-3xl p-8 sm:p-10 lg:p-12 relative overflow-hidden">
            <h2 className="font-display text-xl font-semibold text-center mb-8 tracking-wider">
              <span className="text-[var(--text-primary)]">
                MORE GAMES
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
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
              <Link
                href="/games/memory"
                className="group glass rounded-2xl p-8 border border-[var(--glass-border)]
                  hover:border-[var(--neon-green)]/30 transition-all duration-300
                  hover:shadow-lg text-center"
              >
                <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">◈</span>
                <div className="font-display font-semibold text-lg tracking-wide mb-2 group-hover:text-[var(--neon-green)] transition-colors">
                  기억력 테스트
                </div>
                <div className="text-sm text-[var(--text-muted)]">패턴을 기억하고 따라하세요</div>
              </Link>
            </div>
          </div>

          {/* <div className="py-8 sm:py-12">
            <AdSpace slot="reaction-bottom" size="large" />
          </div> */}
        </div>

        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="reaction-right-sidebar" size="medium" className="mb-6" />
        </div> */}
      </div>
    </main>
  );
}
