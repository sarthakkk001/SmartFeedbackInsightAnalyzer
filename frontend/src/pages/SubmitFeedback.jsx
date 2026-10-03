import React, { useState, useEffect } from 'react';
import { 
  Send, 
  UploadCloud, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  HeartHandshake, 
  Star,
  FileText,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SentimentBadge from '../components/SentimentBadge';
import { feedbackAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SubmitFeedback = () => {
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || 'Rohit');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [department, setDepartment] = useState(user?.department || 'Computer Science');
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

  // Debounced live sentiment analysis using Scikit-Learn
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
    }, 400);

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
        name: isAnonymous ? 'Anonymous' : (name || 'Rohit'),
        department,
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
    <div className="flex min-h-screen bg-[#f4f6fb] text-slate-800 font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar title="Submit Feedback" subtitle="Your feedback helps us improve the college experience" />

        <main className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {submittedSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 shadow-sm animate-fade-in">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="font-extrabold text-xs sm:text-sm">Feedback submitted successfully!</p>
                <p className="text-xs text-emerald-600">
                  Your comments have been evaluated by our Scikit-Learn NLP model and routed to the departmental dashboard.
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

          {/* Grid Layout: Form on Left + Inspirational Card on Right (Matching Mockup Screen 3) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Submit Your Feedback
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your feedback helps us improve teaching quality, lab facilities, and campus operations.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Anonymous Checkbox */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-bold text-slate-700">Name (Optional)</label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-500 cursor-pointer font-medium">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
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
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition disabled:opacity-60"
                  />
                </div>

                {/* Department & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition font-medium"
                    >
                      <option value="Computer Science">Computer Science</option>
                      <option value="IT">IT</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Civil">Civil</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Business">Business</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-bold text-slate-700">Category</label>
                      {liveAnalysis?.category && !category && (
                        <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                          AI Detected
                        </span>
                      )}
                    </div>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition font-medium"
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

                {/* Your Feedback Textarea */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-bold text-slate-700">Your Feedback</label>
                    <span className="text-[11px] text-slate-400 font-medium">{feedbackText.length} characters</span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Write your feedback here... (e.g. Professor explains algorithms very clearly with practical lab sessions, but classroom projectors are dim.)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 transition resize-none leading-relaxed"
                  />
                </div>

                {/* Drag and Drop File zone (Matching Mockup Screen 3) */}
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:border-blue-400 hover:bg-blue-50/30 transition cursor-pointer bg-slate-50/50">
                  <UploadCloud className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                  <p className="text-xs text-slate-700 font-bold">Attach file or drag and drop</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">PDF, PNG, JPG up to 5MB (Optional)</p>
                </div>

                {/* Dynamic Live AI Feedback Banner (Matching Mockup Screen 3) */}
                {liveAnalysis && (
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/90 space-y-2 animate-fade-in shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                        <span className="text-xs font-extrabold text-amber-900">
                          Live AI Tone Assessment
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <SentimentBadge sentiment={liveAnalysis.sentiment} score={liveAnalysis.sentiment_score} />
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white text-slate-700 font-bold border border-slate-200 shadow-sm">
                          {liveAnalysis.category}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed font-medium">
                      💡 {liveAnalysis.suggestion}
                    </p>
                  </div>
                )}

                {/* Star Rating (Matching Mockup Screen 3) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Rating</label>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="transition-transform hover:scale-125 focus:outline-none"
                        >
                          <Star
                            className={`w-7 h-7 ${
                              (hoverRating || rating) >= star
                                ? 'text-amber-400 fill-amber-400 drop-shadow'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-600 ml-1">
                      {rating === 5 ? 'Excellent (5/5)' : rating >= 4 ? 'Good (4/5)' : rating === 3 ? 'Average (3/5)' : 'Needs Improvement'}
                    </span>
                  </div>
                </div>

                {/* Submit Feedback Button */}
                <button
                  type="submit"
                  disabled={submitting || !feedbackText.trim()}
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs tracking-wider transition shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Analyzing & Submitting...' : 'Submit Feedback'}</span>
                </button>
              </form>
            </div>

            {/* Right Guidance Card (Matching Mockup Screen 3) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white border border-slate-200/90 rounded-3xl p-7 text-center shadow-sm relative overflow-hidden">
                {/* Visual badge icon */}
                <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 mx-auto flex items-center justify-center mb-5 shadow-sm">
                  <HeartHandshake className="w-8 h-8" />
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Be Honest, Be Detailed, Be Helpful
                </h3>

                <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-sm mx-auto font-normal">
                  Your feedback matters. It helps us create a better learning environment for everyone across classrooms, labs, and student facilities.
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 text-left space-y-3.5">
                  <div className="flex items-start gap-3 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Provide concrete examples (e.g., mention specific lab number or topic).</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Include constructive recommendations alongside any reported issue.</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Your student identity remains private if you select anonymous submission.</span>
                  </div>
                </div>
              </div>

              {/* Instant Pipeline Summary */}
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 text-xs text-slate-600 space-y-2.5 shadow-sm">
                <div className="flex items-center gap-2 text-slate-900 font-extrabold">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>How Feedback Is Processed:</span>
                </div>
                <p className="text-slate-500 leading-relaxed">
                  1. <strong>TF-IDF Vectorization:</strong> Preprocessed tokens extract salient terminology.
                </p>
                <p className="text-slate-500 leading-relaxed">
                  2. <strong>Logistic Regression:</strong> Polarity score evaluates net positive/negative satisfaction.
                </p>
                <p className="text-slate-500 leading-relaxed">
                  3. <strong>Multinomial Naive Bayes:</strong> Automatically routes suggestions to the responsible campus head.
                </p>
              </div>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default SubmitFeedback;
