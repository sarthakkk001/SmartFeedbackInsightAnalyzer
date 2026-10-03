import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Send, 
  Table2, 
  BarChart3, 
  Users, 
  LogOut,
  Sparkles,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Submit Feedback', path: '/submit', icon: Send },
    { name: 'View Feedback', path: '/feedback', icon: Table2 },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    ...(isAdmin ? [{ name: 'Users', path: '/users', icon: Users }] : []),
  ];

  return (
    <aside className="w-64 bg-[#0a1224] border-r border-slate-800/80 flex flex-col justify-between shrink-0 select-none min-h-screen z-30">
      {/* Brand Header */}
      <div>
        <div className="p-5 flex items-center gap-3 border-b border-slate-800/80">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight leading-tight">
              Smart Feedback
            </h1>
            <p className="text-[11px] text-blue-400 font-semibold">Insight Analyzer</p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3.5 space-y-1.5 mt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer User Profile & Logout */}
      <div className="p-3.5 border-t border-slate-800/80">
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 mb-2.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Account</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
              isAdmin 
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
            }`}>
              {user?.role || 'Guest'}
            </span>
          </div>

          <p className="text-xs font-bold text-white truncate">
            {user?.name || (isAdmin ? 'Dr. Sarthak Chaudhari' : 'Rohit')}
          </p>
          <p className="text-[11px] text-slate-400 truncate">{user?.email || 'admin@college.edu'}</p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
