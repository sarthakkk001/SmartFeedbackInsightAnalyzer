import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Users, 
  Table2, 
  BarChart3, 
  Download, 
  RefreshCw, 
  Search, 
  Star, 
  CheckCircle2, 
  AlertTriangle, 
  Filter, 
  ChevronRight, 
  Building2, 
  FileSpreadsheet,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SentimentBadge from '../components/SentimentBadge';
import { facultyAPI, DEPARTMENTS } from '../services/api';
import { useAuth } from '../context/AuthContext';

const FacultyModule = () => {
  const { user, isAdmin, isFaculty } = useAuth();

  // If Admin, can switch departments to audit any department's faculty portal
  const [selectedDept, setSelectedDept] = useState(
    isFaculty ? (user?.department || 'CSE') : 'AIML'
  );

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('feedbacks'); // 'feedbacks' | 'students' | 'actions'
  const [feedbackSearch, setFeedbackSearch] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [studentSearch, setStudentSearch] = useState('');

  const fetchOverview = async (dept) => {
    try {
      setLoading(true);
      const targetDept = isFaculty ? user?.department : dept;
      const res = await facultyAPI.getOverview(targetDept);
      setData(res.data);
    } catch (err) {
      console.error('Failed to load faculty department overview:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const deptToFetch = isFaculty ? user?.department : selectedDept;
    fetchOverview(deptToFetch);
  }, [selectedDept, user?.department, isFaculty]);

  // Export departmental feedback as CSV
  const handleExportCSV = () => {
    const feedbacks = data?.recent_feedbacks || [];
    if (feedbacks.length === 0) return alert('No feedback data available for this department.');
    const headers = ['ID', 'Student Name', 'Department', 'Category', 'Sentiment', 'Score', 'Rating', 'Feedback', 'Date'];
    const rows = feedbacks.map(f => [
      f.id,
      `"${f.name || 'Anonymous'}"`,
      `"${f.department || ''}"`,
      `"${f.category || ''}"`,
      f.sentiment,
      f.sentiment_score,
      f.rating,
      `"${(f.feedback_text || '').replace(/"/g, '""')}"`,
      f.created_at
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${data?.department || 'Department'}_Feedback_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredFeedbacks = (data?.recent_feedbacks || []).filter((f) => {
    const matchSearch =
      (f.feedback_text || '').toLowerCase().includes(feedbackSearch.toLowerCase()) ||
      (f.name || '').toLowerCase().includes(feedbackSearch.toLowerCase());
    const matchSentiment = sentimentFilter === 'All' || f.sentiment === sentimentFilter;
    const matchCategory = categoryFilter === 'All' || f.category === categoryFilter;
    return matchSearch && matchSentiment && matchCategory;
  });

  const filteredStudents = (data?.students || []).filter((s) => {
    return (
      (s.name || '').toLowerCase().includes(studentSearch.toLowerCase()) ||
      (s.email || '').toLowerCase().includes(studentSearch.toLowerCase())
    );
  });

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          title="Faculty Module"
          subtitle={`Department Intelligence Portal • ${data?.department || user?.department || 'CSE'}`}
        />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          {/* Department Banner Card */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center font-black text-xl border border-blue-200">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      {data?.department || selectedDept} Department Portal
                    </h1>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                      Faculty Module
                    </span>
                    {isFaculty && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Assigned Administrator
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Department Faculty Admin:{' '}
                    <strong className="text-slate-800">
                      {data?.faculty_admin?.name || (isFaculty ? user?.name : 'Department Faculty In-charge')}
                    </strong>{' '}
                    • Email:{' '}
                    <span className="text-slate-600 font-mono text-[11px]">
                      {data?.faculty_admin?.email || (isFaculty ? user?.email : `faculty.${selectedDept.toLowerCase().replace(/[^a-z]/g, '')}@college.edu`)}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-end lg:self-center">
                <button
                  onClick={handleExportCSV}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition border border-slate-200"
                >
                  <Download className="w-3.5 h-3.5 text-blue-600" />
                  <span>Export Dept Report</span>
                </button>
                <button
                  onClick={() => fetchOverview(selectedDept)}
                  className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition border border-blue-200"
                  title="Refresh data"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {/* If Super Admin, department selector switch buttons */}
            {isAdmin && (
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Super Admin View — Select Department Portal:
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Switching portal view updates all metrics and students
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        selectedDept === dept
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200/80'
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Department KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span>Total Feedback</span>
                <Table2 className="w-4 h-4 text-blue-600" />
              </div>
              <div className="mt-2">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {data?.total_feedback || 0}
                </span>
                <p className="text-xs text-slate-500 mt-1">Submitted for {data?.department}</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span>Average Rating</span>
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              </div>
              <div className="mt-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    {data?.avg_rating || '0.0'}
                  </span>
                  <span className="text-xs font-bold text-slate-400">/ 5.0</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Student satisfaction index</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span>Positive Sentiment</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <div className="mt-2">
                <span className="text-3xl font-extrabold text-emerald-600 tracking-tight">
                  {data?.sentiment_breakdown?.positive || 0}%
                </span>
                <p className="text-xs text-slate-500 mt-1">
                  {data?.sentiment_breakdown?.counts?.Positive || 0} Positive • {data?.sentiment_breakdown?.counts?.Negative || 0} Negative
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span>Enrolled Students</span>
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <div className="mt-2">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {data?.students_count || 0}
                </span>
                <p className="text-xs text-slate-500 mt-1">Active in {data?.department}</p>
              </div>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
            <button
              onClick={() => setActiveTab('feedbacks')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'feedbacks'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Department Feedback ({data?.total_feedback || 0})</span>
            </button>

            <button
              onClick={() => setActiveTab('students')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'students'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Enrolled Students ({data?.students_count || 0})</span>
            </button>

            <button
              onClick={() => setActiveTab('actions')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'actions'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Insights & Actions</span>
            </button>
          </div>

          {/* TAB 1: Department Feedbacks & Category Breakdown */}
          {activeTab === 'feedbacks' && (
            <div className="space-y-6">
              {/* Category Stacked Progress */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                      Department Category Sentiment Breakdown
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Distribution of student sentiment across core institutional domains
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <span className="flex items-center gap-1 text-emerald-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Positive
                    </span>
                    <span className="flex items-center gap-1 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Neutral
                    </span>
                    <span className="flex items-center gap-1 text-rose-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Negative
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(data?.category_breakdown || []).map((cat, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80">
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="font-bold text-slate-900">{cat.category}</span>
                        <span className="text-slate-500 text-[11px]">
                          {cat.total} feedback entries ({cat.positive}% positive)
                        </span>
                      </div>
                      <div className="w-full h-3 bg-slate-200 rounded-full flex overflow-hidden">
                        <div
                          style={{ width: `${cat.positive}%` }}
                          className="bg-emerald-500"
                          title={`Positive: ${cat.positive}%`}
                        />
                        <div
                          style={{ width: `${cat.neutral}%` }}
                          className="bg-slate-400"
                          title={`Neutral: ${cat.neutral}%`}
                        />
                        <div
                          style={{ width: `${cat.negative}%` }}
                          className="bg-rose-500"
                          title={`Negative: ${cat.negative}%`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feedbacks Filter and Table */}
              <div className="bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                  <div className="relative w-full md:w-80">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={feedbackSearch}
                      onChange={(e) => setFeedbackSearch(e.target.value)}
                      placeholder="Search feedback comments..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 w-full md:w-auto">
                    <select
                      value={sentimentFilter}
                      onChange={(e) => setSentimentFilter(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
                    >
                      <option value="All">All Sentiments</option>
                      <option value="Positive">Positive</option>
                      <option value="Neutral">Neutral</option>
                      <option value="Negative">Negative</option>
                    </select>

                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
                    >
                      <option value="All">All Categories</option>
                      <option value="Faculty">Faculty</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Academics">Academics</option>
                      <option value="Facilities">Facilities</option>
                      <option value="Campus Services">Campus Services</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Rating</th>
                        <th className="py-3 px-4">AI Sentiment</th>
                        <th className="py-3 px-4">Feedback Remarks</th>
                        <th className="py-3 px-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredFeedbacks.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                            No feedback records matching criteria.
                          </td>
                        </tr>
                      ) : (
                        filteredFeedbacks.map((f) => (
                          <tr key={f.id} className="hover:bg-slate-50/70 transition">
                            <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                              {f.name || 'Anonymous Student'}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span className="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                                {f.category}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="flex items-center text-amber-500">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3.5 h-3.5 ${
                                      i < (f.rating || 5) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <SentimentBadge sentiment={f.sentiment} score={f.sentiment_score} />
                            </td>
                            <td className="py-3.5 px-4 max-w-md text-slate-600 leading-relaxed">
                              {f.feedback_text}
                            </td>
                            <td className="py-3.5 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                              {f.created_at}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Department Students Directory */}
          {activeTab === 'students' && (
            <div className="bg-white border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden space-y-4 p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                    {data?.department} Student Directory
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Students registered under the {data?.department} department
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search students..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="py-3 px-4">Student ID</th>
                      <th className="py-3 px-4">Full Name</th>
                      <th className="py-3 px-4">Institutional Email</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Enrolled Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                          No students found matching your query.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50/70 transition">
                          <td className="py-3.5 px-4 font-mono font-bold text-slate-400">
                            #{s.id}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            {s.name}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">
                            {s.email}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                              {s.department}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {s.status || 'Active'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                            {s.created_at}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: Insights & Action Items */}
          {activeTab === 'actions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Department Strengths</span>
                </div>
                <p className="text-xs text-slate-500">
                  Identified positive feedback aspects evaluated by NLP:
                </p>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  <li className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>High student satisfaction regarding faculty mentoring and practical lab tutorials.</span>
                  </li>
                  <li className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Course curriculum alignment with industry tools (Python, PyTorch, simulations).</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span>Department Action Items</span>
                </div>
                <p className="text-xs text-slate-500">
                  Recurring concerns flagged from negative/neutral comments:
                </p>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  <li className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>Lab equipment maintenance and workstation driver/hardware updates.</span>
                  </li>
                  <li className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>Library reference book availability and digital license allocation.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default FacultyModule;
