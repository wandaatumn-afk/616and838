import React, { useEffect, useState } from 'react';
import { Scene, Choice, CharacterId } from '../types';
import { ChevronRight } from 'lucide-react';

interface SceneDisplayProps {
  scene: Scene;
  onChoice: (choice: Choice) => void;
}

const SceneDisplay: React.FC<SceneDisplayProps> = ({ scene, onChoice }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Reset typewriter effect when scene changes
  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let i = 0;
    const speed = 20; // ms per char
    
    const timer = setInterval(() => {
      if (i < scene.text.length) {
        setDisplayedText(prev => prev + scene.text.charAt(i));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [scene.id, scene.text]);

  const handleSkipTyping = () => {
    if (isTyping) {
      setDisplayedText(scene.text);
      setIsTyping(false);
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full flex flex-col">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{ 
          backgroundImage: `url(${scene.backgroundImage})`,
          filter: scene.character === CharacterId.WANDA_616 ? 'contrast(1.2) saturate(0.8)' : 'none'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90"></div>
        {/* Magic Overlay Effects */}
        {scene.character === CharacterId.WANDA_616 && (
           <div className="absolute inset-0 bg-red-900/10 mix-blend-overlay pointer-events-none animate-pulse"></div>
        )}
      </div>

      {/* Character Sprite */}
      {scene.characterImage && scene.character !== CharacterId.NONE && (
        <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 transition-all duration-700 ease-out 
          ${scene.id.includes('start') ? 'opacity-0 translate-y-10' : 'opacity-100 translate-y-0'}
          md:max-h-[80vh] max-h-[60vh] w-auto z-10
        `}>
          <img 
            src={scene.characterImage} 
            alt="Character" 
            className={`
              max-h-[80vh] w-auto object-contain drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]
              ${scene.character === CharacterId.WANDA_616 ? 'drop-shadow-[0_0_30px_rgba(200,0,0,0.4)]' : ''}
            `}
          />
        </div>
      )}

      {/* Ending Screen Specifics */}
      {scene.isEnding && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
           <h2 className="text-4xl md:text-6xl text-red-500 font-bold uppercase tracking-widest border-y-4 border-red-800 bg-black/80 px-8 py-4 backdrop-blur-md marvel-font">
             {scene.endingTitle}
           </h2>
        </div>
      )}

      {/* UI Area (Bottom) */}
      <div className="mt-auto z-30 w-full p-4 md:p-8 flex flex-col items-center">
        
        {/* Dialogue Box */}
        <div 
          className="w-full max-w-4xl bg-black/85 border border-gray-700 rounded-lg p-6 min-h-[150px] relative shadow-2xl backdrop-blur-sm cursor-pointer"
          onClick={handleSkipTyping}
        >
          {/* Speaker Name Tag */}
          {scene.character !== CharacterId.NONE && (
            <div className={`
              absolute -top-4 left-4 px-4 py-1 rounded text-sm font-bold uppercase tracking-wider
              ${scene.character === CharacterId.WANDA_616 ? 'bg-red-900 text-white' : 'bg-blue-900 text-white'}
            `}>
              {scene.character === CharacterId.WANDA_616 ? 'Scarlet Witch' : 'Wanda Maximoff'}
            </div>
          )}

          <p className="text-lg md:text-xl text-gray-100 leading-relaxed font-sans">
            {displayedText}
            {isTyping && <span className="animate-pulse">|</span>}
          </p>
        </div>

        {/* Choices Container */}
        <div className="w-full max-w-4xl mt-4 grid gap-3 grid-cols-1 md:grid-cols-1">
          {!isTyping && scene.choices.map((choice, idx) => (
            <button
              key={idx}
              onClick={() => onChoice(choice)}
              className="
                group relative overflow-hidden bg-gray-900/90 border-l-4 border-red-700 
                text-left px-6 py-4 transition-all duration-300
                hover:bg-red-950/90 hover:border-l-8 hover:pl-8
              "
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-200 font-semibold text-lg group-hover:text-white transition-colors">
                  {choice.text}
                </span>
                <ChevronRight className="w-5 h-5 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SceneDisplay;