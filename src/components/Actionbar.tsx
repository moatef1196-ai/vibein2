import { useEffect } from 'react';
import { useKeyboard } from '../hooks/useKeyboard';
import { useStore } from '../store';

const blockTypesMap: Record<string, string> = {
  dirt: '#403020',
  grass: '#2d3a2d',
  glass: '#cbd5e1',
  wood: '#4a331c',
  log: '#2a2015',
  stone: '#1e1b1b',
};

const blockTypes = Object.keys(blockTypesMap);

export const Actionbar = () => {
  const activeBlockType = useStore((state) => state.activeBlockType);
  const setActiveBlockType = useStore((state) => state.setActiveBlockType);
  const { dirt, grass, glass, wood, log, stone } = useKeyboard();

  useEffect(() => {
    if (dirt) setActiveBlockType('dirt');
    if (grass) setActiveBlockType('grass');
    if (glass) setActiveBlockType('glass');
    if (wood) setActiveBlockType('wood');
    if (log) setActiveBlockType('log');
    if (stone) setActiveBlockType('stone');
  }, [dirt, grass, glass, wood, log, stone, setActiveBlockType]);

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none font-mono">
      {/* Health and Hunger */}
      <div className="w-[380px] flex justify-between items-center mb-2">
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-[#631414] border-b-2 border-r-2 border-black/80"></div>
          ))}
        </div>
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-[#4a331c] border-b-2 border-r-2 border-black/80"></div>
          ))}
        </div>
      </div>

      <div className="bg-[#000]/60 backdrop-blur-md border-[4px] border-[#2a2a2a] flex p-1 pointer-events-auto">
        {blockTypes.map((type, index) => {
          const isActive = activeBlockType === type;
          return (
            <div 
              key={type}
              onClick={(e) => {
                e.stopPropagation();
                setActiveBlockType(type);
              }}
              className={`relative w-14 h-14 cursor-pointer flex items-center justify-center transition-all ${
                isActive 
                  ? 'border-[4px] border-white/80 bg-white/10' 
                  : 'border-[4px] border-transparent hover:bg-white/5'
              }`}
            >
              <div 
                className="w-8 h-8 border-[3px] border-[#0a0a0a]"
                style={{ backgroundColor: blockTypesMap[type] }}
              />
              <span className="absolute bottom-1 right-1 text-[10px] text-white">
                {index + 1}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 text-[12px] tracking-[0.2em] text-white/60 uppercase drop-shadow-md">
        {activeBlockType}
      </div>
    </div>
  );
};
