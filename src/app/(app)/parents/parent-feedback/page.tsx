"use client";

import { useState, useMemo } from "react";
import {
  Star,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Search,
  Filter,
  X,
  ChevronRight,
  Calendar,
  User,
  Mail,
  Phone,
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface Feedback {
  id: string;
  parentId: string;
  parentName: string;
  student: string;
  category: "Mess" | "Maintenance" | "Security" | "Staff" | "Facilities" | "General";
  rating: number;
  comment: string;
  submittedDate: string;
  status: "New" | "Reviewed" | "Actioned" | "Closed";
  response?: string;
  respondedBy?: string;
  respondedDate?: string;
}

const initialFeedback: Feedback[] = [
  { id: "FB-001", parentId: "PAR001", parentName: "Rajesh Sharma", student: "Aarav Sharma", category: "Mess", rating: 4, comment: "The quality of food has improved significantly this month. My son is very happy with the variety.", submittedDate: "12 Jul 2026", status: "Reviewed" },
  { id: "FB-002", parentId: "PAR003", parentName: "Anil Gupta", student: "Ananya Gupta", category: "Maintenance", rating: 2, comment: "The AC in room G-201 has been broken for a week. Requesting immediate attention.", submittedDate: "10 Jul 2026", status: "Actioned", response: "The AC has been repaired. We apologize for the delay.", respondedBy: "Maintenance Team", respondedDate: "11 Jul 2026" },
  { id: "FB-003", parentId: "PAR005", parentName: "Rakesh Verma", student: "Neha Verma", category: "Security", rating: 5, comment: "Excellent security arrangements. I feel very safe knowing my daughter is well-protected.", submittedDate: "08 Jul 2026", status: "New" },
  { id: "FB-004", parentId: "PAR002", parentName: "Priya Sharma", student: "Aarav Sharma", category: "Staff", rating: 4, comment: "The wardens are very helpful and responsive. They keep us updated regularly.", submittedDate: "05 Jul 2026", status: "Reviewed" },
  { id: "FB-005", parentId: "PAR004", parentName: "Sunita Gupta", student: "Ananya Gupta", category: "Facilities", rating: 3, comment: "The study room could use better lighting and more desks. Otherwise facilities are good.", submittedDate: "03 Jul 2026", status: "New" },
  { id: "FB-006", parentId: "PAR006", parentName: "Kavita Singh", student: "Rohan Singh", category: "General", rating: 4, comment: "Overall satisfied with the hostel management. Communication could be improved.", submittedDate: "01 Jul 2026", status: "Closed", response: "Thank you for your feedback. We are working on improving our communication channels.", respondedBy: "Hostel Director", respondedDate: "02 Jul 2026" },
  { id: "FB-007", parentId: "PAR001", parentName: "Rajesh Sharma", student: "Aarav Sharma", category: "Mess", rating: 5, comment: "The special menu on weekends is excellent. Keep it up!", submittedDate: "28 Jun 2026", status: "Closed", response: "Thank you! We will continue to improve our weekend menus.", respondedBy: "Mess Manager", respondedDate: "29 Jun 2026" },
  { id: "FB-008", parentId: "PAR005", parentName: "Rakesh Verma", student: "Neha Verma", category: "Security", rating: 3, comment: "The visitor entry process could be faster. Sometimes there are long queues at the gate.", submittedDate: "25 Jun 2026", status: "Actioned", response: "We have added an additional security guard during peak hours to reduce wait times.", respondedBy: "Security Head", respondedDate: "26 Jun 2026" },
];

const categoryStyle: Record<string, string> = {
  Mess: "bg-orange-50 text-orange-700",
  Maintenance: "bg-blue-50 text-blue-700",
  Security: "bg-emerald-50 text-emerald-700",
  Staff: "bg-purple-50 text-purple-700",
  Facilities: "bg-cyan-50 text-cyan-700",
  General: "bg-slate-50 text-slate-700",
};

const statusStyle: Record<string, string> = {
  New: "bg-amber-50 text-amber-700",
  Reviewed: "bg-blue-50 text-blue-700",
  Actioned: "bg-purple-50 text-purple-700",
  Closed: "bg-emerald-50 text-emerald-700",
};

export default function ParentFeedbackPage() {
  const [feedback, setFeedback] = useState(initialFeedback);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const filteredFeedback = useMemo(() => {
    return feedback.filter((f) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || f.parentName.toLowerCase().includes(q) || f.student.toLowerCase().includes(q) || f.comment.toLowerCase().includes(q);
      const matchesCategory = categoryFilter === "All" || f.category === categoryFilter;
      const matchesStatus = statusFilter === "All" || f.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [feedback, search, categoryFilter, statusFilter]);

  const avgRating = useMemo(() => {
    return (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1);
  }, [feedback]);

  const stats = [
    { label: "Total Feedback", value: feedback.length, icon: MessageSquare, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Average Rating", value: avgRating, icon: Star, color: "#F5B544", bg: "#FBF1DD" },
    { label: "New", value: feedback.filter(f => f.status === "New").length, icon: AlertCircle, color: "#D97706", bg: "#FEF3C7" },
    { label: "Closed", value: feedback.filter(f => f.status === "Closed").length, icon: CheckCircle, color: "#059669", bg: "#E6F7EF" },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={14} className={i < rating ? "text-amber-400 fill-amber-400" : "text-slate-200"} />
    ));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Parent Feedback" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search feedback by parent, student, or comment..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Categories</option>
            <option>Mess</option>
            <option>Maintenance</option>
            <option>Security</option>
            <option>Staff</option>
            <option>Facilities</option>
            <option>General</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Status</option>
            <option>New</option>
            <option>Reviewed</option>
            <option>Actioned</option>
            <option>Closed</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {filteredFeedback.map((fb) => (
            <div key={fb.id} onClick={() => { setSelectedFeedback(fb); setShowDetail(true); }} className="p-4 cursor-pointer hover:bg-gold/5 dark:hover:bg-navy-700/30 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950 shrink-0">
                      {fb.parentName.split(" ").map(n => n[0]).slice(0, 2).join("")}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[14px] text-slate-800 dark:text-white">{fb.parentName}</h3>
                      <p className="text-[11px] text-slate-400">{fb.student} · {fb.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center">{renderStars(fb.rating)}</div>
                    <span className="text-[12px] font-medium text-slate-600">{fb.rating}/5</span>
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{fb.comment}</p>
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${categoryStyle[fb.category]}`}>{fb.category}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusStyle[fb.status]}`}>{fb.status}</span>
                    <span className="text-[11px] text-slate-400"><Calendar size={12} className="inline mr-1" />{fb.submittedDate}</span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-300 shrink-0 ml-2" />
              </div>
            </div>
          ))}
          {filteredFeedback.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-400">No feedback found.</div>
          )}
        </div>
      </div>

      {/* Detail Drawer */}
      {showDetail && selectedFeedback && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetail(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedFeedback.parentName}</p>
                <p className="text-[12px] text-slate-400">{selectedFeedback.id}</p>
              </div>
              <button onClick={() => setShowDetail(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${categoryStyle[selectedFeedback.category]}`}>{selectedFeedback.category}</span>
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyle[selectedFeedback.status]}`}>{selectedFeedback.status}</span>
              </div>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Rating</h4>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center">{renderStars(selectedFeedback.rating)}</div>
                  <span className="text-[13px] font-semibold text-slate-700">{selectedFeedback.rating}/5</span>
                </div>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parent</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium mt-1">{selectedFeedback.parentName}</p>
                <p className="text-[12px] text-slate-400">Student: {selectedFeedback.student}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Comment</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/60 rounded-lg p-3 border border-slate-100 dark:border-navy-700/60 mt-1">{selectedFeedback.comment}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Submitted</h4>
                <p className="text-[13px] text-slate-600 mt-1">{selectedFeedback.submittedDate}</p>
              </section>
              {selectedFeedback.response && (
                <section>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Response</h4>
                  <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-100 dark:border-blue-800/30 mt-1">{selectedFeedback.response}</p>
                  <p className="text-[11px] text-slate-400 mt-1">By {selectedFeedback.respondedBy} on {selectedFeedback.respondedDate}</p>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}