import { useState, useEffect, useRef, useCallback } from 'react';
import { TimerMode, TimerState, Settings } from '../types/pomofish';
import { saveState, addHistoryEntry } from '../utils/storage';
import { useSound } from './useSound'; // useSoundフックをインポート

export function useTimer(
  initialState: TimerState,
  settings: Settings,
  onFocusComplete: () => void
) {
  const [state, setState] = useState<TimerState>(initialState);
  const intervalRef = useRef<number | null>(null);
  const { playComplete } = useSound(); // サウンドフックを呼び出す

  const getDuration = useCallback((mode: TimerMode): number => {
    switch (mode) {
      case 'focus':
        return settings.focusMin * 60;
      case 'shortBreak':
        return settings.shortBreakMin * 60;
      case 'longBreak':
        return settings.longBreakMin * 60;
      default:
        return settings.focusMin * 60;
    }
  }, [settings]);

  const getNextMode = useCallback((currentIndex: number): TimerMode => {
    const nextIndex = currentIndex + 1;
    if (nextIndex % settings.sessionsPerLongBreak === 0) {
      return 'longBreak';
    }
    return 'shortBreak';
  }, [settings.sessionsPerLongBreak]);

  const startTimer = useCallback(() => {
    setState(prev => {
      const newState = { ...prev, isRunning: true };
      if (prev.currentMode === 'idle') {
        newState.currentMode = 'focus';
        newState.timeLeftSec = getDuration('focus');
      }
      saveState(newState);
      return newState;
    });
  }, [getDuration]);

  const pauseTimer = useCallback(() => {
    setState(prev => {
      const newState = { ...prev, isRunning: false };
      saveState(newState);
      return newState;
    });
  }, []);

  const resetTimer = useCallback(() => {
    setState(prev => {
      const newState = {
        currentMode: prev.currentMode === 'idle' ? 'idle' : prev.currentMode,
        timeLeftSec: getDuration(prev.currentMode === 'idle' ? 'focus' : prev.currentMode),
        sessionIndex: prev.sessionIndex,
        isRunning: false,
      } as TimerState;
      saveState(newState);
      return newState;
    });
  }, [getDuration]);

  const skipToNext = useCallback(() => {
    setState(prev => {
      let newMode: TimerMode;
      let newIndex = prev.sessionIndex;

      if (prev.currentMode === 'focus') {
        newMode = getNextMode(newIndex);
        newIndex += 1;
      } else {
        newMode = 'focus';
      }

      const newState = {
        currentMode: newMode,
        timeLeftSec: getDuration(newMode),
        sessionIndex: newIndex,
        isRunning: settings.autoStart,
      } as TimerState;

      saveState(newState);
      return newState;
    });
  }, [getDuration, getNextMode, settings.autoStart]);

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = window.setInterval(() => {
        setState(prev => {
          if (prev.timeLeftSec <= 1) {
            if (prev.currentMode === 'focus') {
              onFocusComplete();
              addHistoryEntry(settings.focusMin);
              playComplete();
            }

            let newMode: TimerMode;
            let newIndex = prev.sessionIndex;

            if (prev.currentMode === 'focus') {
              newMode = getNextMode(newIndex);
              newIndex += 1;
            } else {
              newMode = 'focus';
            }

            const newState = {
              currentMode: newMode,
              timeLeftSec: getDuration(newMode),
              sessionIndex: newIndex,
              isRunning: settings.autoStart,
            } as TimerState;

            saveState(newState);
            return newState;
          }

          const newState = { ...prev, timeLeftSec: prev.timeLeftSec - 1 };
          return newState;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, getDuration, getNextMode, settings.autoStart, settings.focusMin, onFocusComplete, playComplete]);

  return {
    state,
    startTimer,
    pauseTimer,
    resetTimer,
    skipToNext,
    getDuration, // ★この行を追加
  };
}
