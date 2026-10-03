import React from 'react';
import { Search, Bell, HelpCircle, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ title, subtitle }) => {
  const { user, isAdmin } = useAuth();

  const displayName = user?.name || (isAdmin ? 'Dr. Sarthak Chaudhari' : 'Rohit');
  const displayRole = user?.role || (isAdmin ? 'Admin' : 'Student');
  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-16 border-b border-slate-800/80 bg-[#0c1527] px-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      <div>
        {title && <h2 className="text-base font-bold text-white tracking-tight">{title}</h2>}
        {subtitle && <p className="text-[11px] text-slate-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3.5">
        {/* Quick Search */}
        <div className="relative hidden md:block">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search feedback, faculty..."
            className="bg-[#131e38] border border-slate-700/70 rounded-full pl-8 pr-4 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 w-56 transition shadow-inner"
          />
        </div>

        {/* Help Center */}
        <button
          onClick={() =>
            alert(
              "Smart Feedback Insight Analyzer\n\nAdmin: Dr. Sarthak Chaudhari (admin@college.edu)\nStudent: Rohit (student@college.edu)\n\nFeatures:\n- Real-time TF-IDF & ML Sentiment Analysis\n- Multi-category Institutional Tagging\n- Trend Forecasting and Action Items"
            )
          }
          className="flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-slate-800/60 transition"
        >
          <HelpCircle className="w-4 h-4 text-slate-400" />
          <span className="hidden sm:inline">Help Center</span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-blue-500 absolute top-1.5 right-1.5 ring-2 ring-[#0c1527]" />
        </button>

        {/* User Profile Pill */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-blue-500/30 shadow">
            {initials}
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-bold text-white leading-tight">{displayName}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className={`text-[10px] font-semibold ${isAdmin ? 'text-purple-400' : 'text-blue-400'}`}>
                {displayRole}
              </span>
              <span className="text-[10px] text-slate-500">• {user?.department || 'Computer Science'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
