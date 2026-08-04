"use client";

import { useState } from "react";
import {
  FileText,
  Download,
  Eye,
  Calendar,
  Search,
  Filter,
  X,
  ChevronRight,
  FileSpreadsheet,
  FilePieChart,
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  ClipboardCheck,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface Report {
  id: string;
  title: string;
  type: "Attendance" | "Fee" | "Performance" | "Complaints" | "Mess" | "Comprehensive";
  month: string;
  year: number;
  generatedDate: string;
  generatedBy: string;
  pages: number;
  size: string;
  status: "Generated" | "Pending" | "Scheduled";
  summary: string;
  metrics: { label: string; value: string; change: string; trend: "up" | "down" | "neutral" }[];
}

const initialReports: Report[] = [
  {
    id: "RPT-001", title: "Monthly Attendance Report - June 2026", type: "Attendance", month: "June", year: 2026,
    generatedDate: "01 Jul 2026", generatedBy: "System Auto", pages: 12, size: "2.4 MB", status: "Generated",
    summary: "Overall attendance rate of 94.5% for the month of June 2026 across all hostels.",
    metrics: [
      { label: "Avg. Attendance", value: "94.5%", change: "+2.1%", trend: "up" },
      { label: "Total Students", value: "1,245", change: "+15", trend: "up" },
      { label: "Absent Days", value: "68", change: "-12", trend: "down" },
      { label: "Late Arrivals", value: "23", change: "-5", trend: "down" },
    ],
  },
  {
    id: "RPT-002", title: "Fee Collection Report - June 2026", type: "Fee", month: "June", year: 2026,
    generatedDate: "01 Jul 2026", generatedBy: "System Auto", pages: 8, size: "1.8 MB", status: "Generated",
    summary: "Fee collection efficiency of 92.3% for June 2026. Total collection: ₹1,24,50,000.",
    metrics: [
      { label: "Collection Rate", value: "92.3%", change: "+3.5%", trend: "up" },
      { label: "Total Collected", value: "₹1.24Cr", change: "+₹8.5L", trend: "up" },
      { label: "Pending", value: "₹10.5L", change: "-₹2.3L", trend: "down" },
      { label: "Defaulters", value: "42", change: "-8", trend: "down" },
    ],
  },
  {
    id: "RPT-003", title: "Student Performance Report - Q2 2026", type: "Performance", month: "June", year: 2026,
    generatedDate: "30 Jun 2026", generatedBy: "Academic Dept", pages: 15, size: "3.2 MB", status: "Generated",
    summary: "Academic performance analysis for Q2 2026. Overall improvement in student grades.",
    metrics: [
      { label: "Avg. GPA", value: "3.6", change: "+0.2", trend: "up" },
      { label: "Pass Rate", value: "96.2%", change: "+1.8%", trend: "up" },
      { label: "Top Performers", value: "45", change: "+8", trend: "up" },
      { label: "Needs Improvement", value: "28", change: "-5", trend: "down" },
    ],
  },
  {
    id: "RPT-004", title: "Complaint Resolution Report - June 2026", type: "Complaints", month: "June", year: 2026,
    generatedDate: "29 Jun 2026", generatedBy: "System Auto", pages: 6, size: "1.1 MB", status: "Generated",
    summary: "85% of complaints resolved within SLA. Average resolution time: 2.3 days.",
    metrics: [
      { label: "Total Complaints", value: "156", change: "+12", trend: "up" },
      { label: "Resolved", value: "133", change: "+18", trend: "up" },
      { label: "Within SLA", value: "85%", change: "+5%", trend: "up" },
      { label: "Avg. Resolution", value: "2.3 days", change: "-0.5 days", trend: "down" },
    ],
  },
  {
    id: "RPT-005", title: "Mess Operations Report - June 2026", type: "Mess", month: "June", year: 2026,
    generatedDate: "28 Jun 2026", generatedBy: "Mess Manager", pages: 10, size: "2.0 MB", status: "Generated",
    summary: "Mess operations analysis including food wastage, meal counts, and cost per meal.",
    metrics: [
      { label: "Avg. Daily Meals", value: "3,450", change: "+120", trend: "up" },
      { label: "Food Wastage", value: "4.2%", change: "-1.1%", trend: "down" },
      { label: "Cost per Meal", value: "₹42", change: "+₹3", trend: "up" },
      { label: "Satisfaction", value: "4.2/5", change: "+0.3", trend: "up" },
    ],
  },
  {
    id: "RPT-006", title: "Comprehensive Monthly Report - June 2026", type: "Comprehensive", month: "June", year: 2026,
    generatedDate: "25 Jun 2026", generatedBy: "Hostel Director", pages: 25, size: "5.8 MB", status: "Generated",
    summary: "Complete monthly overview covering attendance, fees, complaints, mess, and security.",
    metrics: [
      { label: "Overall Rating", value: "4.1/5", change: "+0.2", trend: "up" },
      { label: "Operational Efficiency", value: "93%", change: "+2%", trend: "up" },
      { label: "Incidents", value: "8", change: "-3", trend: "down" },
      { label: "Parent Satisfaction", value: "87%", change: "+4%", trend: "up" },
    ],
  },
  {
    id: "RPT-007", title: "Monthly Attendance Report - July 2026", type: "Attendance", month: "July", year: 2026,
    generatedDate: "", generatedBy: "", pages: 0, size: "", status: "Pending",
    summary: "Attendance report for July 2026 will be generated on 1st August.",
    metrics: [],
  },
];

const typeStyle: Record<string, string> = {
  Attendance: "bg-blue-50 text-blue-700",
  Fee: "bg-emerald-50 text-emerald-700",
  Performance: "bg-purple-50 text-purple-700",
  Complaints: "bg-rose-50 text-rose-700",
  Mess: "bg-orange-50 text-orange-700",
  Comprehensive: "bg-indigo-50 text-indigo-700",
};

const statusStyle: Record<string, string> = {
  Generated: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Scheduled: "bg-blue-50 text-blue-700",
};

const typeIcons: Record<string, any> = {
  Attendance: Users,
  Fee: DollarSign,
  Performance: TrendingUp,
  Complaints: AlertCircle,
  Mess: ClipboardCheck,
  Comprehensive: BarChart3,
};

export default function MonthlyReportsPage() {
  const [reports, setReports] = useState(initialReports);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [monthFilter, setMonthFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const filteredReports = reports.filter((r) => {
    const q = search.toLowerCase();
    const matchesSearch = !q || r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
    const matchesType = typeFilter === "All" || r.type === typeFilter;
    const matchesMonth = monthFilter === "All" || r.month === monthFilter;
    return matchesSearch && matchesType && matchesMonth;
  });

  const stats = [
    { label: "Total Reports", value: reports.length, icon: FileText, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Generated", value: reports.filter(r => r.status === "Generated").length, icon: CheckCircle, color: "#059669", bg: "#E6F7EF" },
    { label: "Pending", value: reports.filter(r => r.status === "Pending").length, icon: AlertCircle, color: "#D97706", bg: "#FEF3C7" },
    { label: "Types", value: new Set(reports.map(r => r.type)).size, icon: FileSpreadsheet, color: "#B6852A", bg: "#FBF1DD" },
  ];

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === "up") return <TrendingUp size={14} className="text-emerald-500" />;
    if (trend === "down") return <TrendingUp size={14} className="text-rose-500 rotate-180" />;
    return null;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Monthly Reports" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reports by title or ID..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Types</option>
            <option>Attendance</option>
            <option>Fee</option>
            <option>Performance</option>
            <option>Complaints</option>
            <option>Mess</option>
            <option>Comprehensive</option>
          </select>
          <select value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Months</option>
            <option>January</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>July</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReports.map((report) => {
          const Icon = typeIcons[report.type] || FileText;
          return (
            <div key={report.id} onClick={() => { setSelectedReport(report); setShowDetail(true); }} className="card p-4 cursor-pointer hover:border-gold/50 transition-colors border border-slate-100 dark:border-navy-700/60">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <Icon size={20} className="text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[14px] text-slate-800 dark:text-white line-clamp-1">{report.title}</h3>
                    <p className="text-[11px] text-slate-400">{report.id}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusStyle[report.status]}`}>{report.status}</span>
              </div>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">{report.summary}</p>
              <div className="flex items-center gap-3 flex-wrap text-[11px] text-slate-400">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeStyle[report.type]}`}>{report.type}</span>
                <span><Calendar size={12} className="inline mr-1" />{report.month} {report.year}</span>
                {report.status === "Generated" && (
                  <>
                    <span>{report.pages} pages</span>
                    <span>{report.size}</span>
                  </>
                )}
              </div>
              {report.status === "Generated" && report.metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                  {report.metrics.slice(0, 4).map((m, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">{m.label}</span>
                      <span className="text-[12px] font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                        {m.value}
                        <TrendIcon trend={m.trend} />
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {report.status === "Generated" && (
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                  <button className="flex items-center gap-1 text-[11px] font-medium text-gold-dark hover:text-gold transition-colors">
                    <Eye size={14} /> View Report
                  </button>
                  <button className="flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-500 transition-colors">
                    <Download size={14} /> Download PDF
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {filteredReports.length === 0 && (
          <div className="col-span-2 p-8 text-center text-sm text-slate-400">No reports found.</div>
        )}
      </div>

      {/* Detail Drawer */}
      {showDetail && selectedReport && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetail(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedReport.title}</p>
                <p className="text-[12px] text-slate-400">{selectedReport.id}</p>
              </div>
              <button onClick={() => setShowDetail(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${typeStyle[selectedReport.type]}`}>{selectedReport.type}</span>
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyle[selectedReport.status]}`}>{selectedReport.status}</span>
              </div>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Summary</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedReport.summary}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Details</h4>
                <div className="mt-2 space-y-2 text-[13px] text-slate-600 dark:text-slate-300">
                  <p><span className="font-medium">Month:</span> {selectedReport.month} {selectedReport.year}</p>
                  {selectedReport.status === "Generated" && (
                    <>
                      <p><span className="font-medium">Generated:</span> {selectedReport.generatedDate}</p>
                      <p><span className="font-medium">By:</span> {selectedReport.generatedBy}</p>
                      <p><span className="font-medium">Pages:</span> {selectedReport.pages}</p>
                      <p><span className="font-medium">Size:</span> {selectedReport.size}</p>
                    </>
                  )}
                </div>
              </section>
              {selectedReport.metrics.length > 0 && (
                <section>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Key Metrics</h4>
                  <div className="mt-2 space-y-2">
                    {selectedReport.metrics.map((m, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-navy-800/60">
                        <span className="text-[12px] text-slate-500">{m.label}</span>
                        <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                          {m.value}
                          <span className="text-[11px] font-medium text-emerald-600">({m.change})</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
              {selectedReport.status === "Generated" && (
                <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                  <button className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition flex items-center justify-center gap-2">
                    <Eye size={16} /> View Report
                  </button>
                  <button className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 transition flex items-center justify-center gap-2">
                    <Download size={16} /> Download
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}