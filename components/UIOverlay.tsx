import React from 'react';
import { Save, RefreshCw, Volume2, VolumeX, FolderOpen } from 'lucide-react';
import { GameStats } from '../types';

interface UIOverlayProps {
  onSave: () => void;
  onLoad: () => void;
  onReset: () => void;
  bgmEnabled: boolean;
  setBgmEnabled: (v: boolean) => void;
  stats: GameStats;
}

const UIOverlay: React.FC<UIOverlayProps> = ({ 
  onSave, onLoad, onReset, bgmEnabled, setBgmEnabled, stats 
}) => {
  return (
    <>
      {/* Top Right Controls */}
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <button 
          onClick={() => setBgmEnabled(!bgmEnabled)}
          className="p-2 bg-black/60 text-white rounded hover:bg-red-900/60 transition-colors border border-gray-700"
          title="Toggle BGM"
        >
          {bgmEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
        <button 
          onClick={onSave}
          className="p-2 bg-black/60 text-white rounded hover:bg-red-900/60 transition-colors border border-gray-700"
          title="Save Game"
        >
          <Save size={20} />
        </button>
        <button 
          onClick={onLoad}
          className="p-2 bg-black/60 text-white rounded hover:bg-red-900/60 transition-colors border border-gray-700"
          title="Load Game"
        >
          <FolderOpen size={20} />
        </button>
        <button 
          onClick={onReset}
          className="p-2 bg-black/60 text-white rounded hover:bg-red-900/60 transition-colors border border-gray-700"
          title="Reset"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Hidden Stats Debugger (Optional: Can be made visible for design purposes, keeping subtle here) */}
      <div className="absolute top-4 left-4 z-40 pointer-events-none opacity-50 text-xs text-gray-400">
        <div className="flex gap-4">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span>Emp: {stats.empathy}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <span>Res: {stats.resistance}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <span>Fear: {stats.fear}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default UIOverlay;