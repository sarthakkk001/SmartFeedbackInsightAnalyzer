import React, { useState, useEffect } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp as TrendIcon, 
  ChevronDown as DownIcon, 
  ChevronUp as UpIcon, 
  Sparkles, 
  Calendar as CalendarIcon, 
  Layers as LayersIcon, 
  Cloud as CloudIcon, 
  BrainCircuit as BrainIcon, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { analyticsAPI } from '../services/api';

const Analytics = () => {
  const [activeTab, setActiveTab] = useState('Sentiment Analysis');
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedIssue, setExpandedIssue] = useState('Faculty');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await analyticsAPI.getDetails();
        setDetails(res.data);
      } catch (err) {
        console.error("Failed to load analytics details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  const tabs = [
    'Sentiment Analysis',
    'Issue Categories',
    'Trends',
    'Word Cloud',
    'Advanced NLP Insights',
    'Predictive Analytics',
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f6fb] text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar title="Analytics" subtitle="Detailed analysis of student feedback and institutional insights" />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {/* Header Bar with Sub-tabs (Matching Mockup Screen 4) */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Analytics & Intelligence
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Detailed sentiment trends, root-cause diagnostics, and ML classification metrics
                </p>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/90 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 shadow-inner">
                <CalendarIcon className="w-3.5 h-3.5 text-blue-600" />
                <span>Last 40 Days</span>
              </div>
            </div>

            {/* Sub-tabs Row (Matching Mockup Screen 4) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 pt-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-150 ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab 1 & 2: Sentiment Trend & Top Issues (Matching Mockup Screen 4) */}
          {(activeTab === 'Sentiment Analysis' || activeTab === 'Issue Categories') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Card: Sentiment Trend Line Chart */}
              <div className="lg:col-span-8 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                      Sentiment Trend
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Percentage distribution across consecutive feedback observation intervals
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Positive
                    </span>
                    <span className="flex items-center gap-1.5 text-blue-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Neutral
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
                        contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                      />
                      <Line type="monotone" dataKey="positive" name="Positive %" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="neutral" name="Neutral %" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="negative" name="Negative %" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex justify-between items-center mt-3 font-medium">
                  <span>Trend Insight: Positive student feedback grew by +15% following laboratory updates.</span>
                  <span className="text-blue-600 font-bold hover:underline cursor-pointer">Export Report</span>
                </div>
              </div>

              {/* Right Card: Top Issues (by frequency) with expandable details (Matching Mockup Screen 4) */}
              <div className="lg:col-span-4 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                    Top Issues (by frequency)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Categorized student concerns requiring review
                  </p>
                </div>

                <div className="space-y-3 my-4">
                  {(details?.top_issues || []).map((issue, idx) => {
                    const isExpanded = expandedIssue === issue.category;
                    return (
                      <div
                        key={idx}
                        className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 transition hover:border-slate-300"
                      >
                        <div
                          onClick={() => setExpandedIssue(isExpanded ? null : issue.category)}
                          className="flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-extrabold text-xs flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span className="text-xs font-extrabold text-slate-800">{issue.category}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full shadow-sm">
                              {issue.frequency}
                            </span>
                            {isExpanded ? <UpIcon className="w-3.5 h-3.5 text-slate-500" /> : <DownIcon className="w-3.5 h-3.5 text-slate-500" />}
                          </div>
                        </div>

                        {/* Expanded Details Card (Matching Mockup Screen 4) */}
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-slate-200/80 text-xs space-y-2 animate-fade-in">
                            <p className="text-slate-700 font-semibold">
                              <span className="text-amber-600 font-bold">Primary Concern:</span> {issue.primary_concern}
                            </p>
                            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                              <p className="text-[11px] font-bold text-blue-700 mb-1">Recommended Action:</p>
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
                  Click any issue above to review action breakdown
                </div>
              </div>

            </div>
          )}

          {/* Tab 3: Word Cloud / Keywords View */}
          {activeTab === 'Word Cloud' && (
            <div className="bg-white border border-slate-200/90 rounded-3xl p-7 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                  <CloudIcon className="w-5 h-5 text-blue-600" />
                  Salient Feedback Terminology & Word Cloud
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  High-frequency n-grams extracted by Scikit-Learn TF-IDF vectorizer
                </p>
              </div>

              <div className="flex flex-wrap gap-3.5 items-center justify-center p-10 bg-slate-50 rounded-2xl border border-slate-200/80">
                {(details?.word_cloud || []).map((w, idx) => {
                  const sizeClasses =
                    w.value > 50
                      ? 'text-2xl font-black text-blue-700 bg-blue-100/80 border-blue-200 px-5 py-2.5'
                      : w.value > 30
                      ? 'text-lg font-bold text-emerald-700 bg-emerald-100/80 border-emerald-200 px-4 py-2'
                      : 'text-sm font-semibold text-slate-700 bg-white border-slate-200 px-3 py-1.5 shadow-sm';
                  return (
                    <span
                      key={idx}
                      className={`rounded-full border cursor-pointer hover:scale-105 transition-transform ${sizeClasses}`}
                    >
                      #{w.text} <span className="text-[10px] opacity-75 font-mono">({w.value})</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 4: Advanced NLP Insights */}
          {(activeTab === 'Advanced NLP Insights' || activeTab === 'Trends') && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                  <BrainIcon className="w-4 h-4" />
                  <span>Model Confidence</span>
                </div>
                <h4 className="text-3xl font-black text-slate-900">94.2%</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Scikit-Learn Logistic Regression sentiment accuracy across test split.
                </p>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
                  <LayersIcon className="w-4 h-4" />
                  <span>Category Precision</span>
                </div>
                <h4 className="text-3xl font-black text-slate-900">91.8%</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Multinomial Naive Bayes classification score across 6 institutional categories.
                </p>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider">
                  <TrendIcon className="w-4 h-4" />
                  <span>Satisfaction Momentum</span>
                </div>
                <h4 className="text-3xl font-black text-slate-900">+8.4%</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Net sentiment delta comparing current 30-day window against prior semester.
                </p>
              </div>
            </div>
          )}

          {/* Tab 5: Predictive Analytics */}
          {activeTab === 'Predictive Analytics' && (
            <div className="bg-white border border-slate-200/90 rounded-3xl p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-amber-600 font-extrabold text-sm">
                <Sparkles className="w-5 h-5" />
                <span>Forecasting Student Satisfaction</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Based on historical trend regression, addressing <strong>Lab 3 hardware issues</strong> and <strong>library textbook availability</strong> within the next 14 days is projected to elevate positive student sentiment from <strong>68% to 81%</strong> prior to end-of-semester course evaluations.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="text-xs text-blue-900 font-medium">
                  <strong className="text-blue-950">Simulation:</strong> Resolution of Top 2 recurring issues
                </div>
                <button
                  onClick={() => alert("Simulation recalculated with projected +13% Net Satisfaction.")}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-md shadow-blue-600/30"
                >
                  Run Simulation
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default Analytics;
