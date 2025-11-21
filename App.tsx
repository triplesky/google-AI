import React, { useState, useCallback } from 'react';
import GlobeViewer from './components/GlobeViewer';
import InfoPanel from './components/InfoPanel';
import Controls from './components/Controls';
import { LocationData, ViewMode } from './types';
import { analyzeLocation } from './services/geminiService';

const App: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.SATELLITE);
  const [autoRotate, setAutoRotate] = useState(true);

  const handleLocationSelect = useCallback(async (lat: number, lng: number) => {
    // Disable auto-rotate when user selects a location
    setAutoRotate(false);
    
    // Set loading state immediately to show panel
    setIsLoading(true);
    setSelectedLocation(null); // Clear previous

    try {
      // Call Gemini API to get details about the coordinate
      const data = await analyzeLocation(lat, lng);
      setSelectedLocation(data);
    } catch (error) {
      console.error("Error fetching location data", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleClosePanel = () => {
    setSelectedLocation(null);
    setIsLoading(false);
    setAutoRotate(true); // Resume rotation when closing panel
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Header / Brand */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none select-none">
        <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">
          TerraLens <span className="text-blue-400">AI</span>
        </h1>
        <p className="text-sm text-gray-300 font-light tracking-wider opacity-80">
          Interactive Gemini-Powered Globe
        </p>
      </div>

      {/* Help Text */}
      <div className="absolute bottom-6 right-6 z-10 pointer-events-none hidden md:block">
        <p className="text-xs text-gray-500 text-right">
          Click anywhere to explore.<br/>
          Drag to rotate. Scroll to zoom.
        </p>
      </div>

      {/* 3D Globe */}
      <GlobeViewer 
        onLocationSelect={handleLocationSelect} 
        viewMode={viewMode}
        autoRotate={autoRotate}
      />

      {/* Info Panel (Right Side) */}
      <InfoPanel 
        location={selectedLocation} 
        isLoading={isLoading} 
        onClose={handleClosePanel} 
      />

      {/* Bottom Controls */}
      <Controls 
        viewMode={viewMode} 
        setViewMode={setViewMode}
        autoRotate={autoRotate}
        setAutoRotate={setAutoRotate}
      />
    </div>
  );
};

export default App;
