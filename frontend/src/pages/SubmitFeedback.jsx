import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Star,
  FileText,
  Lightbulb,
  Building2,
  GraduationCap
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SentimentBadge from '../components/SentimentBadge';
import { feedbackAPI, DEPARTMENTS } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SubmitFeedback = () => {
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [department, setDepartment] = useState(user?.department || 'CSE');
  const [category, setCategory] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  // Live ML analysis state
  const [liveAnalysis, setLiveAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Debounced live sentiment analysis
  useEffect(() => {
    if (!feedbackText.trim() || feedbackText.trim().length < 8) {
      setLiveAnalysis(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsAnalyzing(true);
        const res = await feedbackAPI.analyzeLive(feedbackText);
        setLiveAnalysis(res.data);
        if (!category && res.data?.category) {
          setCategory(res.data.category);
        }
      } catch (err) {
        console.error("Live analysis failed:", err);
      } finally {
        setIsAnalyzing(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [feedbackText]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) {
      setErrorMessage('Please enter your feedback comments before submitting.');
      return;
    }

    setErrorMessage('');
    setSubmitting(true);

    try {
      await feedbackAPI.submit({
        name: isAnonymous ? 'Anonymous Student' : (name || user?.name || 'Student'),
        department: (user?.role === 'Student' ? (user?.department || 'CSE') : department),
        category: category || liveAnalysis?.category || 'Others',
        feedback_text: feedbackText,
        rating,
        user_id: user?.id || null,
      });

      setSubmittedSuccess(true);
      setFeedbackText('');
      setLiveAnalysis(null);
      setRating(5);
      setTimeout(() => setSubmittedSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setErrorMessage(err.response?.data?.error || 'Failed to submit feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar title="Submit Feedback" subtitle="Your institutional evaluation helps improve teaching, labs, and facilities" />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {submittedSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 shadow-sm animate-fade-in">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="font-extrabold text-xs sm:text-sm">Feedback submitted successfully!</p>
                <p className="text-xs text-emerald-600">
                  Your remarks have been processed by Scikit-Learn NLP and routed to the {department} Department Faculty In-charge.
                </p>
              </div>
            </div>
          )}

          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <p className="text-xs font-semibold">{errorMessage}</p>
            </div>
          )}

          {/* Form Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Student Feedback Submission
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your feedback is processed and reviewed by departmental faculty administrators.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Anonymous Checkbox */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-bold text-slate-700">Student Name</label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-500 cursor-pointer font-medium">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-3.5 h-3.5"
                      />
                      <span>Submit Anonymously</span>
                    </label>
                  </div>
                  <input
                    type="text"
                    disabled={isAnonymous}
                    value={isAnonymous ? 'Anonymous Student' : name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:bg-white transition disabled:opacity-60"
                  />
                </div>

                {/* Department (Strictly the 8 departments) & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Department (Required)
                    </label>
                    {user?.role === 'Student' ? (
                      <div className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-bold flex items-center justify-between">
                        <span>{user?.department || 'CSE'}</span>
                        <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
                          Enrolled Department
                        </span>
                      </div>
                    ) : (
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500 focus:bg-white transition font-medium"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-bold text-slate-700">Category</label>
                      {liveAnalysis?.category && !category && (
                        <span className="text-[10px] text-brand-600 font-bold bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
                          AI Auto-detected
                        </span>
                      )}
                    </div>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500 focus:bg-white transition font-medium"
                    >
                      <option value="">Auto-Detect ({liveAnalysis?.category || 'Select'})</option>
                      <option value="Faculty">Faculty</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Academics">Academics</option>
                      <option value="Facilities">Facilities</option>
                      <option value="Campus Services">Campus Services</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>
                </div>

                {/* Star Rating Component */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Overall Rating</label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            (hoverRating || rating) >= star
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-600 ml-2">
                      {rating} out of 5 stars
                    </span>
                  </div>
                </div>

                {/* Your Feedback Textarea */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-bold text-slate-700">Detailed Feedback Remarks</label>
                    <span className="text-[11px] text-slate-400 font-medium">{feedbackText.length} characters</span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Enter detailed feedback (e.g. Prof. explains algorithm complexity clearly with lab practice, but workstation computers need faster RAM.)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:bg-white transition resize-none leading-relaxed"
                  />
                </div>

                {/* Live AI Analysis Badge Banner */}
                {liveAnalysis && (
                  <div className="p-4 rounded-2xl bg-brand-50/80 border border-brand-200 space-y-2 animate-fade-in shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-brand-600" />
                        <span className="text-xs font-bold text-brand-900">
                          NLP Live Sentiment Preview
                        </span>
                      </div>
                      <SentimentBadge sentiment={liveAnalysis.sentiment} score={liveAnalysis.sentiment_score} />
                    </div>
                    <div className="text-[11px] text-brand-700 flex justify-between">
                      <span>Predicted Category: <strong>{liveAnalysis.category}</strong></span>
                      <span>Confidence Score: {liveAnalysis.sentiment_score}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs tracking-wider transition shadow-md shadow-brand-500/25 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting to AI Pipeline...' : 'Submit Feedback'}</span>
                </button>
              </form>
            </div>

            {/* Right Guide Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Department Routing</h3>
                    <p className="text-xs text-slate-500">How feedback is handled</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Your feedback is directly channeled to the designated Faculty Administrator of the chosen department:
                </p>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-bold text-slate-700">Active Department</span>
                    <span className="font-bold text-brand-600">{department}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-bold text-slate-700">Supported Depts</span>
                    <span className="text-slate-500 text-[11px]">8 Engineering Depts</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1.5">
                  <p>• <strong>Constructive comments</strong> help improve laboratory gear and curriculum pacing.</p>
                  <p>• <strong>Anonymous submissions</strong> protect your identity while preserving authentic input.</p>
                </div>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default SubmitFeedback;
