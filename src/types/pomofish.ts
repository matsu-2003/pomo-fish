export type TimerMode = 'idle' | 'focus' | 'shortBreak' | 'longBreak';

export interface Settings {
  focusMin: number;
  shortBreakMin: number;
  longBreakMin: number;
  sessionsPerLongBreak: number;
  autoStart: boolean;
  reducedMotion: boolean;
  bgmEnabled: boolean;
}

export interface TimerState {
  currentMode: TimerMode;
  timeLeftSec: number;
  sessionIndex: number;
  isRunning: boolean;
}

export interface HistoryEntry {
  date: string;
  focusCount: number;
  totalTimeMin: number;
}

export interface PomodataStore {
  pomofish_v1: {
    settings: Settings;
    state: TimerState;
    fishCount: number;
    history: HistoryEntry[];
  };
}

export interface Fish {
  id: string;
  x: number;
  y: number;
  scale: number;
  speed: number;
  direction: number;
}

