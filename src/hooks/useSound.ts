import { useCallback, useMemo } from 'react';

// 音声ファイルへのパスをここで定義します
const SOUND_PATHS = {
  click: '/sounds/koka.mp3',
  complete: '/sounds/kiko.mp3',
  bgm: '/sounds/ame.mp3',
};

// BGM用のAudioオブジェクトは一度だけ生成するように外に出します
const bgmAudio = new Audio(SOUND_PATHS.bgm);
bgmAudio.loop = true; // BGMをループ再生する
bgmAudio.volume = 0.3; // BGMの音量を少し下げる

export function useSound() {
  // クリック音と完了音は都度生成します
  const playClick = useCallback(() => {
    new Audio(SOUND_PATHS.click).play().catch(e => console.error("Sound play failed:", e));
  }, []);

  const playComplete = useCallback(() => {
    new Audio(SOUND_PATHS.complete).play().catch(e => console.error("Sound play failed:", e));
  }, []);

  const controls = useMemo(() => ({
    playBGM: () => {
      // ユーザーの操作がないと再生できないことがあるため、Promiseをcatchします
      const promise = bgmAudio.play();
      if (promise !== undefined) {
        promise.catch(error => console.error("BGM play failed:", error));
      }
    },
    pauseBGM: () => {
      bgmAudio.pause();
    },
    toggleBGM: () => {
      if (bgmAudio.paused) {
        controls.playBGM();
      } else {
        controls.pauseBGM();
      }
    },
    isBGMPaused: () => bgmAudio.paused,
  }), []);

  return { playClick, playComplete, bgmControls: controls };
}