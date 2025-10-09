// src/components/Timer.tsx

import { TimerMode } from '../types/pomofish';

interface TimerProps {
  timeLeftSec: number;
  totalTimeSec: number;
  currentMode: TimerMode;
}

export default function Timer({ timeLeftSec, totalTimeSec, currentMode }: TimerProps) {
  const minutes = Math.floor(timeLeftSec / 60);
  const seconds = timeLeftSec % 60;

  const getModeLabel = () => {
    switch (currentMode) {
      case 'focus':
        return 'Focus';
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
        return 'text-blue-800'; // ★700から800に変更して色を濃くした
      case 'shortBreak':
      case 'longBreak':
        return 'text-teal-600';
      default:
        return 'text-gray-600';
    }
  };

  const radius = 120; // ★サイズ変更に伴い半径を調整
  const circumference = 2 * Math.PI * radius;
  const progress = totalTimeSec > 0 ? (totalTimeSec - timeLeftSec) / totalTimeSec : 0;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative flex flex-col items-center">
      <svg className="absolute w-full h-full" viewBox="0 0 260 260" style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx="130"
          cy="130"
          r={radius}
          strokeWidth="12"
          className="stroke-white/50"
          fill="none"
        />
        <circle
          cx="130"
          cy="130"
          r={radius}
          strokeWidth="12"
          className={`stroke-current ${getModeColor()}`}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 0.5s linear' }}
        />
      </svg>
      
      {/* ★w/hを220pxから260pxに、フォントサイズを6xlから7xlに変更 */}
      <div className="bg-white/90 backdrop-blur-sm rounded-full p-12 shadow-2xl border-4 border-white flex items-center justify-center w-[260px] h-[260px]">
        <div className="flex flex-col items-center gap-2">
          <div className={`text-xl font-medium ${getModeColor()} tracking-wide`}>
            {getModeLabel()}
          </div>
          <div className="text-7xl font-bold text-gray-800 tabular-nums tracking-tight">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>
      </div>
    </div>
  );
}