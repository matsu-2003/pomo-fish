import { Settings, TimerState, HistoryEntry } from '../types/pomofish';

const STORAGE_KEY = 'pomofish_v1';

export const DEFAULT_SETTINGS: Settings = {
  focusMin: 25,
  shortBreakMin: 5,
  longBreakMin: 15,
  sessionsPerLongBreak: 4,
  autoStart: false,
  reducedMotion: false,
  bgmEnabled: false,
};

export const DEFAULT_STATE: TimerState = {
  currentMode: 'idle',
  timeLeftSec: 1500,
  sessionIndex: 0,
  isRunning: false,
};

export function loadSettings(): Settings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      return data.settings || DEFAULT_SETTINGS;
    }
  } catch (e) {
    console.error('Failed to load settings', e);
  }
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: Settings): void {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const data = stored ? JSON.parse(stored) : {};
    data.settings = settings;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
}

export function loadState(): TimerState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      return data.state || DEFAULT_STATE;
    }
  } catch (e) {
    console.error('Failed to load state', e);
  }
  return DEFAULT_STATE;
}

export function saveState(state: TimerState): void {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const data = stored ? JSON.parse(stored) : {};
    data.state = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save state', e);
  }
}

export function loadFishCount(): number {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      return data.fishCount || 0;
    }
  } catch (e) {
    console.error('Failed to load fish count', e);
  }
  return 0;
}

export function saveFishCount(count: number): void {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const data = stored ? JSON.parse(stored) : {};
    data.fishCount = count;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save fish count', e);
  }
}

export function loadHistory(): HistoryEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      return data.history || [];
    }
  } catch (e) {
    console.error('Failed to load history', e);
  }
  return [];
}

export function addHistoryEntry(focusMin: number): void {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const data = stored ? JSON.parse(stored) : {};
    const history: HistoryEntry[] = data.history || [];

    const today = new Date().toISOString().split('T')[0];
    const todayEntry = history.find(e => e.date === today);

    if (todayEntry) {
      todayEntry.focusCount++;
      todayEntry.totalTimeMin += focusMin;
    } else {
      history.push({
        date: today,
        focusCount: 1,
        totalTimeMin: focusMin,
      });
    }

    data.history = history.slice(-30);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to add history entry', e);
  }
}
