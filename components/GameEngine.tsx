import React, { useState, useEffect, useCallback } from 'react';
import { Scene, GameStats, StatType, Choice, SaveData } from '../types';
import { STORY, INITIAL_STATS } from '../constants';
import SceneDisplay from './SceneDisplay';
import UIOverlay from './UIOverlay';

const STORAGE_KEY = 'scarlet_mirror_save_v1';

const GameEngine: React.FC = () => {
  const [currentSceneId, setCurrentSceneId] = useState<string>('start');
  const [stats, setStats] = useState<GameStats>(INITIAL_STATS);
  const [bgmEnabled, setBgmEnabled] = useState(true);

  const currentScene = STORY[currentSceneId];

  // Ending Logic Calculator
  const calculateEnding = useCallback((currentStats: GameStats): string => {
    if (currentStats.empathy >= 3) return 'ending_empathy';
    if (currentStats.resistance >= 3) return 'ending_resistance';
    if (currentStats.fear >= 3) return 'ending_tragedy';
    
    // Default fallbacks based on dominant stat
    if (currentStats.empathy > currentStats.resistance) return 'ending_empathy';
    return 'ending_tragedy';
  }, []);

  const handleChoice = (choice: Choice) => {
    // 1. Update Stats
    if (choice.effect) {
      setStats(prev => ({
        empathy: prev.empathy + (choice.effect?.empathy || 0),
        resistance: prev.resistance + (choice.effect?.resistance || 0),
        fear: prev.fear + (choice.effect?.fear || 0),
      }));
    }

    // 2. Determine Next Scene
    let nextId = choice.nextSceneId;

    // Special logic handler for the climax transition
    if (nextId === 'END_CALCULATION') {
       // We calculate ending based on the stats *after* the effect is applied.
       // Since setStats is async, we calculate based on temp new stats
       const newStats = {
          empathy: stats.empathy + (choice.effect?.empathy || 0),
          resistance: stats.resistance + (choice.effect?.resistance || 0),
          fear: stats.fear + (choice.effect?.fear || 0),
       };
       nextId = calculateEnding(newStats);
    } else if (nextId === 'check_ending') {
       // Just pass through, the check_ending node handles the transition to calculation
    }

    setCurrentSceneId(nextId);
  };

  const handleSave = () => {
    const data: SaveData = {
      currentSceneId,
      stats,
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    alert("Game Saved Successfully");
  };

  const handleLoad = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data: SaveData = JSON.parse(saved);
        setCurrentSceneId(data.currentSceneId);
        setStats(data.stats);
      } catch (e) {
        console.error("Failed to load save", e);
      }
    } else {
      alert("No save data found.");
    }
  };

  const handleReset = () => {
    if (window.confirm("Restart the story?")) {
      setCurrentSceneId('start');
      setStats(INITIAL_STATS);
    }
  };

  if (!currentScene) {
    return <div className="text-white">Error: Scene not found ({currentSceneId})</div>;
  }

  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      {/* Visual Layer */}
      <SceneDisplay 
        scene={currentScene} 
        onChoice={handleChoice} 
      />

      {/* HUD Layer */}
      <UIOverlay 
        onSave={handleSave} 
        onLoad={handleLoad} 
        onReset={handleReset}
        bgmEnabled={bgmEnabled}
        setBgmEnabled={setBgmEnabled}
        stats={stats}
      />
    </div>
  );
};

export default GameEngine;