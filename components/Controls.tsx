import React from 'react';
import { ViewMode } from '../types';

interface ControlsProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  autoRotate: boolean;
  setAutoRotate: (rotate: boolean) => void;
}

const Controls: React.FC<ControlsProps> = ({ viewMode, setViewMode, autoRotate, setAutoRotate }) => {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 p-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full shadow-xl z-10">
      
      {/* Auto Rotate Toggle */}
      <button
        onClick={() => setAutoRotate(!autoRotate)}
        className={`p-3 rounded-full transition-all duration-200 flex items-center gap-2 ${
          autoRotate ? 'bg-blue-500/20 text-blue-400' : 'hover:bg-white/10 text-gray-400'
        }`}
        title="Toggle Auto-Rotation"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>

      <div className="h-6 w-px bg-white/10"></div>

      {/* View Mode Switcher */}
      <div className="flex bg-black/40 rounded-full p-1">
        <button
          onClick={() => setViewMode(ViewMode.SATELLITE)}
          className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${
            viewMode === ViewMode.SATELLITE ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          Satellite
        </button>
        <button
          onClick={() => setViewMode(ViewMode.DAY_NIGHT)}
          className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${
            viewMode === ViewMode.DAY_NIGHT ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          Day/Night
        </button>
      </div>
    </div>
  );
};

export default Controls;
