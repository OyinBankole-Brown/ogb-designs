import React from 'react';
import { Star } from 'lucide-react';

const TrustBar = ({ text, logos, theme }) => {
  // CRASH PROTECTION: 
  // If logos is undefined or empty, stop here. Do not try to render.
  if (!logos || logos.length === 0) return null;

  // We duplicate the logos to create the infinite loop effect
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className={`py-10 border-b overflow-hidden ${theme.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
      <div className="max-w-6xl mx-auto px-6 text-center mb-8">
        <p className={`text-xs font-bold tracking-[0.2em] uppercase ${theme.darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
          {text}
        </p>
      </div>

      {/* THE SCROLLING CONTAINER */}
      <div className="relative w-full flex overflow-hidden mask-gradient">
        {/* We use inline styles for the animation to avoid Tailwind config headaches */}
        <div 
          className="flex gap-16 items-center whitespace-nowrap"
          style={{
            animation: 'infinite-scroll 30s linear infinite',
            width: 'max-content'
          }}
        >
          {duplicatedLogos.map((logo, index) => (
            <span 
              key={index} 
              className={`text-xl md:text-2xl font-bold flex items-center gap-2 opacity-50 grayscale transition-all hover:grayscale-0 hover:opacity-100 cursor-default ${theme.darkMode ? 'text-gray-300' : 'text-gray-800'}`}
            >
              {logo.includes('★') && <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />}
              {logo.replace('★★★★★', '')}
            </span>
          ))}
        </div>

        {/* FADE GRADIENTS */}
        <div className={`absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-${theme.darkMode ? 'gray-900' : 'white'} to-transparent z-10`}></div>
        <div className={`absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-${theme.darkMode ? 'gray-900' : 'white'} to-transparent z-10`}></div>
      </div>

      {/* DEFINING THE ANIMATION */}
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default TrustBar;