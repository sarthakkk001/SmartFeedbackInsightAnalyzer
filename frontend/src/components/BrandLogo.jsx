import React from 'react';

const BrandLogo = ({ 
  size = 'md', 
  theme = 'light', // 'light' or 'dark'
  showSubtitle = true,
  subtitleText = 'College Feedback Platform',
  className = ''
}) => {
  const iconSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl',
    xl: 'w-16 h-16 rounded-3xl',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Visual Logo Mark */}
      <div 
        className={`${iconSizes[size] || iconSizes.md} bg-gradient-to-tr from-brand-600 via-blue-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-brand-500/25 ring-1 ring-white/30 shrink-0 transform transition-transform duration-300 group-hover:scale-105`}
      >
        <svg 
          viewBox="0 0 100 100" 
          className="w-3/5 h-3/5" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Neural Brain & Feedback Spark Path */}
          <path 
            d="M34 26C25 26 18 33 18 42C18 47 20 51 24 54C20 58 18 63 18 68C18 77 24 84 33 84" 
            stroke="white" 
            strokeWidth="5" 
            strokeLinecap="round" 
          />
          <path 
            d="M66 26C75 26 82 33 82 42C82 47 80 51 76 54C80 58 82 63 82 68C82 77 76 84 67 84" 
            stroke="white" 
            strokeWidth="5" 
            strokeLinecap="round" 
          />
          {/* Signal connections */}
          <line x1="34" y1="38" x2="50" y2="44" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="38" x2="50" y2="44" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <line x1="50" y1="44" x2="50" y2="70" stroke="white" strokeWidth="4" strokeLinecap="round" />
          <line x1="32" y1="68" x2="50" y2="70" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="68" x2="50" y2="70" stroke="white" strokeWidth="3" strokeLinecap="round" />
          {/* Core Nodes */}
          <circle cx="34" cy="38" r="4" fill="white" />
          <circle cx="66" cy="38" r="4" fill="white" />
          <circle cx="50" cy="44" r="5" fill="#38bdf8" stroke="white" strokeWidth="2.5" />
          <circle cx="32" cy="68" r="4" fill="white" />
          <circle cx="68" cy="68" r="4" fill="white" />
          <circle cx="50" cy="70" r="5" fill="#38bdf8" stroke="white" strokeWidth="2.5" />
          {/* Insight star */}
          <path d="M78 16L80 21L85 23L80 25L78 30L76 25L71 23L76 21Z" fill="#fef08a" />
        </svg>
      </div>

      {/* Typography Brand Name */}
      <div className="leading-tight">
        <div className={`font-extrabold tracking-tight ${textSizes[size] || textSizes.md} ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
          Smart<span className="text-brand-600">Feedback</span>
        </div>
        {showSubtitle && (
          <div className={`text-[11px] font-medium tracking-tight ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
            {subtitleText}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
