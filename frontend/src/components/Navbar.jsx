import React from 'react';
import { Search, Bell, Shield, GraduationCap, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ title, subtitle }) => {
  const { user, isAdmin, isFaculty } = useAuth();

  const displayName = user?.name || (isAdmin ? 'Dr. Sarthak Chaudhari' : 'Rohit Kumar');
  const displayRole = user?.role || (isAdmin ? 'Admin' : 'Student');
  const dept = user?.department || 'General';

  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      <div>
        {title && <h2 className="text-base font-bold text-slate-900 tracking-tight">{title}</h2>}
        {subtitle && <p className="text-[11px] text-slate-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3.5">
        {/* Department Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
          {isFaculty ? (
            <GraduationCap className="w-3.5 h-3.5 text-brand-600" />
          ) : isAdmin ? (
            <Shield className="w-3.5 h-3.5 text-purple-600" />
          ) : (
            <User className="w-3.5 h-3.5 text-emerald-600" />
          )}
          <span>{isAdmin ? 'All Departments (Super Admin)' : `Dept: ${dept}`}</span>
        </div>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition border border-slate-200"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-brand-600 absolute top-1.5 right-1.5" />
        </button>

        {/* User Profile Pill */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            {initials}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-slate-900 leading-tight">{displayName}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span
                className={`text-[10px] font-semibold ${
                  isAdmin
                    ? 'text-purple-600'
                    : isFaculty
                    ? 'text-brand-600'
                    : 'text-emerald-600'
                }`}
              >
                {displayRole}
              </span>
              <span className="text-[10px] text-slate-400">• {dept}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
