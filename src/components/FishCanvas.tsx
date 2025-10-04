import { Fish } from '../types/pomofish';

interface FishCanvasProps {
  fishes: Fish[];
  isAnimating: boolean;
  reducedMotion: boolean;
}

export default function FishCanvas({ fishes }: FishCanvasProps) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {fishes.map((fish) => (
        <div
          key={fish.id}
          className="absolute transition-transform duration-300 drop-shadow-md"
          style={{
            left: `${fish.x}%`,
            top: `${fish.y}%`,
            transform: `scale(${fish.scale}) ${
              fish.direction < 0 ? 'scaleX(-1)' : ''
            }`,
          }}
        >
          {/* このdivからアニメーションのクラスを削除しました */}
          <div>
            <img
              src="/fish_buri.png"
              alt="fish"
              style={{ width: '60px', height: 'auto' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}