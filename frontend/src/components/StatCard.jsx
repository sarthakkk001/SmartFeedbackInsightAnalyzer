import React from 'react';

const StatCard = ({ title, value, change, isPositive = true, subtitle, children }) => {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{title}</p>
          {change && (
            <span
              className={`inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full border ${
                isPositive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200'
              }`}
            >
              {isPositive ? '↑' : '↓'} {change}
            </span>
          )}
        </div>

        <div className="mt-2">
          <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</h3>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
      </div>

      {children && (
        <div className="mt-4 pt-3 border-t border-slate-100">
          {children}
        </div>
      )}
    </div>
  );
};

export default StatCard;
