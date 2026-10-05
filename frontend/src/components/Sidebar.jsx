import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Send, 
  Table2, 
  BarChart3, 
  Users, 
  LogOut,
  GraduationCap,
  Globe
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

import BrandLogo from './BrandLogo';

const Sidebar = () => {
  const { user, logout, isAdmin, isFaculty, isStudent } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Dynamic role-aware navigation
  let navItems = [];
  if (isFaculty) {
    navItems = [
      { name: 'Faculty Scorecard', path: '/faculty', icon: GraduationCap },
      { name: 'Department Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Department Feedback', path: '/feedback', icon: Table2 },
      { name: 'Department Analytics', path: '/analytics', icon: BarChart3 },
      { name: 'Manage Students', path: '/users', icon: Users },
      { name: 'Submit Feedback', path: '/submit', icon: Send },
    ];
  } else if (isAdmin) {
    navItems = [
      { name: 'Super Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Faculty Portals', path: '/faculty', icon: GraduationCap },
      { name: 'All Feedback Ledger', path: '/feedback', icon: Table2 },
      { name: 'System Analytics', path: '/analytics', icon: BarChart3 },
      { name: 'User Management', path: '/users', icon: Users },
      { name: 'Submit Feedback', path: '/submit', icon: Send },
    ];
  } else {
    // Student - strictly limited to feedback operations
    navItems = [
      { name: 'My Department Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Submit Feedback', path: '/submit', icon: Send },
      { name: 'View Department Feedback', path: '/feedback', icon: Table2 },
    ];
  }

  const roleBadgeStyle = isAdmin
    ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
    : isFaculty
    ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0 select-none min-h-screen z-30">
      {/* Brand Header */}
      <div>
        <Link
          to="/"
          title="Return to Public Home"
          className="p-5 flex items-center gap-3 border-b border-slate-800 hover:bg-slate-800/40 transition group cursor-pointer"
        >
          <BrandLogo size="sm" theme="dark" subtitleText="Academic Intelligence" />
        </Link>

        {/* Navigation Items */}
        <nav className="p-3.5 space-y-1 mt-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
          >
            <Globe className="w-4 h-4 shrink-0 text-brand-400" />
            <span>Public Home</span>
          </Link>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-500/25'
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
      <div className="p-3.5 border-t border-slate-800">
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 mb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
              {user?.department ? `Dept: ${user.department}` : 'Campus System'}
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border ${roleBadgeStyle}`}>
              {user?.role || 'Guest'}
            </span>
          </div>

          <p className="text-xs font-bold text-white truncate">
            {user?.name || (isAdmin ? 'Dr. Sarthak Chaudhari' : 'Rohit Kumar')}
          </p>
          <p className="text-[11px] text-slate-400 truncate">{user?.email || 'admin@college.edu'}</p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
