import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquare, ShieldCheck, Sparkles, Loader2, BarChart2, CheckCircle, ClipboardList, PenTool } from "lucide-react";
import { TESTIMONIALS } from "../data";
import { ReviewAnalysisResponse } from "../types";

export default function ReviewsSection() {
  const [analysis, setAnalysis] = useState<ReviewAnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeDraftTab, setActiveDraftTab] = useState(0);
  const [copiedDraft, setCopiedDraft] = useState<string | null>(null);

  const handleAnalyzeReviews = async () => {
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch("/api/gemini/analyze-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviews: TESTIMONIALS }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.details || errData.error || "Failed to analyze feedback");
      }

      const data = await response.json();
      setAnalysis(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during reviews analytics.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, reviewer: string) => {
    navigator.clipboard.writeText(text);
    setCopiedDraft(reviewer);
    setTimeout(() => setCopiedDraft(null), 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-100 border-t border-b border-neutral-150 dark:border-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-600 dark:text-gold-400 font-mono tracking-widest text-xs uppercase font-semibold">
            Epicurean Critiques
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mt-2 text-neutral-900 dark:text-white">
            Guest Testimonials
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-3 font-light">
            Read unfiltered reflections from our esteemed patrons, certifying the quality of our ingredients and tableside hosting.
          </p>
        </div>

        {/* Testimonials List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white dark:bg-neutral-850 p-6 sm:p-8 rounded-2xl border border-neutral-150 dark:border-neutral-800 shadow-md hover:shadow-lg hover:border-gold-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current text-gold-500" />
                  ))}
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
              </div>

              {/* Patron Info */}
              <div className="flex items-center space-x-4 border-t border-neutral-100 dark:border-neutral-800/60 pt-4">
                <img
                  src={review.avatar}
                  alt={review.reviewerName}
                  className="w-11 h-11 rounded-full object-cover border-2 border-gold-500/10"
                />
                <div>
                  <h4 className="font-serif font-bold text-sm text-neutral-900 dark:text-white flex items-center gap-1.5">
                    <span>{review.reviewerName}</span>
                    <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />
                  </h4>
                  <span className="text-[10px] font-mono text-neutral-400">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Manager AI feedback dashboard (Bonus Executive Feature) */}
        <div className="bg-neutral-950 text-white rounded-2xl border border-neutral-850 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-600/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between border-b border-neutral-850 pb-6 mb-8 gap-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-[10px] uppercase tracking-widest font-mono font-medium mb-2.5">
                <Sparkles className="h-3 w-3" />
                <span>Executive Office Integration</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">Chef's Review Intelligence Panel</h3>
              <p className="text-xs text-neutral-400 font-light mt-1 max-w-xl">
                Aggregate public reviews instantly. Run the Gemini analyzer to map operations sentiment, generate staff checklist actions, and compose draft replies.
              </p>
            </div>

            <button
              id="reviews-analyze-btn"
              onClick={handleAnalyzeReviews}
              disabled={loading}
              className="px-6 py-3 bg-gold-500 hover:bg-gold-600 disabled:bg-neutral-850 disabled:text-neutral-500 text-neutral-950 font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 focus:outline-none"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Synthesizing feedback...</span>
                </>
              ) : (
                <>
                  <BarChart2 className="h-4 w-4" />
                  <span>Initiate AI Feedback Synthesis</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-900/20 border border-red-500/20 rounded-xl text-red-200 text-xs mb-6">
              {error}
            </div>
          )}

          {/* Dashboard display layout */}
          <AnimatePresence mode="wait">
            {analysis ? (
              <motion.div
                key="analytics-dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Sentiment & themes (left pane) */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Sentiment indicators */}
                  <div className="bg-neutral-900 p-5 rounded-xl border border-neutral-850">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 block mb-3">Overall Sentiment Balance</span>
                    
                    <div className="flex h-5 rounded-full overflow-hidden mb-3">
                      <div className="bg-green-500 flex items-center justify-center font-mono text-[9px] font-bold text-neutral-950" style={{ width: `${analysis.sentimentDistribution.positive}%` }}>{analysis.sentimentDistribution.positive}%</div>
                      <div className="bg-neutral-500 flex items-center justify-center font-mono text-[9px] font-bold text-white" style={{ width: `${analysis.sentimentDistribution.neutral}%` }}>{analysis.sentimentDistribution.neutral}%</div>
                      <div className="bg-red-500 flex items-center justify-center font-mono text-[9px] font-bold text-white" style={{ width: `${analysis.sentimentDistribution.negative}%` }}>{analysis.sentimentDistribution.negative}%</div>
                    </div>

                    <div className="flex justify-between text-[10px] font-mono text-neutral-400 pt-1">
                      <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-green-500"></span> Positive</span>
                      <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-neutral-500"></span> Neutral</span>
                      <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500"></span> Negative</span>
                    </div>
                  </div>

                  {/* Themes checklist */}
                  <div className="bg-neutral-900 p-5 rounded-xl border border-neutral-850">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 block mb-3 flex items-center gap-1.5">
                      <ClipboardList className="h-4 w-4 text-gold-500" />
                      <span>Staff Action Points</span>
                    </span>
                    <ul className="text-xs text-neutral-300 font-light space-y-2.5">
                      {analysis.staffActionPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold-400 shrink-0 mt-1.5"></span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Draft responses (right pane) */}
                <div className="lg:col-span-8 bg-neutral-900 p-6 rounded-xl border border-neutral-850">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 block mb-4 flex items-center gap-1.5">
                    <PenTool className="h-4 w-4 text-gold-500" />
                    <span>Manager response Drafting suite</span>
                  </span>

                  {/* Tabs */}
                  <div className="flex items-center space-x-1.5 border-b border-neutral-800 pb-2 mb-4 overflow-x-auto">
                    {analysis.draftResponses.map((draft, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveDraftTab(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap focus:outline-none transition-all ${
                          activeDraftTab === idx
                            ? "bg-gold-500 text-neutral-950 font-bold"
                            : "bg-neutral-950 hover:bg-neutral-800 text-neutral-400"
                        }`}
                      >
                        {draft.reviewerName} ({draft.stars}★)
                      </button>
                    ))}
                  </div>

                  {/* Tab content */}
                  <div className="space-y-4">
                    <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-850">
                      <p className="text-xs text-neutral-300 leading-relaxed font-sans select-all whitespace-pre-line">
                        {analysis.draftResponses[activeDraftTab]?.draftText}
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => copyToClipboard(
                          analysis.draftResponses[activeDraftTab]?.draftText || "",
                          analysis.draftResponses[activeDraftTab]?.reviewerName || ""
                        )}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 focus:outline-none cursor-pointer transition-all ${
                          copiedDraft === analysis.draftResponses[activeDraftTab]?.reviewerName
                            ? "bg-green-600 text-white"
                            : "bg-neutral-800 hover:bg-neutral-750 text-gold-400 border border-neutral-700 hover:border-gold-500"
                        }`}
                      >
                        {copiedDraft === analysis.draftResponses[activeDraftTab]?.reviewerName ? (
                          <>
                            <CheckCircle className="h-3.5 w-3.5" />
                            <span>Copied to Clipboard!</span>
                          </>
                        ) : (
                          <>
                            <PenTool className="h-3.5 w-3.5" />
                            <span>Copy response Draft</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : !loading ? (
              <div className="h-36 rounded-xl border border-dashed border-neutral-800 bg-neutral-900/10 flex flex-col items-center justify-center text-center p-4">
                <p className="text-xs text-neutral-500 font-mono">Feedback analysis report not compiled yet.</p>
              </div>
            ) : null}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
