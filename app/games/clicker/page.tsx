'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import AdSpace from '@/components/AdSpace';
import { storage } from '@/lib/storage';
import type { ClickerData } from '@/types';

interface Upgrade {
  id: string;
  name: string;
  description: string;
  baseCost: number;
  multiplier: number;
  effect: number;
  emoji: string;
  type: 'click' | 'auto' | 'crit' | 'combo' | 'boost';
  requiredTier: number;
}

interface Tier {
  id: string;
  name: string;
  minClicks: number;
  bonus: number;
}

const TIERS: Tier[] = [
  { id: 'rookie', name: 'ROOKIE', minClicks: 0, bonus: 0 },
  { id: 'bronze', name: 'BRONZE', minClicks: 150, bonus: 0.05 },
  { id: 'silver', name: 'SILVER', minClicks: 600, bonus: 0.1 },
  { id: 'gold', name: 'GOLD', minClicks: 1800, bonus: 0.15 },
  { id: 'neon', name: 'NEON', minClicks: 5000, bonus: 0.2 },
];

const UPGRADES: Upgrade[] = [
  {
    id: 'click-power',
    name: '강력한 클릭',
    description: '클릭당 코인 +1',
    baseCost: 10,
    multiplier: 1.5,
    effect: 1,
    emoji: '💪',
    type: 'click',
    requiredTier: 0,
  },
  {
    id: 'auto-clicker-1',
    name: '자동 클릭봇',
    description: '초당 1 코인',
    baseCost: 50,
    multiplier: 2,
    effect: 1,
    emoji: '🤖',
    type: 'auto',
    requiredTier: 0,
  },
  {
    id: 'auto-clicker-2',
    name: '슈퍼 클릭봇',
    description: '초당 5 코인',
    baseCost: 200,
    multiplier: 2.5,
    effect: 5,
    emoji: '⚡',
    type: 'auto',
    requiredTier: 1,
  },
  {
    id: 'auto-clicker-3',
    name: '메가 클릭봇',
    description: '초당 20 코인',
    baseCost: 1000,
    multiplier: 3,
    effect: 20,
    emoji: '🚀',
    type: 'auto',
    requiredTier: 2,
  },
  {
    id: 'auto-clicker-4',
    name: '울트라 클릭봇',
    description: '초당 100 코인',
    baseCost: 5000,
    multiplier: 3.5,
    effect: 100,
    emoji: '💎',
    type: 'auto',
    requiredTier: 3,
  },
  {
    id: 'crit-boost',
    name: '크리티컬 클릭',
    description: '낮은 확률로 클릭 보너스',
    baseCost: 250,
    multiplier: 2.4,
    effect: 0.06,
    emoji: '🎯',
    type: 'crit',
    requiredTier: 1,
  },
  {
    id: 'combo-rush',
    name: '콤보 러시',
    description: '연속 클릭 시 보너스 상승',
    baseCost: 450,
    multiplier: 2.6,
    effect: 0.04,
    emoji: '🔥',
    type: 'combo',
    requiredTier: 2,
  },
  {
    id: 'time-boost',
    name: '타임 부스트',
    description: '일정 시간 클릭 보너스',
    baseCost: 800,
    multiplier: 2.8,
    effect: 2.5,
    emoji: '⏱️',
    type: 'boost',
    requiredTier: 3,
  },
];

interface FloatingCoin {
  id: number;
  x: number;
  y: number;
}

function OrbitingArms({ count }: { count: number }) {
  const cappedCount = Math.min(count, 8);
  if (cappedCount === 0) return null;
  
  return (
    <>
      {Array.from({ length: cappedCount }).map((_, i) => {
        const angle = (360 / cappedCount) * i;
        const duration = 6 + (i % 3) * 2;
        return (
          <span
            key={`arm-${i}`}
            className="clicker-orbit-arm"
            style={{
              '--start-angle': `${angle}deg`,
              '--orbit-radius': '140px',
              '--orbit-duration': `${duration}s`,
            } as React.CSSProperties}
          >
            💪
          </span>
        );
      })}
    </>
  );
}

