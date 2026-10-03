import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  RefreshCw,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import SentimentBadge from '../components/SentimentBadge';
import { analyticsAPI } from '../services/api';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  const fetchOverview = async () => {
    try {
      setLoading(true);
      const res = await analyticsAPI.getOverview();
      setData(res.data);
    } catch (err) {
      console.error("Failed to load dashboard overview:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const donutColors = ['#10B981', '#3B82F6', '#EF4444'];

  return (
    <div className="flex min-h-screen bg-[#f4f6fb] text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar title="Dashboard" subtitle="Overview of student feedback and key insights" />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {/* Top Bar matching Mockup Screen 2 */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Dashboard
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  Live Analytics
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Overview of student feedback, sentiment classification, and key institutional metrics
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/90 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 shadow-inner">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-transparent focus:outline-none cursor-pointer text-slate-700 font-medium"
                >
                  <option value="Last 7 Days">Last 7 Days</option>
                  <option value="Last 30 Days">Last 30 Days</option>
                  <option value="This Semester">This Semester</option>
                  <option value="All Time">All Time</option>
                </select>
              </div>

              <button
                onClick={fetchOverview}
                className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition border border-blue-200 shadow-sm"
                title="Refresh metrics"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Top 3 Stat Cards (Matching Mockup Screen 2) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. Total Feedback */}
            <StatCard
              title="Total Feedback"
              value={data ? data.total_feedback : '248'}
              change="12%"
              isPositive={true}
              subtitle="Total responses collected across all departments"
            >
              <div className="h-12 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data?.trend || []}>
                    <defs>
                      <linearGradient id="blueSpark" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="feedback" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#blueSpark)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </StatCard>

            {/* 2. Sentiment Breakdown */}
            <StatCard
              title="Sentiment Breakdown"
              value={data ? `${data.sentiment_breakdown?.positive}%` : '68%'}
              change="6%"
              isPositive={true}
              subtitle="Dominant positive sentiment index"
            >
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Pos: {data?.sentiment_breakdown?.counts?.Positive || 0}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
                  Neu: {data?.sentiment_breakdown?.counts?.Neutral || 0}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
                  Neg: {data?.sentiment_breakdown?.counts?.Negative || 0}
                </span>
              </div>
            </StatCard>

            {/* 3. Feedback vs Total Curve */}
            <StatCard
              title="Feedback vs Total"
              value={`${data ? data.total_feedback : 248} / 300`}
              change="Monthly Target"
              isPositive={true}
              subtitle="82% target participation completed"
            >
              <div className="h-12 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data?.trend || []}>
                    <Line type="monotone" dataKey="feedback" stroke="#2563EB" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="total" stroke="#9333EA" strokeWidth={2} strokeDasharray="3 3" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </StatCard>

          </div>

          {/* Middle Row: Sentiment Distribution & Feedback by Category (Matching Mockup Screen 2) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Donut Chart Card: Sentiment Distribution */}
            <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Sentiment Distribution
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Percentage ratio of student sentiment evaluated by Scikit-Learn NLP
                </p>
              </div>

              <div className="h-60 my-2 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data?.sentiment_distribution || [
                        { name: 'Positive', value: 60, percentage: 60 },
                        { name: 'Neutral', value: 20, percentage: 20 },
                        { name: 'Negative', value: 20, percentage: 20 }
                      ]}
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {(data?.sentiment_distribution || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={donutColors[index % donutColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Donut Core */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-black text-slate-900">
                    {data?.sentiment_breakdown?.positive || 68}%
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Positive
                  </span>
                </div>
              </div>

              {/* Legend matching Mockup Screen 2 */}
              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-100 text-center">
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[11px] font-bold text-slate-600">Positive</span>
                  </div>
                  <p className="text-sm font-extrabold text-emerald-700">
                    {data?.sentiment_breakdown?.positive || 60}%
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100">
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-[11px] font-bold text-slate-600">Neutral</span>
                  </div>
                  <p className="text-sm font-extrabold text-blue-700">
                    {data?.sentiment_breakdown?.neutral || 20}%
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-100">
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="text-[11px] font-bold text-slate-600">Negative</span>
                  </div>
                  <p className="text-sm font-extrabold text-rose-700">
                    {data?.sentiment_breakdown?.negative || 20}%
                  </p>
                </div>
              </div>
            </div>

            {/* Horizontal Stacked Progress Bars: Feedback by Category (Matching Mockup Screen 2) */}
            <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                    Feedback by Category
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Sentiment proportions per institutional domain
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="flex items-center gap-1 text-emerald-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Positive
                  </span>
                  <span className="flex items-center gap-1 text-blue-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Neutral
                  </span>
                  <span className="flex items-center gap-1 text-rose-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Negative
                  </span>
                </div>
              </div>

              {/* Progress bars list */}
              <div className="space-y-4 my-auto">
                {(data?.category_breakdown || [
                  { category: 'Faculty', positive: 65, neutral: 15, negative: 20 },
                  { category: 'Infrastructure', positive: 40, neutral: 25, negative: 35 },
                  { category: 'Academics', positive: 70, neutral: 18, negative: 12 },
                  { category: 'Facilities', positive: 50, neutral: 20, negative: 30 },
                  { category: 'Campus Services', positive: 45, neutral: 35, negative: 20 },
                  { category: 'Others', positive: 60, neutral: 20, negative: 20 },
                ]).map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-800">{item.category}</span>
                      <span className="text-slate-400 font-medium text-[11px]">
                        {item.positive}% pos • {item.neutral}% neu • {item.negative}% neg
                      </span>
                    </div>

                    {/* Segmented Bar with embedded % tags */}
                    <div className="w-full h-4 bg-slate-100 rounded-full flex overflow-hidden shadow-inner border border-slate-200/60">
                      <div
                        style={{ width: `${item.positive}%` }}
                        className="bg-emerald-500 hover:brightness-105 transition-all duration-300 flex items-center justify-center text-[10px] font-bold text-white leading-none"
                        title={`Positive: ${item.positive}%`}
                      >
                        {item.positive >= 15 ? `${item.positive}%` : ''}
                      </div>
                      <div
                        style={{ width: `${item.neutral}%` }}
                        className="bg-blue-500 hover:brightness-105 transition-all duration-300 flex items-center justify-center text-[10px] font-bold text-white leading-none"
                        title={`Neutral: ${item.neutral}%`}
                      >
                        {item.neutral >= 15 ? `${item.neutral}%` : ''}
                      </div>
                      <div
                        style={{ width: `${item.negative}%` }}
                        className="bg-rose-500 hover:brightness-105 transition-all duration-300 flex items-center justify-center text-[10px] font-bold text-white leading-none"
                        title={`Negative: ${item.negative}%`}
                      >
                        {item.negative >= 15 ? `${item.negative}%` : ''}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex justify-between items-center mt-3">
                <span className="font-medium">6 core operational departments monitored</span>
                <span className="text-blue-600 font-bold hover:underline cursor-pointer">
                  Deep Category Breakdown →
                </span>
              </div>
            </div>

          </div>

          {/* Bottom Feedback Volume Chart */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Feedback Inflow Trajectory
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Daily submissions tracked against cumulative responses
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-blue-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> New Submissions
                </span>
                <span className="flex items-center gap-1.5 text-purple-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-600" /> Cumulative
                </span>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.trend || []}>
                  <defs>
                    <linearGradient id="feedColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="totalColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#9333EA" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#9333EA" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                  />
                  <Area type="monotone" dataKey="feedback" name="New Submissions" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#feedColor)" />
                  <Area type="monotone" dataKey="total" name="Cumulative Processed" stroke="#9333EA" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#totalColor)" />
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
