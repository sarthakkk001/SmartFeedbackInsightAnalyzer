import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Lock, 
  Mail, 
  User, 
  Eye, 
  EyeOff, 
  BrainCircuit, 
  Tag, 
  PieChart, 
  TrendingUp, 
  HelpCircle,
  Building,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Student');
  const [department, setDepartment] = useState('Computer Science');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegistering) {
        await register({ name, email, password, role, department });
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoRole) => {
    setIsRegistering(false);
    setError('');
    if (demoRole === 'admin') {
      setEmail('admin@college.edu');
      setPassword('admin123');
    } else {
      setEmail('student@college.edu');
      setPassword('student123');
    }
  };

  return (
    <div className="min-h-screen bg-[#070e1e] text-slate-100 flex flex-col justify-between relative overflow-hidden font-sans select-none">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/40">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-sm sm:text-base tracking-wider text-white">
              SMART FEEDBACK INSIGHT ANALYZER
            </span>
            <p className="text-[10px] text-blue-400 font-semibold tracking-widest uppercase">
              AI Powered Campus Intelligence
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            alert(
              "Demo Accounts Available:\n\nAdmin: Dr. Sarthak Chaudhari (admin@college.edu / admin123)\nStudent: Rohit (student@college.edu / student123)"
            )
          }
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/60 transition"
        >
          <HelpCircle className="w-4 h-4 text-blue-400" />
          <span>Help Center</span>
        </button>
      </header>

      {/* Main Split Grid (Matching Mockup Screen 1) */}
      <main className="w-full max-w-7xl mx-auto px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 flex-1">
        
        {/* Left Column: Network Graph Hero & Feature Badges */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          {/* Interactive Constellation / Node Network Graphic */}
          <div className="relative w-full max-w-lg aspect-[16/10] mb-8 rounded-3xl bg-gradient-to-b from-blue-950/30 via-slate-900/40 to-blue-900/15 border border-blue-500/20 p-6 flex items-center justify-center overflow-hidden shadow-2xl backdrop-blur-sm">
            {/* SVG Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <line x1="22%" y1="28%" x2="50%" y2="50%" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="50%" y1="50%" x2="78%" y2="30%" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="50%" y1="50%" x2="32%" y2="76%" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="50%" y1="50%" x2="74%" y2="74%" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="22%" y1="28%" x2="32%" y2="76%" stroke="#38bdf8" strokeWidth="1" opacity="0.3" />
              <line x1="78%" y1="30%" x2="74%" y2="74%" stroke="#38bdf8" strokeWidth="1" opacity="0.3" />
            </svg>

            {/* Floating Network Nodes */}
            <div className="relative w-full h-full">
              {/* Student Node 1 */}
              <div className="absolute left-[15%] top-[18%] flex flex-col items-center group">
                <div className="w-11 h-11 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 font-bold text-xs shadow-lg shadow-amber-500/20 group-hover:scale-110 transition">
                  <User className="w-5 h-5" />
                </div>
                <span className="text-[10px] text-amber-300 font-bold mt-1 bg-amber-950/80 px-2 py-0.5 rounded-full border border-amber-500/30">
                  Rohit
                </span>
              </div>

              {/* Central ML Core Node */}
              <div className="absolute left-[44%] top-[38%] flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 border-2 border-blue-400 flex items-center justify-center text-white font-bold text-sm shadow-2xl shadow-blue-500/60 animate-pulse">
                  <BrainCircuit className="w-8 h-8" />
                </div>
                <span className="mt-1 text-[11px] font-bold text-blue-200 bg-blue-950/90 px-2.5 py-0.5 rounded-full border border-blue-400/40">
                  Scikit-Learn ML
                </span>
              </div>

              {/* Faculty / Admin Node */}
              <div className="absolute right-[15%] top-[20%] flex flex-col items-center group">
                <div className="w-11 h-11 rounded-full bg-purple-500/20 border-2 border-purple-400 flex items-center justify-center text-purple-300 font-bold text-xs shadow-lg shadow-purple-500/20 group-hover:scale-110 transition">
                  <User className="w-5 h-5" />
                </div>
                <span className="text-[10px] text-purple-300 font-bold mt-1 bg-purple-950/80 px-2 py-0.5 rounded-full border border-purple-500/30">
                  Dr. Sarthak
                </span>
              </div>

              {/* Campus Node */}
              <div className="absolute left-[26%] bottom-[12%] flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-300 font-bold text-xs shadow-lg shadow-emerald-500/20">
                  <Building className="w-5 h-5" />
                </div>
                <span className="text-[10px] text-emerald-300 font-bold mt-1 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  Campus
                </span>
              </div>

              {/* Decision Node */}
              <div className="absolute right-[18%] bottom-[14%] flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-sky-500/20 border-2 border-sky-400 flex items-center justify-center text-sky-300 font-bold text-xs shadow-lg shadow-sky-500/20">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-[10px] text-sky-300 font-bold mt-1 bg-sky-950/80 px-2 py-0.5 rounded-full border border-sky-500/30">
                  Insights
                </span>
              </div>

              {/* Center badge */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-2 bg-slate-900/90 border border-slate-700/80 rounded-full px-3 py-1 flex items-center gap-1.5 shadow">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-[11px] font-semibold text-slate-300">12 AI categories analyzed</span>
              </div>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]">
            Turn Student Feedback into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">Meaningful Insights</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
            Analyze institutional sentiments, identify key departmental concerns, and predict satisfaction trends with high precision.
          </p>

          {/* 4 Feature Badges (Matching Mockup Screen 1) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8 w-full max-w-xl">
            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center hover:border-blue-500/40 transition">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-2">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-200">Sentiment Analysis</span>
            </div>

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center hover:border-emerald-500/40 transition">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2">
                <Tag className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-200">Issue Classification</span>
            </div>

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center hover:border-indigo-500/40 transition">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-2">
                <PieChart className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-200">Data Visualization</span>
            </div>

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-center hover:border-purple-500/40 transition">
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-2">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-200">Better Decision Making</span>
            </div>
          </div>

        </div>

        {/* Right Column: Floating Auth Card (Matching Mockup Screen 1) */}
        <div className="lg:col-span-5 w-full max-w-md mx-auto">
          <div className="bg-[#0f1a33]/90 border border-slate-700/80 rounded-3xl p-7 sm:p-8 shadow-2xl backdrop-blur-xl relative">
            
            <div className="text-left mb-6">
              <h3 className="text-2xl font-black text-white tracking-tight">
                {isRegistering ? 'Create Student Account' : 'Welcome Back'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isRegistering ? 'Register to start submitting feedback' : 'Login to access your feedback dashboard'}
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegistering && (
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohit"
                      className="w-full bg-[#091224] border border-slate-700/80 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Email or Username</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@college.edu or student@college.edu"
                    className="w-full bg-[#091224] border border-slate-700/80 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#091224] border border-slate-700/80 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isRegistering && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Role</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-[#091224] border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Student">Student</option>
                      <option value="Faculty">Faculty</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-[#091224] border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Computer Science">Computer Science</option>
                      <option value="IT">IT</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Civil">Civil</option>
                      <option value="Electrical">Electrical</option>
                    </select>
                  </div>
                </div>
              )}

              {!isRegistering && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-0 w-3.5 h-3.5"
                    />
                    <span>Remember me</span>
                  </label>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      alert("Demo Logins:\nAdmin: admin@college.edu / admin123\nStudent: student@college.edu / student123");
                    }}
                    className="text-blue-400 hover:text-blue-300 font-semibold"
                  >
                    Forgot password?
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wider transition shadow-lg shadow-blue-600/40 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
              >
                {loading ? 'Processing...' : (isRegistering ? 'Register Account' : 'Login')}
              </button>
            </form>

            {/* Quick 1-Click Demo Buttons with Dr. Sarthak Chaudhari and Rohit */}
            <div className="mt-5 pt-4 border-t border-slate-800 text-center">
              <p className="text-[11px] text-slate-400 font-medium mb-2.5">
                ⚡ Quick 1-Click Instant Demo Login:
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="px-3 py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 text-[11px] font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  Dr. Sarthak (Admin)
                </button>

                <button
                  type="button"
                  onClick={() => fillDemo('student')}
                  className="px-3 py-2 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 border border-blue-500/30 text-[11px] font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  Rohit (Student)
                </button>
              </div>
            </div>

            {/* Toggle Mode */}
            <p className="text-center text-xs text-slate-400 mt-5">
              {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setError('');
                }}
                className="text-blue-400 hover:text-blue-300 font-bold ml-1"
              >
                {isRegistering ? 'Login here' : 'Register here'}
              </button>
            </p>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-xs text-slate-500 z-10 border-t border-slate-900 bg-[#060c1a]">
        © 2026 Smart Feedback Insight Analyzer • React.js + Flask + Scikit-Learn + MySQL 8.0
      </footer>
    </div>
  );
};

export default Login;