function RoamingBots({ count }: { count: number }) {
  const cappedCount = Math.min(count, 12);
  if (cappedCount === 0) return null;
  
  const botEmojis = ['🤖', '⚡', '🚀', '💎'];
  
  return (
    <>
      {Array.from({ length: cappedCount }).map((_, i) => {
        const duration = 15 + (i % 4) * 4;
        const delay = i * 0.6;
        const angle = (i / cappedCount) * Math.PI * 2;
        const baseRadius = 125 + (i % 3) * 10;
        
        const x1 = Math.round(Math.cos(angle) * baseRadius);
        const y1 = Math.round(Math.sin(angle) * baseRadius);
        const x2 = Math.round(Math.cos(angle + 0.8) * (baseRadius + 15));
        const y2 = Math.round(Math.sin(angle + 0.8) * (baseRadius + 15));
        const x3 = Math.round(Math.cos(angle + 1.6) * (baseRadius - 10));
        const y3 = Math.round(Math.sin(angle + 1.6) * (baseRadius - 10));
        const x4 = Math.round(Math.cos(angle + 2.4) * (baseRadius + 5));
        const y4 = Math.round(Math.sin(angle + 2.4) * (baseRadius + 5));
        
        return (
          <span
            key={`bot-${i}`}
            className="clicker-roaming-bot"
            style={{
              '--roam-duration': `${duration}s`,
              '--x1': `${x1}px`,
              '--y1': `${y1}px`,
              '--x2': `${x2}px`,
              '--y2': `${y2}px`,
              '--x3': `${x3}px`,
              '--y3': `${y3}px`,
              '--x4': `${x4}px`,
              '--y4': `${y4}px`,
              animationDelay: `${delay}s`,
              left: '50%',
              top: '50%',
            } as React.CSSProperties}
          >
            {botEmojis[i % botEmojis.length]}
          </span>
        );
      })}
    </>
  );
}

