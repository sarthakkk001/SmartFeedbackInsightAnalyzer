import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Trash2, 
  Eye, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw,
  X,
  Star,
  GraduationCap,
  Filter
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SentimentBadge from '../components/SentimentBadge';
import { feedbackAPI, DEPARTMENTS } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ViewFeedback = () => {
  const { user, isAdmin, isFaculty, isStudent } = useAuth();

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState(
    (isFaculty || isStudent) ? (user?.department || 'CSE') : 'All Departments'
  );
  const [selectedSentiment, setSelectedSentiment] = useState('All Sentiments');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedItem, setSelectedItem] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const targetDept = (isFaculty || isStudent) ? user?.department : selectedDept;
      const res = await feedbackAPI.getAll({
        search: searchTerm,
        department: targetDept,
        sentiment: selectedSentiment,
        category: selectedCategory,
      });
      setFeedbacks(res.data.feedbacks || []);
      setCurrentPage(1);
    } catch (err) {
      console.error("Failed to load feedbacks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, [selectedDept, selectedSentiment, selectedCategory, isFaculty, isStudent, user?.department]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchFeedbacks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to remove feedback entry #${id}?`)) return;
    try {
      await feedbackAPI.delete(id);
      setFeedbacks(feedbacks.filter((f) => f.id !== id));
      if (selectedItem?.id === id) setSelectedItem(null);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete feedback entry');
    }
  };

  const handleExportCSV = () => {
    if (feedbacks.length === 0) return alert('No feedback data to export.');
    const headers = ['ID', 'Name', 'Department', 'Category', 'Sentiment', 'Score', 'Rating', 'Feedback Text', 'Date'];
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
    link.setAttribute("download", `feedback_ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalPages = Math.ceil(feedbacks.length / itemsPerPage) || 1;
  const paginatedFeedbacks = feedbacks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar title="Feedback Ledger" subtitle="Search, filter, and audit institutional feedback entries" />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {/* Department Access Notice for Faculty */}
          {isFaculty && (
            <div className="p-3.5 rounded-2xl bg-brand-50 border border-brand-200 text-brand-900 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-brand-600" />
                <span>
                  <strong>Department Scoped Access:</strong> You are viewing feedback specifically submitted for <strong>{user?.department}</strong>.
                </span>
              </div>
              <span className="text-[11px] font-semibold text-brand-600">Locked to your dept</span>
            </div>
          )}

          {/* Header & Filter Bar */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Feedback Ledger
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Total matching evaluations: <strong>{feedbacks.length}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                {(isAdmin || isFaculty) && (
                  <button
                    onClick={handleExportCSV}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-bold transition border border-brand-200 shadow-sm cursor-pointer"
                    title="Export Ledger to CSV"
                  >
                    <Download className="w-3.5 h-3.5 text-brand-600" />
                    <span>Export CSV</span>
                  </button>
                )}
                <button
                  onClick={fetchFeedbacks}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition border border-slate-200 cursor-pointer"
                  title="Reload"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3 border-t border-slate-100">
              {/* Search Bar */}
              <form onSubmit={handleSearchSubmit} className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by student name or keywords..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:bg-white transition"
                />
              </form>

              {/* Department Selector */}
              <div className="md:col-span-3">
                {isStudent ? (
                  <div className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 font-semibold flex items-center justify-between">
                    <span>Dept: {user?.department || 'CSE'}</span>
                    <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200 font-bold">
                      Your Branch Only
                    </span>
                  </div>
                ) : isFaculty ? (
                  <div className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 font-semibold flex items-center justify-between">
                    <span>Dept: {user?.department || 'CSE'}</span>
                    <span className="text-[10px] text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200 font-bold">
                      Faculty Module
                    </span>
                  </div>
                ) : (
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-brand-500 focus:bg-white transition font-medium"
                  >
                    <option value="All Departments">All Departments</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Sentiment Dropdown */}
              <div className="md:col-span-2">
                <select
                  value={selectedSentiment}
                  onChange={(e) => setSelectedSentiment(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-brand-500 focus:bg-white transition font-medium"
                >
                  <option value="All Sentiments">All Sentiments</option>
                  <option value="Positive">Positive</option>
                  <option value="Neutral">Neutral</option>
                  <option value="Negative">Negative</option>
                </select>
              </div>

              {/* Category Dropdown */}
              <div className="md:col-span-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-brand-500 focus:bg-white transition font-medium"
                >
                  <option value="All Categories">All Categories</option>
                  <option value="Faculty">Faculty</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Academics">Academics</option>
                  <option value="Facilities">Facilities</option>
                  <option value="Campus Services">Campus Services</option>
                  <option value="Others">Others</option>
                </select>
              </div>
            </div>
          </div>

          {/* Clean White Table */}
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-5">ID</th>
                    <th className="py-3.5 px-5">Student</th>
                    <th className="py-3.5 px-5">Department</th>
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Rating</th>
                    <th className="py-3.5 px-5">Sentiment</th>
                    <th className="py-3.5 px-5">Feedback Text</th>
                    <th className="py-3.5 px-5">Date</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {paginatedFeedbacks.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-12 text-center text-slate-400 font-medium">
                        No feedback records found matching your query.
                      </td>
                    </tr>
                  ) : (
                    paginatedFeedbacks.map((f) => (
                      <tr key={f.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-4 px-5 font-mono font-bold text-slate-400">#{f.id}</td>
                        <td className="py-4 px-5 font-bold text-slate-900 whitespace-nowrap">
                          {f.name || 'Anonymous'}
                        </td>
                        <td className="py-4 px-5 whitespace-nowrap">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-50 text-brand-700 border border-brand-200">
                            {f.department}
                          </span>
                        </td>
                        <td className="py-4 px-5 whitespace-nowrap font-medium text-slate-700">
                          {f.category}
                        </td>
                        <td className="py-4 px-5 whitespace-nowrap">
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
                        <td className="py-4 px-5 whitespace-nowrap">
                          <SentimentBadge sentiment={f.sentiment} score={f.sentiment_score} />
                        </td>
                        <td className="py-4 px-5 max-w-xs truncate text-slate-600 font-normal">
                          {f.feedback_text}
                        </td>
                        <td className="py-4 px-5 text-slate-400 text-[11px] whitespace-nowrap">
                          {f.created_at}
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setSelectedItem(f)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition cursor-pointer"
                              title="View details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            {(isAdmin || isFaculty) && (
                              <button
                                onClick={() => handleDelete(f.id)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                title="Delete entry"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>
                  Showing Page {currentPage} of {totalPages} ({feedbacks.length} items)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Modal for viewing feedback details */}
          {selectedItem && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-scale-up">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      Feedback Entry #{selectedItem.id}
                    </h3>
                    <p className="text-xs text-slate-500">
                      From {selectedItem.name} • {selectedItem.department}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Category</span>
                    <span className="font-semibold text-slate-800">{selectedItem.category}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Rating</span>
                    <span className="font-semibold text-amber-600">{selectedItem.rating} ★ / 5.0</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                    AI Sentiment Analysis
                  </span>
                  <SentimentBadge sentiment={selectedItem.sentiment} score={selectedItem.sentiment_score} />
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                    Detailed Feedback Remarks
                  </span>
                  <p className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed">
                    {selectedItem.feedback_text}
                  </p>
                </div>

                <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 flex justify-between">
                  <span>Submitted on: {selectedItem.created_at}</span>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="px-3.5 py-1.5 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 transition cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default ViewFeedback;
