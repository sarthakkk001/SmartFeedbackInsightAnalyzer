import React from 'react';

const SentimentBadge = ({ sentiment, score, className = '' }) => {
  const norm = (sentiment || 'Neutral').toLowerCase();

  let badgeStyle = 'bg-blue-50 text-blue-700 border-blue-200';
  let dotStyle = 'bg-blue-500';

  if (norm === 'positive') {
    badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200';
    dotStyle = 'bg-emerald-500';
  } else if (norm === 'negative') {
    badgeStyle = 'bg-rose-50 text-rose-700 border-rose-200';
    dotStyle = 'bg-rose-500';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${badgeStyle} shadow-sm ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
      <span>{sentiment}</span>
      {score !== undefined && score !== null && (
        <span className="opacity-75 font-mono text-[10px]">
          ({score > 0 ? `+${score}` : score})
        </span>
      )}
    </span>
  );
};

export default SentimentBadge;
