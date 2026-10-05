import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  RefreshCw, 
  GraduationCap, 
  ChevronRight,
  Filter,
  CheckCircle2,
  UserCheck,
  Send,
  Table2,
  Download,
  ShieldCheck,
  BrainCircuit,
  Users,
  Award,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  AreaChart, 
  Area 
} from 'recharts';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import { analyticsAPI, DEPARTMENTS } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, isAdmin, isFaculty, isStudent } = useAuth();

  const [selectedDept, setSelectedDept] = useState(
    (isFaculty || isStudent) ? (user?.department || 'CSE') : 'All Departments'
  );
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  const fetchOverview = async (dept) => {
    try {
      setLoading(true);
      const queryDept = (isFaculty || isStudent) ? user?.department : (dept === 'All Departments' ? '' : dept);
      const res = await analyticsAPI.getOverview({ department: queryDept });
      setData(res.data);
    } catch (err) {
      console.error("Failed to load dashboard overview:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const deptToFetch = (isFaculty || isStudent) ? user?.department : selectedDept;
    fetchOverview(deptToFetch);
  }, [selectedDept, isFaculty, isStudent, user?.department]);

  const donutColors = ['#059669', '#0284c7', '#e11d48'];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar 
          title={isStudent ? `${user?.department || 'Department'} Student Portal` : isFaculty ? `${user?.department} Faculty Hub` : 'Institutional Dashboard'} 
          subtitle="Real-time sentiment classification and feedback metrics powered by NLP" 
        />

        <main className="p-5 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {/* =========================================================================
              STUDENT SPECIFIC BANNER: High Polish, Enrolled Branch Only
          ========================================================================== */}
          {isStudent && (
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-50 rounded-full blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none"></div>
              
              <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200">
                      <UserCheck className="w-3.5 h-3.5 text-brand-600" />
                      Enrolled: {user?.department || 'CSE'} Engineering
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      100% Anonymous Submissions
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Welcome, {user?.name || 'Student'}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                    You have isolated student access to <strong>{user?.department || 'CSE'}</strong> department analytics. Submit confidential course evaluations to help improve teaching and laboratory infrastructure.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                  <Link
                    to="/submit"
                    className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit New Feedback</span>
                  </Link>
                  <Link
                    to="/feedback"
                    className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold transition"
                  >
                    <Table2 className="w-4 h-4 text-slate-600" />
                    <span>View Branch Reviews</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              FACULTY SPECIFIC BANNER: Department Management Shortcuts
          ========================================================================== */}
          {isFaculty && (
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none"></div>

              <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200">
                      <GraduationCap className="w-3.5 h-3.5 text-brand-600" />
                      Department of {user?.department}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      Faculty Administration Module
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Welcome, Professor {user?.name || 'Faculty Member'}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                    Access real-time student sentiment scores and manage student accounts strictly within <strong>{user?.department}</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                  <Link
                    to="/faculty"
                    className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition shadow-sm"
                  >
                    <Award className="w-4 h-4" />
                    <span>Faculty Scorecard</span>
                  </Link>
                  <Link
                    to="/users"
                    className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold transition"
                  >
                    <Users className="w-4 h-4 text-slate-600" />
                    <span>Manage Students</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              SUPER ADMIN / TOP CONTROL BAR
          ========================================================================== */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                  {isAdmin ? 'Campus-Wide Executive Overview' : `${selectedDept} Department Insights`}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-brand-50 text-brand-700 border border-brand-200">
                  {selectedDept}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Evaluation metrics classified via TF-IDF & Support Vector Machine NLP
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Department Dropdown for Super Admin */}
              {isAdmin && (
                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                  <Filter className="w-3.5 h-3.5 text-brand-600" />
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="bg-transparent focus:outline-none cursor-pointer text-slate-700 font-medium"
                  >
                    <option value="All Departments">All Departments</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-transparent focus:outline-none cursor-pointer text-slate-700 font-medium"
                >
                  <option value="Last 7 Days">Last 7 Days</option>
                  <option value="Last 30 Days">Last 30 Days</option>
                  <option value="This Semester">This Semester</option>
                </select>
              </div>

              <button
                onClick={() => fetchOverview(selectedDept)}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition border border-slate-200 cursor-pointer"
                title="Refresh metrics"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-brand-600' : ''}`} />
              </button>
            </div>
          </div>

          {/* =========================================================================
              TOP 3 UNIFIED STAT CARDS
          ========================================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Total Feedback Volume"
              value={data ? data.total_feedback : '0'}
              change="Verified"
              isPositive={true}
              subtitle={`Total evaluations processed for ${selectedDept}`}
            >
              <div className="h-10 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data?.trend || []}>
                    <defs>
                      <linearGradient id="sparkBrand" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="feedback" stroke="#0284c7" strokeWidth={2} fillOpacity={1} fill="url(#sparkBrand)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </StatCard>

            <StatCard
              title="Positive Sentiment Index"
              value={data ? `${data.sentiment_breakdown?.positive}%` : '0%'}
              change={`${data?.avg_rating || '4.0'} ★ Rating`}
              isPositive={true}
              subtitle="NLP evaluated student approval rate"
            >
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {data?.sentiment_breakdown?.counts?.Positive || 0} Positive
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 border border-slate-200">
                  {data?.sentiment_breakdown?.counts?.Neutral || 0} Neutral
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
                  {data?.sentiment_breakdown?.counts?.Negative || 0} Negative
                </span>
              </div>
            </StatCard>

            <StatCard
              title="Average Satisfaction"
              value={`${data?.avg_rating || '4.2'} / 5.0`}
              change="Good Standing"
              isPositive={true}
              subtitle="Overall departmental satisfaction score"
            >
              <div className="w-full bg-slate-100 h-2.5 rounded-full mt-3 overflow-hidden border border-slate-200/60">
                <div
                  className="bg-brand-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, ((data?.avg_rating || 4) / 5) * 100)}%` }}
                />
              </div>
            </StatCard>
          </div>

          {/* =========================================================================
              MIDDLE ROW: Sentiment Distribution Donut & Category Breakdown
          ========================================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Donut Chart: Sentiment Distribution */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Sentiment Distribution
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  NLP emotional classification ratio for {selectedDept}
                </p>
              </div>

              <div className="h-60 my-2 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data?.sentiment_distribution || [
                        { name: 'Positive', value: 65, percentage: 65 },
                        { name: 'Neutral', value: 20, percentage: 20 },
                        { name: 'Negative', value: 15, percentage: 15 }
                      ]}
                      innerRadius={62}
                      outerRadius={88}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {(data?.sentiment_distribution || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={donutColors[index % donutColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-black text-slate-900">
                    {data?.sentiment_breakdown?.positive || 0}%
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Positive
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-100 text-center">
                <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-100">
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-slate-600">Positive</span>
                  </div>
                  <p className="text-sm font-black text-emerald-700">
                    {data?.sentiment_breakdown?.positive || 0}%
                  </p>
                </div>

                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-slate-500" />
                    <span className="text-xs font-bold text-slate-600">Neutral</span>
                  </div>
                  <p className="text-sm font-black text-slate-700">
                    {data?.sentiment_breakdown?.neutral || 0}%
                  </p>
                </div>

                <div className="p-2.5 rounded-2xl bg-rose-50 border border-rose-100">
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="text-xs font-bold text-slate-600">Negative</span>
                  </div>
                  <p className="text-sm font-black text-rose-700">
                    {data?.sentiment_breakdown?.negative || 0}%
                  </p>
                </div>
              </div>
            </div>

            {/* Horizontal Stacked Bars: Feedback by Category */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                    Feedback by Institutional Category
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Sentiment breakdown across key operational dimensions
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs font-bold">
                  <span className="flex items-center gap-1 text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Pos
                  </span>
                  <span className="flex items-center gap-1 text-slate-600">
                    <span className="w-2 h-2 rounded-full bg-slate-400" /> Neu
                  </span>
                  <span className="flex items-center gap-1 text-rose-700">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> Neg
                  </span>
                </div>
              </div>

              <div className="space-y-4 my-auto">
                {(data?.category_breakdown || []).map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-800">{item.category}</span>
                      <span className="text-slate-400 font-semibold text-[11px]">
                        {item.total} entries • {item.positive}% approval
                      </span>
                    </div>

                    <div className="w-full h-3 bg-slate-100 rounded-full flex overflow-hidden border border-slate-200/60">
                      <div
                        style={{ width: `${item.positive}%` }}
                        className="bg-emerald-500 transition-all duration-300"
                        title={`Positive: ${item.positive}%`}
                      />
                      <div
                        style={{ width: `${item.neutral}%` }}
                        className="bg-slate-400 transition-all duration-300"
                        title={`Neutral: ${item.neutral}%`}
                      />
                      <div
                        style={{ width: `${item.negative}%` }}
                        className="bg-rose-500 transition-all duration-300"
                        title={`Negative: ${item.negative}%`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex justify-between items-center mt-3">
                <span className="font-medium">Filtered to {selectedDept}</span>
                <Link to="/feedback" className="text-brand-600 font-bold hover:underline flex items-center gap-1">
                  <span>View Full Feedback Ledger</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

          {/* =========================================================================
              BOTTOM ROW: Feedback Volume Trajectory
          ========================================================================== */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Feedback Submission Velocity
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Submission trajectory timeline for {selectedDept}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold text-brand-600">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                <span>Responses Tracked</span>
              </div>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.trend || []}>
                  <defs>
                    <linearGradient id="feedColorBrand" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="feedback" stroke="#0284c7" strokeWidth={2.5} fillOpacity={1} fill="url(#feedColorBrand)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;
