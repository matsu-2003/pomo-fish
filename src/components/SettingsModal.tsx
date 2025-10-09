import { useState } from 'react';
import { X } from 'lucide-react';
import { Settings } from '../types/pomofish';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onSave: (settings: Settings) => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  settings,
  onSave,
}: SettingsModalProps) {
  const [localSettings, setLocalSettings] = useState<Settings>(settings);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
              Timer Duration (minutes)
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label htmlFor="focus" className="text-gray-700">
                  Focus
                </label>
                <input
                  id="focus"
                  type="number"
                  min="1"
                  max="60"
                  value={localSettings.focusMin}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      focusMin: parseInt(e.target.value) || 1,
                    })
                  }
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex justify-between items-center">
                <label htmlFor="shortBreak" className="text-gray-700">
                  Short Break
                </label>
                <input
                  id="shortBreak"
                  type="number"
                  min="1"
                  max="30"
                  value={localSettings.shortBreakMin}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      shortBreakMin: parseInt(e.target.value) || 1,
                    })
                  }
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex justify-between items-center">
                <label htmlFor="longBreak" className="text-gray-700">
                  Long Break
                </label>
                <input
                  id="longBreak"
                  type="number"
                  min="1"
                  max="60"
                  value={localSettings.longBreakMin}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      longBreakMin: parseInt(e.target.value) || 1,
                    })
                  }
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
              Options
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label htmlFor="sessions" className="text-gray-700">
                  Focus sessions per long break
                </label>
                <input
                  id="sessions"
                  type="number"
                  min="2"
                  max="10"
                  value={localSettings.sessionsPerLongBreak}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      sessionsPerLongBreak: parseInt(e.target.value) || 2,
                    })
                  }
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex justify-between items-center">
                        <label htmlFor="bgmEnabled" className="text-gray-700">
                        Enable BGM
                        </label>
                        <input
                        id="bgmEnabled"
                        type="checkbox"
                        checked={localSettings.bgmEnabled}
                        onChange={(e) =>
                            setLocalSettings({
                            ...localSettings,
                            bgmEnabled: e.target.checked,
                            })
                        }
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

              <div className="flex justify-between items-center">
                <label htmlFor="autoStart" className="text-gray-700">
                  Auto-start next timer
                </label>
                <input
                  id="autoStart"
                  type="checkbox"
                  checked={localSettings.autoStart}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      autoStart: e.target.checked,
                    })
                  }
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-between items-center">
                <label htmlFor="reducedMotion" className="text-gray-700">
                  Reduced motion
                </label>
                <input
                  id="reducedMotion"
                  type="checkbox"
                  checked={localSettings.reducedMotion}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      reducedMotion: e.target.checked,
                    })
                  }
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
