import { TimerMode } from '../types/pomofish';

interface TimerProps {
  timeLeftSec: number;
  currentMode: TimerMode;
}

export default function Timer({ timeLeftSec, currentMode }: TimerProps) {
  const minutes = Math.floor(timeLeftSec / 60);
  const seconds = timeLeftSec % 60;

  const getModeLabel = () => {
    switch (currentMode) {
      case 'focus':
        return 'Focus Time';
      case 'shortBreak':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Ready';
    }
  };

  const getModeColor = () => {
    switch (currentMode) {
      case 'focus':
        return 'text-blue-700';
      case 'shortBreak':
      case 'longBreak':
        return 'text-teal-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="bg-white/90 backdrop-blur-sm rounded-full p-12 shadow-2xl border-4 border-white">
        <div className="flex flex-col items-center gap-4">
          <div className={`text-lg font-medium ${getModeColor()} tracking-wide`}>
            {getModeLabel()}
          </div>
          <div className="text-8xl font-bold text-gray-800 tabular-nums tracking-tight">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>
      </div>
    </div>
  );
}
