import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react'; // Settingsを削除
import { useSound } from '../hooks/useSound';

interface ControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  // onSettings: () => void; // onSettingsを削除
  onSkip: () => void;
}

export default function Controls({
  isRunning,
  onStart,
  onPause,
  onReset,
  // onSettings, // onSettingsを削除
  onSkip,
}: ControlsProps) {
  const { playClick } = useSound();

  const handlePlayPauseClick = () => {
    playClick();
    if (isRunning) {
      onPause();
    } else {
      onStart();
    }
  };

  return (
    <div className="flex items-center gap-4">
      {/* Settingsボタンの全体を削除しました */}

      <button
        onClick={onReset}
        className="p-4 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all hover:scale-110 active:scale-95"
        aria-label="Reset"
        title="Reset (R)"
      >
        <RotateCcw className="w-6 h-6 text-gray-700" />
      </button>

      <button
        onClick={handlePlayPauseClick}
        className="p-6 rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl transition-all hover:scale-110 active:scale-95"
        aria-label={isRunning ? 'Pause' : 'Start'}
        title={isRunning ? 'Pause (Space)' : 'Start (Space)'}
      >
        {isRunning ? (
          <Pause className="w-8 h-8 text-white" fill="white" />
        ) : (
          <Play className="w-8 h-8 text-white" fill="white" />
        )}
      </button>

      <button
        onClick={onSkip}
        className="p-4 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all hover:scale-110 active:scale-95"
        aria-label="Skip"
        title="Skip to next"
      >
        <SkipForward className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  );
}