export interface ReactionScore {
  time: number;
  date: string;
}

export interface ReactionSession {
  id: string;
  attempts: number;
  averageTime: number;
  bestTime: number;
  date: string;
}

export interface ClickerData {
  coins: number;
  totalClicks: number;
  clickPower: number;
  autoClickerLevel: number;
  prestigePoints?: number;
  upgrades: {
    [key: string]: number;
  };
}

export interface MemoryScore {
  level: number;
  date: string;
}
