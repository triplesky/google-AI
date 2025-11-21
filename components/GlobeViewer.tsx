import React, { useEffect, useRef, useState, useCallback } from 'react';
import Globe, { GlobeMethods } from 'react-globe.gl';
import { ViewMode } from '../types';

// Using standard high-res textures
const EARTH_BLUE_MARBLE = "//unpkg.com/three-globe/example/img/earth-blue-marble.jpg";
const EARTH_NIGHT = "//unpkg.com/three-globe/example/img/earth-night.jpg";
const EARTH_TOPOLOGY = "//unpkg.com/three-globe/example/img/earth-topology.png";
const EARTH_CLOUDS = "//unpkg.com/three-globe/example/img/earth-clouds.png";

interface GlobeViewerProps {
  onLocationSelect: (lat: number, lng: number) => void;
  viewMode: ViewMode;
  autoRotate: boolean;
}

const GlobeViewer: React.FC<GlobeViewerProps> = ({ onLocationSelect, viewMode, autoRotate }) => {
  const globeEl = useRef<GlobeMethods | undefined>(undefined);
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [globeReady, setGlobeReady] = useState(false);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle Auto-Rotate
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = autoRotate;
      globeEl.current.controls().autoRotateSpeed = 0.6;
    }
  }, [autoRotate, globeReady]);

  // Initial Zoom effect
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.pointOfView({ altitude: 2.5 }, 1000);
      setGlobeReady(true);
    }
  }, []);

  const handleGlobeClick = useCallback((props: { lat: number; lng: number; altitude: number } | null) => {
    if (props) {
      // Stop rotation when user interacts
      if (globeEl.current) {
        globeEl.current.controls().autoRotate = false;
      }
      onLocationSelect(props.lat, props.lng);
      
      // Animate to the clicked location
      globeEl.current?.pointOfView({
        lat: props.lat,
        lng: props.lng,
        altitude: Math.max(globeEl.current.pointOfView().altitude, 0.5) // Keep current zoom or zoom in slightly if too far
      }, 1000);
    }
  }, [onLocationSelect]);

  return (
    <div className="cursor-move">
       <Globe
        ref={globeEl}
        width={dimensions.width}
        height={dimensions.height}
        globeImageUrl={viewMode === ViewMode.SATELLITE ? EARTH_BLUE_MARBLE : EARTH_NIGHT}
        bumpImageUrl={EARTH_TOPOLOGY}
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        
        // Atmosphere
        atmosphereColor="#3a228a"
        atmosphereAltitude={0.15}
        
        // Interaction
        onGlobeClick={handleGlobeClick}
        
        // Render Config
        animateIn={true}
      />
      
      {/* Custom instruction overlay if needed */}
      {!globeReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-black text-white z-50">
          <div className="text-center">
            <div className="text-2xl font-bold mb-2">TerraLens AI</div>
            <div className="text-sm text-gray-400">Initializing Satellite Feed...</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobeViewer;
