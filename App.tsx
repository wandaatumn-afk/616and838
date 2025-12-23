import React, { useState } from 'react';
import GameEngine from './components/GameEngine';

const App: React.FC = () => {
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <div className="w-full h-screen bg-black flex items-center justify-center overflow-hidden">
      {!gameStarted ? (
        <div className="relative w-full h-full flex flex-col items-center justify-center bg-[url('https://picsum.photos/1920/1080?grayscale')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="z-10 text-center p-8 border-4 border-red-900/50 bg-black/80 backdrop-blur-sm rounded-lg shadow-[0_0_50px_rgba(220,38,38,0.5)] max-w-2xl">
            <h1 className="text-5xl md:text-7xl text-red-600 font-bold mb-4 tracking-wider marvel-font uppercase drop-shadow-lg">
              The Scarlet Mirror
            </h1>
            <p className="text-gray-300 text-lg mb-8 font-serif italic">
              "Know that they will be loved."
            </p>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              You are Wanda Maximoff of Earth-838. A mother. A protector. 
              The Scarlet Witch of Earth-616 has come for your children. 
              What will you do?
            </p>
            <button
              onClick={() => setGameStarted(true)}
              className="px-8 py-3 bg-gradient-to-r from-red-900 to-red-700 text-white font-bold text-xl rounded border border-red-500 hover:from-red-700 hover:to-red-500 transition-all duration-300 shadow-[0_0_20px_rgba(255,0,0,0.3)] hover:shadow-[0_0_30px_rgba(255,0,0,0.6)] uppercase tracking-widest"
            >
              Enter the Multiverse
            </button>
          </div>
        </div>
      ) : (
        <GameEngine />
      )}
    </div>
  );
};

export default App;