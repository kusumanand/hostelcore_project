"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { Star, MessageSquareText } from "lucide-react";
import { FEEDBACK_HISTORY } from "@/lib/data/student-portal-data";

const CATEGORIES = ["Hostel", "Mess", "Room", "Laundry", "Staff"] as const;

export default function FeedbackPage() {
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<typeof CATEGORIES[number]>("Mess");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const submit = () => {
    if (rating === 0) return setError("Please select a star rating.");
    setError("");
    setSuccess(true);
    setRating(0);
    setComment("");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Feedback" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5 max-w-lg">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Share Feedback / Suggest Improvements</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`text-[12px] font-medium px-3 py-1.5 rounded-full transition ${category === c ? "bg-gold text-navy-950" : "bg-slate-100 dark:bg-navy-700 text-slate-500 dark:text-slate-400"}`}
                >
                  {c} Feedback
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setRating(star)}>
                  <Star size={22} className={star <= rating ? "fill-gold text-gold" : "text-slate-300 dark:text-navy-600"} />
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              placeholder="Tell us more…"
              className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3"
            />
            {error && <div className="mb-3"><InlineBanner tone="error" message={error} /></div>}
            {success && <div className="mb-3"><InlineBanner tone="success" message="Thank you! Your feedback has been submitted." /></div>}
            <button onClick={submit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">
              Submit Feedback
            </button>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Feedback History</h3></div>
            {FEEDBACK_HISTORY.length === 0 ? (
              <div className="p-6"><EmptyState icon={<MessageSquareText size={20} />} title="No feedback yet" description="Feedback you submit will appear here." /></div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {FEEDBACK_HISTORY.map((f) => (
                  <div key={f.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold text-slate-700 dark:text-slate-100">{f.category} Feedback</span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} size={12} className={s <= f.rating ? "fill-gold text-gold" : "text-slate-300 dark:text-navy-600"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{f.comment}</p>
                    <p className="text-[11px] text-slate-400 mt-1">{f.date}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
