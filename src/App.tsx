import { useState, useEffect } from 'react';
import Timer from './components/Timer';
import Controls from './components/Controls';
import FishCanvas from './components/FishCanvas';
import SettingsModal from './components/SettingsModal';
import PrivacyPolicyModal from './components/PrivacyPolicyModal';
import FishFeedback from './components/FishFeedback';
import { useTimer } from './hooks/useTimer';
import { useFish } from './hooks/useFish';
import { Settings } from './types/pomofish';
import { Volume2, VolumeX, Settings as SettingsIcon } from 'lucide-react';
import { useSound } from './hooks/useSound';
import {
  loadSettings,
  loadState,
  loadFishCount,
  saveSettings,
  saveState,
} from './utils/storage';

function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings());
  const [showSettings, setShowSettings] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const { fishes, showFeedback, addFish } = useFish(loadFishCount());

  const { bgmControls } = useSound();
  const [isBgmOn, setIsBgmOn] = useState(!bgmControls.isBGMPaused());
  const [hasInteracted, setHasInteracted] = useState(false);

  // useTimerからgetDurationを受け取るように変更
  const { state, startTimer, pauseTimer, resetTimer, skipToNext, getDuration } = useTimer(
    loadState(),
    settings,
    addFish
  );

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleStartTimer = () => {
    if (!hasInteracted) {
      bgmControls.playBGM();
      setIsBgmOn(true);
      setHasInteracted(true);
    }
    startTimer();
  };

  const toggleBgm = () => {
    bgmControls.toggleBGM();
    setIsBgmOn((prev) => !prev);
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  const handleSaveSettings = (newSettings: Settings) => {
    if (!settings.bgmEnabled && newSettings.bgmEnabled) {
      bgmControls.playBGM();
      setIsBgmOn(true);
    } else if (settings.bgmEnabled && !newSettings.bgmEnabled) {
      bgmControls.pauseBGM();
      setIsBgmOn(false);
    }
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement
    ) {
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      if (state.isRunning) {
        pauseTimer();
      } else {
        startTimer();
      }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      resetTimer();
    } else if (e.code === 'KeyS') {
      e.preventDefault();
      setShowSettings(true);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.isRunning, pauseTimer, resetTimer, handleStartTimer]);

  const isAnimating =
    state.isRunning &&
    (state.currentMode === 'shortBreak' || state.currentMode === 'longBreak');
  
  // 現在のタイマーモードの合計時間を計算
  const totalTimeSec = getDuration(state.currentMode === 'idle' ? 'focus' : state.currentMode);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-50 flex items-center justify-center relative overflow-hidden p-4">
      <div className="absolute top-4 left-4 z-20">
        <button
          onClick={() => setShowSettings(true)}
          className="p-3 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all hover:scale-110 active:scale-95"
          aria-label="Settings"
        >
          <SettingsIcon className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={toggleBgm}
          className="p-3 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all hover:scale-110 active:scale-95"
          aria-label={isBgmOn ? 'Mute BGM' : 'Unmute BGM'}
        >
          {isBgmOn ? (
            <VolumeX className="w-5 h-5 text-gray-700" />
          ) : (
            <Volume2 className="w-5 h-5 text-gray-700" />
          )}
        </button>
      </div>

      {settings.bgmEnabled && (
        <div className="absolute top-4 right-4 z-20">
            <button
            onClick={toggleBgm}
            className="p-3 ..."
            aria-label={isBgmOn ? 'Mute BGM' : 'Unmute BGM'}
            >
            {/* ★アイコンの表示を元に戻した */}
            {isBgmOn ? (
                <Volume2 className="w-5 h-5 text-gray-700" />
            ) : (
                <VolumeX className="w-5 h-5 text-gray-700" />
            )}
            </button>
        </div>
      )}

      <FishCanvas
        fishes={fishes}
        isAnimating={isAnimating}
        reducedMotion={settings.reducedMotion}
      />

      <FishFeedback show={showFeedback} />

      <div className="relative z-10 flex flex-col items-center gap-8 p-8">
        <div className="text-center mb-4">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">Pomofish</h1>
          <p className="text-blue-700 text-sm">
            Complete focus sessions to grow your aquarium
          </p>
        </div>

        <Timer
          timeLeftSec={state.timeLeftSec}
          totalTimeSec={totalTimeSec}
          currentMode={state.currentMode}
        />

        <Controls
          isRunning={state.isRunning}
          onStart={startTimer}
          onPause={pauseTimer}
          onReset={resetTimer}
          onSkip={skipToNext}
        />

        <div className="text-center mt-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 rounded-full shadow-sm">
            <img
              src="/fish_buri.png"
              alt="fish icon"
              className="w-8 h-auto"
            />
            <span className="text-gray-700 font-medium">
              {fishes.length} {fishes.length === 1 ? 'fish' : 'fishes'}
            </span>
          </div>
        </div>
      </div>

      <footer className="absolute bottom-4 text-center w-full z-20">
        <button
          onClick={() => setShowPrivacyPolicy(true)}
          className="text-xs text-gray-500 hover:text-gray-700 underline transition-colors"
        >
          Privacy Policy
        </button>
      </footer>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />

      <PrivacyPolicyModal
        isOpen={showPrivacyPolicy}
        onClose={() => setShowPrivacyPolicy(false)}
      />
    </div>
  );
}

export default App;