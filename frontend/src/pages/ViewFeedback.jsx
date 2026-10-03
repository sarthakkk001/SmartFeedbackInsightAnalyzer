import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Trash2, 
  Eye, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  RefreshCw,
  X,
  FileSpreadsheet
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SentimentBadge from '../components/SentimentBadge';
import { feedbackAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ViewFeedback = () => {
  const { user, isAdmin } = useAuth();

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedSentiment, setSelectedSentiment] = useState('All Sentiments');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedItem, setSelectedItem] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const res = await feedbackAPI.getAll({
        search: searchTerm,
        department: selectedDept,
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
  }, [selectedDept, selectedSentiment, selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchFeedbacks();
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete feedback entry #${id}?`)) return;
    try {
      await feedbackAPI.delete(id);
      setFeedbacks(feedbacks.filter((f) => f.id !== id));
      if (selectedItem?.id === id) setSelectedItem(null);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete');
    }
  };

  const handleExportCSV = () => {
    if (feedbacks.length === 0) return alert('No data to export');
    const headers = ['ID', 'Name', 'Department', 'Category', 'Sentiment', 'Score', 'Rating', 'Feedback Text', 'Date'];
    const rows = feedbacks.map(f => [
      f.id,
      `"${f.name || ''}"`,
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
    link.setAttribute("download", `student_feedback_export_${new Date().toISOString().slice(0, 10)}.csv`);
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
    <div className="flex min-h-screen bg-[#f4f6fb] text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar title="View Feedback" subtitle="View and manage student feedback submissions" />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {/* Header & Filter Bar (Matching Mockup Screen 5) */}
          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Student Feedback Ledger
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Total matching student evaluations: <strong>{feedbacks.length}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={handleExportCSV}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition shadow-sm border border-slate-200"
                >
                  <Download className="w-3.5 h-3.5 text-blue-600" />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={fetchFeedbacks}
                  className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition border border-blue-200 shadow-sm"
                  title="Reload table"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {/* Filter Bar (Matching Mockup Screen 5) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 pt-3 border-t border-slate-100">
              {/* Search Bar */}
              <form onSubmit={handleSearchSubmit} className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name, department or keyword..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition font-medium"
                />
              </form>

              {/* Department Dropdown */}
              <div className="md:col-span-3">
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition font-medium"
                >
                  <option value="All Departments">All Departments</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="IT">IT</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              {/* Sentiment Dropdown */}
              <div className="md:col-span-2">
                <select
                  value={selectedSentiment}
                  onChange={(e) => setSelectedSentiment(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition font-medium"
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
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition font-medium"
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

          {/* Clean White Table (Matching Mockup Screen 5) */}
          <div className="bg-white border border-slate-200/90 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-500 text-[11px] uppercase tracking-wider font-extrabold">
                    <th className="py-4 px-5 w-12 text-center">#</th>
                    <th className="py-4 px-5">Name</th>
                    <th className="py-4 px-5">Department</th>
                    <th className="py-4 px-5 w-2/5">Feedback</th>
                    <th className="py-4 px-5">Sentiment</th>
                    <th className="py-4 px-5">Category</th>
                    <th className="py-4 px-5">Date</th>
                    <th className="py-4 px-5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {loading ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-400 font-medium">
                        Loading feedbacks...
                      </td>
                    </tr>
                  ) : paginatedFeedbacks.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-400 font-medium">
                        No feedback records match your selected criteria.
                      </td>
                    </tr>
                  ) : (
                    paginatedFeedbacks.map((f, idx) => (
                      <tr 
                        key={f.id} 
                        className="hover:bg-blue-50/40 transition group cursor-pointer"
                        onClick={() => setSelectedItem(f)}
                      >
                        <td className="py-3.5 px-5 text-center text-slate-400 font-mono text-[11px]">
                          {(currentPage - 1) * itemsPerPage + idx + 1}
                        </td>
                        <td className="py-3.5 px-5 font-bold text-slate-900 whitespace-nowrap">
                          {f.name || 'Anonymous'}
                        </td>
                        <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap font-medium">
                          {f.department}
                        </td>
                        <td className="py-3.5 px-5 text-slate-700 max-w-md truncate font-normal">
                          "{f.feedback_text}"
                        </td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <SentimentBadge sentiment={f.sentiment} score={f.sentiment_score} />
                        </td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200">
                            {f.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-500 whitespace-nowrap font-mono text-[11px]">
                          {f.created_at ? f.created_at.slice(0, 10) : 'Recent'}
                        </td>
                        <td className="py-3.5 px-5 text-center whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => setSelectedItem(f)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition"
                              title="Inspect details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            {(isAdmin || f.user_id === user?.id) && (
                              <button
                                onClick={() => handleDelete(f.id)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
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

            {/* Pagination Controls (Matching Mockup Screen 5) */}
            <div className="p-4 bg-slate-50/70 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <span className="font-medium">
                Showing {feedbacks.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
                {Math.min(currentPage * itemsPerPage, feedbacks.length)} of {feedbacks.length} feedbacks
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-white disabled:opacity-40 transition shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => setCurrentPage(num)}
                    className={`w-8 h-8 rounded-xl text-xs font-bold transition shadow-sm ${
                      currentPage === num
                        ? 'bg-blue-600 text-white shadow-blue-600/30'
                        : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    {num}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-white disabled:opacity-40 transition shadow-sm"
                >
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Summary Card */}
          <div className="p-4 bg-white border border-slate-200/90 rounded-2xl text-xs text-slate-600 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>
                <strong>Smart Summary:</strong> Feedbacks are classified in real-time with Scikit-learn TF-IDF & Logistic Regression.
              </span>
            </div>
            <span className="text-slate-400 font-mono text-[11px]">Database: SmartFeedbackDB</span>
          </div>

        </main>
      </div>

      {/* Inspect Feedback Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-7 shadow-2xl relative space-y-4 animate-scale-in">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm border border-blue-200 shadow-sm">
                #{selectedItem.id}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{selectedItem.name || 'Anonymous Student'}</h3>
                <p className="text-xs text-slate-500 font-medium">{selectedItem.department} • {selectedItem.created_at}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed font-normal">
              "{selectedItem.feedback_text}"
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Sentiment Score</span>
                <div className="mt-1.5">
                  <SentimentBadge sentiment={selectedItem.sentiment} score={selectedItem.sentiment_score} />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Domain Category</span>
                <p className="font-extrabold text-slate-900 mt-1">{selectedItem.category}</p>
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-100">
              <div className="text-amber-400 text-base">
                {'★'.repeat(selectedItem.rating || 5)}{'☆'.repeat(5 - (selectedItem.rating || 5))}
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-md shadow-blue-600/30"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewFeedback;
