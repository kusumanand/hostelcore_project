"use client";

import { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Star,
  Award,
  Target,
  BarChart3,
  User,
  Eye,
  Calendar,
  MessageSquare,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type Rating = 1 | 2 | 3 | 4 | 5;
type ReviewStatus = "Scheduled" | "In Progress" | "Completed" | "Cancelled";

interface ReviewMetric {
  name: string;
  score: Rating;
  maxScore: 5;
  weight: number;
}

interface PerformanceReview {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  department: string;
  reviewer: string;
  reviewDate: string;
  status: ReviewStatus;
  overallRating: Rating;
  metrics: ReviewMetric[];
  strengths: string;
  improvements: string;
  comments: string;
  nextReviewDate: string;
}

const PERFORMANCE_DATA: PerformanceReview[] = [
  {
    id: "PR-001",
    staffId: "STF-2001",
    staffName: "Vikram Sharma",
    role: "Warden",
    department: "Administration",
    reviewer: "Hostel Director",
    reviewDate: "10 Jul 2026",
    status: "Completed",
    overallRating: 5,
    metrics: [
      { name: "Work Quality", score: 5, maxScore: 5, weight: 25 },
      { name: "Punctuality", score: 5, maxScore: 5, weight: 15 },
      { name: "Team Collaboration", score: 4, maxScore: 5, weight: 20 },
      { name: "Leadership", score: 5, maxScore: 5, weight: 25 },
      { name: "Communication", score: 4, maxScore: 5, weight: 15 },
    ],
    strengths: "Excellent leadership skills, manages hostel operations efficiently, resolves conflicts effectively.",
    improvements: "Could delegate more tasks to junior staff for better team development.",
    comments: "Vikram has consistently exceeded expectations. Recommended for promotion consideration.",
    nextReviewDate: "10 Jan 2027",
  },
  {
    id: "PR-002",
    staffId: "STF-2002",
    staffName: "Rajesh Kumar",
    role: "Security Guard",
    department: "Security",
    reviewer: "Vikram Sharma",
    reviewDate: "15 Jun 2026",
    status: "Completed",
    overallRating: 4,
    metrics: [
      { name: "Work Quality", score: 4, maxScore: 5, weight: 25 },
      { name: "Punctuality", score: 5, maxScore: 5, weight: 15 },
      { name: "Team Collaboration", score: 3, maxScore: 5, weight: 20 },
      { name: "Reliability", score: 5, maxScore: 5, weight: 25 },
      { name: "Communication", score: 3, maxScore: 5, weight: 15 },
    ],
    strengths: "Highly punctual and reliable. Never misses a shift. Great vigilance.",
    improvements: "Needs to improve team coordination and reporting skills.",
    comments: "Rajesh is a dependable security guard. Night shift performance is excellent.",
    nextReviewDate: "15 Dec 2026",
  },
  {
    id: "PR-003",
    staffId: "STF-2003",
    staffName: "Anjali Singh",
    role: "Housekeeping",
    department: "Operations",
    reviewer: "Vikram Sharma",
    reviewDate: "20 Jun 2026",
    status: "Completed",
    overallRating: 3,
    metrics: [
      { name: "Work Quality", score: 3, maxScore: 5, weight: 25 },
      { name: "Punctuality", score: 4, maxScore: 5, weight: 15 },
      { name: "Team Collaboration", score: 3, maxScore: 5, weight: 20 },
      { name: "Efficiency", score: 3, maxScore: 5, weight: 25 },
      { name: "Communication", score: 3, maxScore: 5, weight: 15 },
    ],
    strengths: "Good team player, follows instructions well, maintains cleanliness standards.",
    improvements: "Need to improve speed of work and attention to detail in common areas.",
    comments: "Anjali meets expectations. Additional training recommended for career growth.",
    nextReviewDate: "20 Dec 2026",
  },
  {
    id: "PR-004",
    staffId: "STF-2004",
    staffName: "Mohit Patel",
    role: "Maintenance",
    department: "Maintenance",
    reviewer: "Vikram Sharma",
    reviewDate: "22 Jul 2026",
    status: "Completed",
    overallRating: 5,
    metrics: [
      { name: "Work Quality", score: 5, maxScore: 5, weight: 25 },
      { name: "Punctuality", score: 4, maxScore: 5, weight: 15 },
      { name: "Team Collaboration", score: 4, maxScore: 5, weight: 20 },
      { name: "Technical Skills", score: 5, maxScore: 5, weight: 25 },
      { name: "Problem Solving", score: 5, maxScore: 5, weight: 15 },
    ],
    strengths: "Exceptional technical skills, quick problem solver, handles emergency repairs efficiently.",
    improvements: "Could maintain better documentation of completed maintenance work.",
    comments: "Mohit is an asset to the maintenance team. Highly skilled and proactive.",
    nextReviewDate: "22 Jan 2027",
  },
  {
    id: "PR-005",
    staffId: "STF-2005",
    staffName: "Priya Verma",
    role: "Support Staff",
    department: "Administration",
    reviewer: "Vikram Sharma",
    reviewDate: "18 Jul 2026",
    status: "Completed",
    overallRating: 4,
    metrics: [
      { name: "Work Quality", score: 4, maxScore: 5, weight: 25 },
      { name: "Punctuality", score: 5, maxScore: 5, weight: 15 },
      { name: "Team Collaboration", score: 4, maxScore: 5, weight: 20 },
      { name: "Efficiency", score: 4, maxScore: 5, weight: 25 },
      { name: "Communication", score: 4, maxScore: 5, weight: 15 },
    ],
    strengths: "Very organized, excellent administrative skills, good with record keeping.",
    improvements: "Could take more initiative in suggesting process improvements.",
    comments: "Priya is a reliable support staff member. Handles administrative tasks efficiently.",
    nextReviewDate: "18 Jan 2027",
  },
  {
    id: "PR-006",
    staffId: "STF-2006",
    staffName: "Deepak Singh",
    role: "Cook",
    department: "Mess Operations",
    reviewer: "Vikram Sharma",
    reviewDate: "12 Jul 2026",
    status: "Completed",
    overallRating: 5,
    metrics: [
      { name: "Food Quality", score: 5, maxScore: 5, weight: 30 },
      { name: "Punctuality", score: 4, maxScore: 5, weight: 15 },
      { name: "Team Collaboration", score: 4, maxScore: 5, weight: 15 },
      { name: "Hygiene Standards", score: 5, maxScore: 5, weight: 25 },
      { name: "Communication", score: 3, maxScore: 5, weight: 15 },
    ],
    strengths: "Excellent culinary skills, maintains high hygiene standards, popular among residents.",
    improvements: "Could improve communication and coordinate better with mess staff.",
    comments: "Deepak delivers excellent food quality. Residents frequently compliment the meals.",
    nextReviewDate: "12 Jan 2027",
  },
  {
    id: "PR-007",
    staffId: "STF-2001",
    staffName: "Vikram Sharma",
    role: "Warden",
    department: "Administration",
    reviewer: "Hostel Director",
    reviewDate: "15 Aug 2026",
    status: "Scheduled",
    overallRating: 4,
    metrics: [
      { name: "Work Quality", score: 4, maxScore: 5, weight: 25 },
      { name: "Punctuality", score: 4, maxScore: 5, weight: 15 },
      { name: "Team Collaboration", score: 4, maxScore: 5, weight: 20 },
      { name: "Leadership", score: 4, maxScore: 5, weight: 25 },
      { name: "Communication", score: 4, maxScore: 5, weight: 15 },
    ],
    strengths: "Consistent performer with strong leadership presence.",
    improvements: "Focus on digital transformation initiatives.",
    comments: "Mid-year review scheduled.",
    nextReviewDate: "15 Feb 2027",
  },
];

const statusColors: Record<ReviewStatus, string> = {
  Scheduled: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Cancelled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const ratingColors: Record<Rating, string> = {
  1: "text-rose-500 bg-rose-50 dark:bg-rose-500/10",
  2: "text-orange-500 bg-orange-50 dark:bg-orange-500/10",
  3: "text-amber-500 bg-amber-50 dark:bg-amber-500/10",
  4: "text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10",
  5: "text-blue-600 bg-blue-50 dark:bg-blue-500/10",
};

function getRatingLabel(rating: Rating): string {
  const labels: Record<Rating, string> = {
    1: "Needs Improvement",
    2: "Below Average",
    3: "Meets Expectations",
    4: "Exceeds Expectations",
    5: "Outstanding",
  };
  return labels[rating];
}

function getRatingArrow(rating: Rating): React.ReactNode {
  if (rating >= 4) return <TrendingUp size={16} className="text-emerald-500" />;
  if (rating === 3) return <Minus size={16} className="text-amber-500" />;
  return <TrendingDown size={16} className="text-rose-500" />;
}

export default function PerformanceReviewPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ReviewStatus | "All">("All");
  const [selectedReview, setSelectedReview] = useState<PerformanceReview | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const completedCount = PERFORMANCE_DATA.filter((r) => r.status === "Completed").length;
  const scheduledCount = PERFORMANCE_DATA.filter((r) => r.status === "Scheduled").length;
  const inProgressCount = PERFORMANCE_DATA.filter((r) => r.status === "In Progress").length;
  const avgRating = useMemo(() => {
    const completed = PERFORMANCE_DATA.filter((r) => r.status === "Completed");
    if (!completed.length) return 0;
    return completed.reduce((acc, r) => acc + r.overallRating, 0) / completed.length;
  }, []);

  const filteredReviews = useMemo(() => {
    return PERFORMANCE_DATA.filter((review) => {
      const matchesQuery = `${review.staffName} ${review.staffId} ${review.role} ${review.department} ${review.reviewer}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || review.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  const openDetail = (review: PerformanceReview) => {
    setSelectedReview(review);
    setShowDetailModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR · Performance Reviews" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<BarChart3 size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Reviews"
          value={String(PERFORMANCE_DATA.length)}
          delta="All time"
          deltaTone="neutral"
        />
        <StatCard
          icon={<CheckCircle2 size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Completed"
          value={String(completedCount)}
          delta="Reviews done"
          deltaTone="up"
        />
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Scheduled"
          value={String(scheduledCount + inProgressCount)}
          delta="Upcoming reviews"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Star size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Avg Rating"
          value={avgRating.toFixed(1)}
          delta={`Out of 5.0`}
          deltaTone="up"
        />
      </div>

      {/* Performance Reviews Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">
              Performance Reviews
            </h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
              Showing {filteredReviews.length} of {PERFORMANCE_DATA.length} reviews
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search employee..."
                className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ReviewStatus | "All")}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Reviewer</th>
                <th className="px-4 py-3 font-semibold">Review Date</th>
                <th className="px-4 py-3 font-semibold">Rating</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Next Review</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredReviews.map((review) => (
                <tr
                  key={review.id}
                  className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {review.staffName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{review.staffName}</p>
                        <p className="text-[11px] text-slate-400">{review.staffId} · {review.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{review.reviewer}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{review.reviewDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${ratingColors[review.overallRating]}`}>
                        <Star size={12} />
                        {review.overallRating}/5
                      </span>
                      {getRatingArrow(review.overallRating)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[review.status]}`}>
                      {review.status === "Completed" ? <CheckCircle2 size={12} /> : review.status === "Scheduled" ? <Calendar size={12} /> : <Clock size={12} />}
                      {review.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{review.nextReviewDate}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => openDetail(review)}
                      className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                      title="View Full Review"
                    >
                      <Eye size={14} className="text-slate-500" />
                    </button>
                  </td>
                </tr>
              ))}
              {!filteredReviews.length && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">
                    No performance reviews match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Metrics Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Rating Distribution */}
        <div className="card p-5">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <BarChart3 size={16} className="text-gold" />
            Rating Distribution
          </h2>
          <div className="space-y-3">
            {([5, 4, 3, 2, 1] as Rating[]).map((rating) => {
              const count = PERFORMANCE_DATA.filter((r) => r.overallRating === rating).length;
              const percentage = PERFORMANCE_DATA.length > 0 ? (count / PERFORMANCE_DATA.length) * 100 : 0;
              return (
                <div key={rating} className="flex items-center gap-3">
                  <span className="w-20 text-[12px] font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <Star size={12} /> {rating} Star
                  </span>
                  <div className="flex-1 h-4 bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor:
                          rating === 5 ? "#059669" :
                          rating === 4 ? "#2563EB" :
                          rating === 3 ? "#B6852A" :
                          rating === 2 ? "#EA580C" : "#DC2626",
                      }}
                    />
                  </div>
                  <span className="w-10 text-right text-[12px] font-semibold text-slate-600 dark:text-slate-300">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Strengths & Improvements */}
        <div className="card p-5">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <MessageSquare size={16} className="text-gold" />
            Recent Feedback Summary
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-[13px] font-semibold text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                <ArrowUp size={14} />
                Key Strengths
              </h3>
              <ul className="space-y-2">
                {PERFORMANCE_DATA.filter((r) => r.status === "Completed").slice(0, 3).map((review) => (
                  <li key={`str-${review.id}`} className="text-[12px] text-slate-600 dark:text-slate-300 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-lg p-2.5">
                    <span className="font-semibold text-slate-700 dark:text-slate-100">{review.staffName}: </span>
                    {review.strengths.split(". ")[0]}.
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                <ArrowDown size={14} />
                Areas for Improvement
              </h3>
              <ul className="space-y-2">
                {PERFORMANCE_DATA.filter((r) => r.status === "Completed").slice(0, 3).map((review) => (
                  <li key={`imp-${review.id}`} className="text-[12px] text-slate-600 dark:text-slate-300 bg-amber-50/50 dark:bg-amber-900/10 rounded-lg p-2.5">
                    <span className="font-semibold text-slate-700 dark:text-slate-100">{review.staffName}: </span>
                    {review.improvements.split(". ")[0]}.
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Review Detail Modal */}
      {showDetailModal && selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Performance Review Details</h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
              >
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-5">
              {/* Employee Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">
                  {selectedReview.staffName.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedReview.staffName}</h4>
                  <p className="text-[12px] text-slate-500">{selectedReview.staffId} · {selectedReview.role} · {selectedReview.department}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedReview.status]}`}>
                  {selectedReview.status}
                </span>
              </div>

              {/* Review Info */}
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Reviewer" value={selectedReview.reviewer} />
                <ProfileField label="Review Date" value={selectedReview.reviewDate} />
                <ProfileField label="Overall Rating" value={`${selectedReview.overallRating}/5 - ${getRatingLabel(selectedReview.overallRating)}`} />
                <ProfileField label="Next Review" value={selectedReview.nextReviewDate} />
              </div>

              {/* Metrics */}
              <div>
                <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-3 flex items-center gap-1.5">
                  <Target size={14} className="text-gold" />
                  Performance Metrics
                </h4>
                <div className="space-y-2">
                  {selectedReview.metrics.map((metric) => (
                    <div key={metric.name} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                      <span className="w-36 text-[12px] font-medium text-slate-600 dark:text-slate-300">{metric.name}</span>
                      <div className="flex-1 h-2 bg-slate-200 dark:bg-navy-700 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gold-dark dark:bg-gold"
                          style={{ width: `${(metric.score / metric.maxScore) * 100}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-[12px] font-bold text-slate-700 dark:text-slate-200">
                        {metric.score}/{metric.maxScore}
                      </span>
                      <span className="w-14 text-right text-[11px] text-slate-400">({metric.weight}%)</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Strengths</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-lg p-3 border border-emerald-100 dark:border-emerald-800/30">
                  {selectedReview.strengths}
                </p>
              </div>

              {/* Improvements */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Areas for Improvement</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-amber-50/50 dark:bg-amber-900/10 rounded-lg p-3 border border-amber-100 dark:border-amber-800/30">
                  {selectedReview.improvements}
                </p>
              </div>

              {/* Comments */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Reviewer Comments</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">
                  {selectedReview.comments}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}