export default function ClickerGame() {
  const [coins, setCoins] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);
  const [clickPower, setClickPower] = useState(1);
  const [coinsPerSecond, setCoinsPerSecond] = useState(0);
  const [upgrades, setUpgrades] = useState<Record<string, number>>({});
  const [clickAnimation, setClickAnimation] = useState(false);
  const [floatingCoins, setFloatingCoins] = useState<FloatingCoin[]>([]);
  const [coinIdCounter, setCoinIdCounter] = useState(0);
  const [comboCount, setComboCount] = useState(0);
  const [comboBonus, setComboBonus] = useState(1);
  const [boostActiveUntil, setBoostActiveUntil] = useState(0);
  const comboTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [tierIndex, setTierIndex] = useState(0);
  const [tierBonus, setTierBonus] = useState(0);
  const [prestigePoints, setPrestigePoints] = useState(0);

  useEffect(() => {
    const savedData: ClickerData = storage.get('clicker-data', {
      coins: 0,
      totalClicks: 0,
      clickPower: 1,
      autoClickerLevel: 0,
      prestigePoints: 0,
      upgrades: {},
    });

    setCoins(savedData.coins);
    setTotalClicks(savedData.totalClicks);
    setClickPower(savedData.clickPower);
    setUpgrades(savedData.upgrades);
    setPrestigePoints(savedData.prestigePoints ?? 0);

    calculateCoinsPerSecond(savedData.upgrades);
  }, []);

  useEffect(() => {
    const nextTierIndex = TIERS.reduce((currentIndex, tier, index) => {
      if (totalClicks >= tier.minClicks) return index;
      return currentIndex;
    }, 0);
    setTierIndex(nextTierIndex);
    setTierBonus(TIERS[nextTierIndex].bonus);
  }, [totalClicks]);

  useEffect(() => {
    return () => {
      if (comboTimeoutRef.current) {
        clearTimeout(comboTimeoutRef.current);
      }
    };
  }, []);

  const calculateCoinsPerSecond = (currentUpgrades: Record<string, number>) => {
    let total = 0;
    UPGRADES.forEach((upgrade) => {
      const level = currentUpgrades[upgrade.id] || 0;
      if (upgrade.type === 'auto') {
        total += level * upgrade.effect;
      }
    });
    setCoinsPerSecond(total);
  };

  const getUpgradeLevel = (id: string) => upgrades[id] || 0;

  const getCritChance = () => getUpgradeLevel('crit-boost') * 0.03;
  const getCritMultiplier = () => 1 + getUpgradeLevel('crit-boost') * 0.5;

  const getComboStep = () => getUpgradeLevel('combo-rush') * 0.05;

  const isBoostActive = () => boostActiveUntil > Date.now();

  const getBoostMultiplier = () => {
    const level = getUpgradeLevel('time-boost');
    if (level <= 0 || !isBoostActive()) return 1;
    return 1 + level * 0.25;
  };

  const getPrestigeMultiplier = () => 1 + prestigePoints * 0.05;

  useEffect(() => {
    if (coinsPerSecond > 0) {
      const interval = setInterval(() => {
        setCoins((prev) => prev + coinsPerSecond / 10);
      }, 100);

      return () => clearInterval(interval);
    }
  }, [coinsPerSecond]);

  useEffect(() => {
    const saveData: ClickerData = {
      coins,
      totalClicks,
      clickPower,
      autoClickerLevel: 0,
      prestigePoints,
      upgrades,
    };
    storage.set('clicker-data', saveData);
  }, [coins, totalClicks, clickPower, upgrades, prestigePoints]);

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const baseGain = clickPower;
    const critChance = getCritChance();
    const critMultiplier = getCritMultiplier();
    const comboStep = getComboStep();

    const nextCombo = comboCount + 1;
    const nextComboBonus = Math.min(1 + nextCombo * comboStep, 3);
    setComboCount(nextCombo);
    setComboBonus(nextComboBonus);

    if (comboTimeoutRef.current) {
      clearTimeout(comboTimeoutRef.current);
    }
    comboTimeoutRef.current = setTimeout(() => {
      setComboCount(0);
      setComboBonus(1);
    }, 1500);

    const isCrit = critChance > 0 && Math.random() < critChance;
    const boostMultiplier = getBoostMultiplier();
    const gainMultiplier = comboStep > 0 ? nextComboBonus : 1;
    const finalGain = Math.floor(baseGain * gainMultiplier * (isCrit ? critMultiplier : 1) * boostMultiplier * (1 + tierBonus) * getPrestigeMultiplier());

    setCoins((prev) => prev + finalGain);
    setTotalClicks((prev) => prev + 1);
    setClickAnimation(true);
    setTimeout(() => setClickAnimation(false), 100);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newCoin: FloatingCoin = {
      id: coinIdCounter,
      x: x + (Math.random() - 0.5) * 40,
      y: y,
    };

    setFloatingCoins((prev) => [...prev, newCoin]);
    setCoinIdCounter((prev) => prev + 1);

    setTimeout(() => {
      setFloatingCoins((prev) => prev.filter((coin) => coin.id !== newCoin.id));
    }, 800);
  }, [clickPower, coinIdCounter, comboCount]);

  const getUpgradeCost = (upgrade: Upgrade) => {
    const level = upgrades[upgrade.id] || 0;
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, level));
  };

  const buyUpgrade = (upgrade: Upgrade) => {
    const cost = getUpgradeCost(upgrade);
    if (coins >= cost) {
      setCoins((prev) => prev - cost);
      const newUpgrades = {
        ...upgrades,
        [upgrade.id]: (upgrades[upgrade.id] || 0) + 1,
      };
      setUpgrades(newUpgrades);

      if (upgrade.type === 'click') {
        setClickPower((prev) => prev + upgrade.effect);
      }

      if (upgrade.type === 'boost') {
        setBoostActiveUntil(Date.now() + 12000);
      }

      calculateCoinsPerSecond(newUpgrades);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return Math.floor(num).toString();
  };

  const critChance = getCritChance();
  const critMultiplier = getCritMultiplier();
  const comboStep = getComboStep();
  const boostActive = isBoostActive();
  const boostMultiplier = getBoostMultiplier();
  const prestigeMultiplier = getPrestigeMultiplier();
  const activeTier = TIERS[tierIndex];
  const nextTier = TIERS[tierIndex + 1];
  const tierClass = `clicker-tier-${activeTier.id}`;
  const prestigeGain = Math.floor(totalClicks / 2500);
  const canPrestige = totalClicks >= 2500;

  const armCount = getUpgradeLevel('click-power');
  const botCount = 
    getUpgradeLevel('auto-clicker-1') +
    getUpgradeLevel('auto-clicker-2') +
    getUpgradeLevel('auto-clicker-3') +
    getUpgradeLevel('auto-clicker-4');

  const resetGame = () => {
    if (confirm('정말로 게임을 초기화하시겠습니까?')) {
      setCoins(0);
      setTotalClicks(0);
      setClickPower(1);
      setCoinsPerSecond(0);
      setUpgrades({});
      setComboCount(0);
      setComboBonus(1);
      setBoostActiveUntil(0);
      storage.remove('clicker-data');
    }
  };

  const prestigeReset = () => {
    if (!canPrestige) return;
    if (confirm(`프레스티지로 초기화하면 +${prestigeGain} 보너스를 얻습니다. 진행할까요?`)) {
      setPrestigePoints((prev) => prev + prestigeGain);
      setCoins(0);
      setTotalClicks(0);
      setClickPower(1);
      setCoinsPerSecond(0);
      setUpgrades({});
      setComboCount(0);
      setComboBonus(1);
      setBoostActiveUntil(0);
    }
  };

  return (
    <main className="min-h-screen animated-gradient grid-pattern pt-28 sm:pt-32">
      <div className="flex justify-center gap-8 px-4 lg:px-6">
        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="clicker-left-sidebar" size="medium" className="mb-6" />
        </div> */}

        <div className="max-w-5xl flex-1 space-y-16 sm:space-y-20 lg:space-y-24 pb-16">
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            <div className="lg:col-span-2">
              <div className={`glass-strong rounded-3xl p-10 sm:p-14 lg:p-16 relative overflow-hidden ${tierClass}`}>
              <div className="clicker-tier-overlay" />
              <div className="absolute top-0 left-0 w-40 h-40 bg-[var(--neon-cyan)]/4 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-[var(--neon-violet)]/4 rounded-full blur-3xl" />
              
              {(comboStep > 0 || boostActive || critChance > 0 || tierBonus > 0 || prestigePoints > 0) && (
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-display text-[var(--text-secondary)] mb-4">
                  {critChance > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--neon-orange)]/10 text-[var(--neon-orange)]">
                      크리티컬 {Math.round(critChance * 100)}%
                    </span>
                  )}
                  {comboStep > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--neon-magenta)]/10 text-[var(--neon-magenta)]">
                      콤보 x{comboBonus.toFixed(2)}
                    </span>
                  )}
                  {boostActive && (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--neon-cyan)]/10 text-[var(--neon-cyan)]">
                      부스트 x{boostMultiplier.toFixed(2)}
                    </span>
                  )}
                  {tierBonus > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--neon-green)]/10 text-[var(--neon-green)]">
                      티어 보너스 +{Math.round(tierBonus * 100)}%
                    </span>
                  )}
                  {prestigePoints > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--neon-violet)]/10 text-[var(--neon-violet)]">
                      프레스티지 x{prestigeMultiplier.toFixed(2)}
                    </span>
                  )}
                </div>
              )}

              <div className="text-center mb-8 relative z-10">
                <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
                  <span className="bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-violet)] bg-clip-text text-transparent">
                    CLICKER
                  </span>
                </h1>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  클릭해서 코인을 모으고 업그레이드하세요!
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-14 relative z-10">
                <div className="glass rounded-2xl p-4 text-center border border-[var(--glass-border)] hover:border-[var(--neon-yellow)]/20 transition-colors duration-300">
                  <div className="font-display text-xl md:text-2xl font-semibold text-[var(--neon-yellow)]">
                    {formatNumber(coins)}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">COINS</div>
                </div>
                <div className="glass rounded-2xl p-4 text-center border border-[var(--glass-border)] hover:border-[var(--neon-cyan)]/20 transition-colors duration-300">
                  <div className="font-display text-xl md:text-2xl font-semibold text-[var(--neon-cyan)]">
                    {formatNumber(totalClicks)}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">CLICKS</div>
                </div>
                <div className="glass rounded-2xl p-4 text-center border border-[var(--glass-border)] hover:border-[var(--neon-green)]/20 transition-colors duration-300">
                  <div className="font-display text-xl md:text-2xl font-semibold text-[var(--neon-green)]">
                    {formatNumber(coinsPerSecond)}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1.5 font-display tracking-wider">PER SEC</div>
                </div>
                <div className="glass rounded-2xl p-4 text-center border border-[var(--glass-border)] hover:border-[var(--tier-accent,var(--neon-violet))]/20 transition-colors duration-300">
                  <div className="flex justify-center">
                    <span className="clicker-tier-badge font-display">
                      {activeTier.name}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-2 font-display tracking-wider">TIER</div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-8 relative z-10">
                <div className="glass rounded-2xl p-4 border border-[var(--glass-border)]">
                  <div className="text-xs text-[var(--text-muted)] font-display tracking-wider mb-2">PRESTIGE</div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-[var(--text-secondary)]">보너스</div>
                    <div className="font-display text-sm text-[var(--neon-violet)]">x{prestigeMultiplier.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="text-sm text-[var(--text-secondary)]">보유 포인트</div>
                    <div className="font-display text-sm text-[var(--neon-violet)]">{prestigePoints}</div>
                  </div>
                </div>
                <div className="glass rounded-2xl p-4 border border-[var(--glass-border)] flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[var(--text-muted)] font-display tracking-wider mb-2">NEXT PRESTIGE</div>
                    <div className="text-sm text-[var(--text-secondary)]">현재 보상</div>
                    <div className="font-display text-base text-[var(--neon-cyan)]">+{prestigeGain} 포인트</div>
                    <div className="text-xs text-[var(--text-muted)] mt-2">{canPrestige ? '프레스티지 가능' : '2500 클릭 이상 필요'}</div>
                  </div>
                  <button
                    onClick={prestigeReset}
                    disabled={!canPrestige}
                    className={`mt-3 w-full px-3 py-2 rounded-xl font-display text-xs tracking-wider transition-all
                      ${canPrestige
                        ? 'bg-[var(--neon-violet)]/15 text-[var(--neon-violet)] border border-[var(--neon-violet)]/30 hover:bg-[var(--neon-violet)]/25'
                        : 'bg-white/5 text-[var(--text-muted)] border border-[var(--glass-border)] cursor-not-allowed'
                      }`}
                  >
                    PRESTIGE
                  </button>
                </div>
              </div>

              <div className="flex justify-center mb-6 relative z-10">
                <div className="relative flex items-center justify-center w-72 h-72 md:w-80 md:h-80">
                  <RoamingBots count={botCount} />
                  <OrbitingArms count={armCount} />
                  <button
                    onClick={handleClick}
                    className={`
                      clicker-coin-btn
                      relative w-48 h-48 md:w-56 md:h-56
                      rounded-full overflow-hidden z-10
                      bg-gradient-to-br from-[var(--neon-cyan)] via-[var(--neon-violet)] to-[var(--neon-magenta)]
                      active:scale-95 hover:scale-103
                      transition-all duration-200 ease-out
                      ${clickAnimation ? 'scale-95' : ''}
                    `}
                  >
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-primary)] flex items-center justify-center">
                      <span className="text-4xl md:text-5xl transition-transform duration-100 hover:rotate-6">
                        💰
                      </span>
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/3 to-white/6 rounded-full pointer-events-none" />
                    
                    {floatingCoins.map((coin) => (
                      <div
                        key={coin.id}
                        className="absolute pointer-events-none font-display font-semibold text-[var(--neon-yellow)] text-lg animate-coin-pop"
                        style={{ left: coin.x, top: coin.y }}
                      >
                        +{clickPower}
                      </div>
                    ))}
                  </button>
                </div>
              </div>

              <div className="text-center text-[var(--text-secondary)] relative z-10 font-display text-sm space-y-2">
                <div>
                  클릭당 <span className="font-medium text-[var(--neon-cyan)]">{clickPower}</span> 코인
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {nextTier
                    ? `${nextTier.name}까지 ${Math.max(nextTier.minClicks - totalClicks, 0)} 클릭`
                    : '최고 티어 달성'}
                </div>
              </div>
              </div>

              {/* <div className="py-8 sm:py-12 mt-8">
                <AdSpace slot="clicker-middle" size="medium" />
              </div> */}
            </div>

            <div className="lg:col-span-1">
              <div className="glass-strong rounded-3xl p-8 sm:p-10 lg:p-12 sticky top-28 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--neon-magenta)]/4 rounded-full blur-2xl" />
              
              <h2 className="font-display text-lg font-medium mb-6 tracking-wider relative z-10">
                <span className="bg-gradient-to-r from-[var(--neon-yellow)] to-[var(--neon-orange)] bg-clip-text text-transparent">
                  UPGRADES
                </span>
              </h2>

              <div className="space-y-4 sm:space-y-5 max-h-[500px] overflow-y-auto pr-2 relative z-10">
                {UPGRADES.map((upgrade) => {
                  const cost = getUpgradeCost(upgrade);
                  const level = upgrades[upgrade.id] || 0;
                  const isLocked = tierIndex < upgrade.requiredTier;
                  const canBuy = coins >= cost && !isLocked;

                  return (
                    <button
                      key={upgrade.id}
                      onClick={() => buyUpgrade(upgrade)}
                      disabled={!canBuy}
                      className={`
                        w-full text-left p-4 rounded-2xl transition-all duration-300
                        glass border
                        ${canBuy
                          ? 'border-[var(--glass-border)] hover:border-[var(--neon-cyan)]/40 hover:shadow-lg cursor-pointer'
                          : 'border-[var(--glass-border)] opacity-50 cursor-not-allowed'
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{upgrade.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-display font-semibold text-sm truncate">
                              {upgrade.name}
                            </span>
                            {level > 0 && (
                              <span className="px-2 py-0.5 rounded-full text-xs font-display bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)]">
                                Lv.{level}
                              </span>
                            )}
                          </div>
              <div className="text-xs text-[var(--text-muted)] mb-2">
                {upgrade.description}
              </div>
              {upgrade.type === 'boost' && (
                <div className="text-[10px] text-[var(--neon-cyan)] mb-2">
                  구매 시 12초간 클릭 보너스 활성화
                </div>
              )}
              {isLocked && (
                <div className="text-[10px] text-[var(--neon-orange)] mb-2">
                  {TIERS[upgrade.requiredTier].name} 티어에서 해금
                </div>
              )}

                          <div className="flex items-center justify-between">
                            <div className="font-display text-sm font-semibold text-[var(--neon-yellow)]">
                              💰 {formatNumber(cost)}
                            </div>
                            {canBuy && (
                              <div className="text-xs text-[var(--neon-green)] font-display">
                                BUY
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={resetGame}
                className="w-full mt-6 px-4 py-3 rounded-xl font-display font-medium text-sm tracking-wider
                  bg-[var(--neon-orange)]/10 border border-[var(--neon-orange)]/20 text-[var(--neon-orange)]
                  hover:bg-[var(--neon-orange)]/15 hover:border-[var(--neon-orange)]/30 transition-all
                  relative z-10"
              >
                RESET GAME
              </button>
            </div>
          </div>
          </div>

          {/* <div className="py-8 sm:py-12">
            <AdSpace slot="clicker-bottom" size="large" />
          </div> */}
        </div>

        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="clicker-right-sidebar" size="medium" className="mb-6" />
        </div> */}
      </div>
    </main>
  );
}
