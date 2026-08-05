"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Award, Star, Play } from "lucide-react";
import { PERFORMANCE_REVIEWS } from "@/lib/data/hr-manager-data";

type PerformanceReview = {
  id: string;
  employee: string;
  period: string;
  rating: number;
  status: string;
  notes: string;
};

const defaultReview = { id: "", employee: "", period: "", rating: 0, status: "Pending", notes: "" };

export default function PerformancePage() {
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [reviews, setReviews] = useState<PerformanceReview[]>(() => PERFORMANCE_REVIEWS.map((review) => ({ ...review, notes: "" })));
  const [reviewForm, setReviewForm] = useState<PerformanceReview>(defaultReview);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reviewForm.employee.trim() || !reviewForm.period.trim()) return;

    setReviews((prev) => [
      { ...reviewForm, id: `PR-${prev.length + 1}` },
      ...prev,
    ]);
    setReviewForm(defaultReview);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Performance Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          {started && <InlineBanner tone="success" message="Performance review cycle started" />}
          {saved && <InlineBanner tone="success" message="Review added to performance cycle" />}

          <div className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr]">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Award size={14} /> Employee Reviews</h3>
                <button onClick={() => setStarted(true)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
                  <Play size={14} /> Start Review Cycle
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {reviews.map((r) => (
                  <div key={r.id} className="p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.employee}</p>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.period}</p>
                      {r.notes ? <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-2">Notes: {r.notes}</p> : null}
                    </div>
                    <div className="text-right">
                      {r.rating > 0 ? (
                        <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 flex items-center gap-1 justify-end"><Star size={12} className="fill-gold text-gold" /> {r.rating}</p>
                      ) : (
                        <p className="text-[12px] text-slate-400">Not rated</p>
                      )}
                      <span className={`text-[11px] ${r.status === "Completed" ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}>{r.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card p-5">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Add Review</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Employee Name</span>
                    <input value={reviewForm.employee} onChange={(e) => setReviewForm({ ...reviewForm, employee: e.target.value })} placeholder="e.g. Ramesh Yadav" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
                  </label>
                  <label className="block">
                    <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Review Period</span>
                    <input value={reviewForm.period} onChange={(e) => setReviewForm({ ...reviewForm, period: e.target.value })} placeholder="Q3 2026" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
                  </label>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Rating</span>
                    <input type="number" min={0} max={5} step={0.1} value={reviewForm.rating} onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })} placeholder="4.5" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
                  </label>
                  <label className="block">
                    <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Status</span>
                    <select value={reviewForm.status} onChange={(e) => setReviewForm({ ...reviewForm, status: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200">
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                      <option value="In Progress">In Progress</option>
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Review Notes</span>
                  <textarea value={reviewForm.notes} onChange={(e) => setReviewForm({ ...reviewForm, notes: e.target.value })} rows={4} placeholder="Enter performance observations or recommendations" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
                </label>
                <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">Add Review</button>
              </form>
            </section>
          </div>
        </>
      )}
    </main>
  );
}
