import { useState, useEffect, useCallback } from 'react';
import { Fish } from '../types/pomofish';
import { saveFishCount } from '../utils/storage';

export function useFish(initialCount: number) {
  const [fishCount, setFishCount] = useState(initialCount);
  const [fishes, setFishes] = useState<Fish[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);

  const generateFish = useCallback((existingFish: Fish[]): Fish => {
    const maxAttempts = 50;
    let attempt = 0;
    let fish: Fish;

    do {
      fish = {
        id: Math.random().toString(36).substr(2, 9),
        x: Math.random() * 80 + 10,
        y: Math.random() * 70 + 15,
        scale: Math.random() * 0.5 + 0.75,
        speed: Math.random() * 0.3 + 0.2,
        direction: Math.random() > 0.5 ? 1 : -1,
      };
      attempt++;
    } while (
      attempt < maxAttempts &&
      existingFish.some(
        f =>
          Math.abs(f.x - fish.x) < 15 &&
          Math.abs(f.y - fish.y) < 15
      )
    );

    return fish;
  }, []);

  useEffect(() => {
    const newFishes: Fish[] = [];
    for (let i = 0; i < fishCount; i++) {
      newFishes.push(generateFish(newFishes));
    }
    setFishes(newFishes);
  }, [fishCount, generateFish]);

  const addFish = useCallback(() => {
    const newCount = fishCount + 1;
    setFishCount(newCount);
    saveFishCount(newCount);
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 2000);
  }, [fishCount]);

  return {
    fishes,
    showFeedback,
    addFish,
  };
}
