import React, { useState, useEffect } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  BarChart3, 
  ChevronDown as DownIcon, 
  ChevronUp as UpIcon, 
  Calendar as CalendarIcon, 
  Filter,
  GraduationCap
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { analyticsAPI, DEPARTMENTS } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Analytics = () => {
  const { user, isAdmin, isFaculty } = useAuth();

  const [selectedDept, setSelectedDept] = useState(
    isFaculty ? (user?.department || 'CSE') : 'All Departments'
  );
  const [activeTab, setActiveTab] = useState('Sentiment Analysis');
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedIssue, setExpandedIssue] = useState('Faculty');

  const fetchAnalytics = async (dept) => {
    try {
      setLoading(true);
      const targetDept = isFaculty ? user?.department : (dept === 'All Departments' ? '' : dept);
      const res = await analyticsAPI.getDetails({ department: targetDept });
      setDetails(res.data);
    } catch (err) {
      console.error("Failed to load analytics details:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const deptToFetch = isFaculty ? user?.department : selectedDept;
    fetchAnalytics(deptToFetch);
  }, [selectedDept, isFaculty, user?.department]);

  const tabs = [
    'Sentiment Analysis',
    'Issue Categories',
    'Word Cloud',
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar title="Analytics & Insights" subtitle="Deep NLP sentiment trajectories, concern diagnosis, and keyword frequency" />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {/* Header Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Institutional Intelligence
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    {selectedDept}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  NLP classification metrics, recurring topics, and sentiment progress
                </p>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {isAdmin && (
                  <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                    <Filter className="w-3.5 h-3.5 text-blue-600" />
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
                  <CalendarIcon className="w-3.5 h-3.5 text-slate-500" />
                  <span>Last 30 Days</span>
                </div>
              </div>
            </div>

            {/* Sub-tabs Row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 pt-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab 1 & 2: Sentiment Trend & Top Issues */}
          {(activeTab === 'Sentiment Analysis' || activeTab === 'Issue Categories') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Card: Sentiment Trend Line Chart */}
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                      Sentiment Progression Timeline
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Distribution across observation intervals for {selectedDept}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Positive
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Neutral
                    </span>
                    <span className="flex items-center gap-1.5 text-rose-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Negative
                    </span>
                  </div>
                </div>

                <div className="h-72 w-full my-auto">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={details?.sentiment_trend || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis unit="%" stroke="#94a3b8" fontSize={11} domain={[0, 100]} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px' }}
                      />
                      <Line type="monotone" dataKey="positive" name="Positive %" stroke="#059669" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="neutral" name="Neutral %" stroke="#64748b" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="negative" name="Negative %" stroke="#e11d48" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex justify-between items-center mt-3 font-medium">
                  <span>Weekly trend reflects NLP sentiment stability across academic sessions.</span>
                  <span className="text-blue-600 font-bold hover:underline cursor-pointer">Export Ledger Report</span>
                </div>
              </div>

              {/* Right Card: Top Issues */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                    Top Department Concerns
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Categorized issues evaluated by Scikit-Learn classifier
                  </p>
                </div>

                <div className="space-y-3 my-4">
                  {(details?.top_issues || []).map((issue, idx) => {
                    const isExpanded = expandedIssue === issue.category;
                    return (
                      <div
                        key={idx}
                        className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 transition hover:border-slate-300"
                      >
                        <div
                          onClick={() => setExpandedIssue(isExpanded ? null : issue.category)}
                          className="flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span className="text-xs font-bold text-slate-800">{issue.category}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded-full shadow-sm">
                              {issue.frequency}
                            </span>
                            {isExpanded ? <UpIcon className="w-3.5 h-3.5 text-slate-500" /> : <DownIcon className="w-3.5 h-3.5 text-slate-500" />}
                          </div>
                        </div>

                        {/* Expanded Details */}
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-slate-200 text-xs space-y-2">
                            <p className="text-slate-700 font-semibold">
                              <span className="text-amber-600 font-bold">Focus:</span> {issue.primary_concern}
                            </p>
                            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                              <p className="text-[11px] font-bold text-blue-700 mb-1">Recommended Solution:</p>
                              <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-0.5">
                                {issue.solutions?.map((sol, sIdx) => (
                                  <li key={sIdx}>{sol}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-center text-slate-400 font-medium">
                  Click any item above to view recommended action items
                </div>
              </div>

            </div>
          )}

          {/* Tab 3: Word Cloud */}
          {activeTab === 'Word Cloud' && (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  High-Frequency Vocabulary Cloud
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Most recurring institutional keywords extracted from student submissions
                </p>
              </div>

              <div className="flex flex-wrap gap-3 py-6 justify-center items-center bg-slate-50 rounded-2xl border border-slate-200 p-6">
                {(details?.word_cloud || []).map((word, idx) => {
                  const size = Math.max(12, Math.min(26, word.value * 0.45));
                  return (
                    <span
                      key={idx}
                      style={{ fontSize: `${size}px` }}
                      className="px-3 py-1 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold shadow-sm hover:border-blue-400 transition cursor-default"
                    >
                      {word.text}{' '}
                      <span className="text-[10px] text-slate-400 font-mono">({word.value})</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default Analytics;
