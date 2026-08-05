"use client";

import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Users,
  Wallet,
  ClipboardList,
  Building2,
  Utensils,
  Fingerprint,
  HeartPulse,
  GraduationCap,
  Package,
  DollarSign,
  FileText,
  UserCheck,
  ArrowRight,
  PieChart,
  Activity,
  Download,
  Import,
  RefreshCw,
} from "lucide-react";
import StatsCard from "@/components/reports/StatsCard";
import TrendGraphsGrid from "@/components/charts/TrendGraphsGrid";
import RevenueOverviewCard from "@/components/charts/RevenueOverviewCard";
import ReportHeader from "@/components/ui/ReportHeader";
import {
  formatCurrency,
  formatNumber,
  formatPercentage,
} from "@/lib/utils/report-utils";

// ─── Report Category Definition ─────────────────────────────────────────

interface ReportCategory {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  reports: {
    label: string;
    href: string;
    description: string;
    chart?: string;
  }[];
}

const REPORT_CATEGORIES: ReportCategory[] = [
  {
    title: "Operational Reports",
    description: "Track daily hostel operations and activities",
    icon: <ClipboardList size={20} />,
    color: "#4338CA",
    bgColor: "#EEF0FD",
    reports: [
      { label: "Admission Reports", href: "/reports/admission-reports", description: "Admission trends and statistics", chart: "bar" },
      { label: "Resident Reports", href: "/reports/resident-reports", description: "Resident demographics and distribution", chart: "pie" },
      { label: "Attendance Reports", href: "/reports/attendance-reports", description: "Attendance patterns and compliance", chart: "line" },
      { label: "Complaint Reports", href: "/reports/complaint-reports", description: "Complaint resolution and trends", chart: "area" },
      { label: "Visitor Reports", href: "/reports/visitor-reports", description: "Visitor entry logs and statistics", chart: "bar" },
      { label: "Mess Reports", href: "/reports/mess-reports", description: "Mess consumption and feedback", chart: "pie" },
      { label: "Inventory Reports", href: "/reports/inventory-reports", description: "Stock levels and asset tracking", chart: "bar" },
    ],
  },
  {
    title: "Financial Reports",
    description: "Revenue, expenses, and financial analytics",
    icon: <Wallet size={20} />,
    color: "#059669",
    bgColor: "#ECFDF5",
    reports: [
      { label: "Fee Reports", href: "/reports/fee-reports", description: "Fee collection and pending analysis", chart: "bar" },
      { label: "Revenue Reports", href: "/reports/revenue-reports", description: "Revenue streams and trends", chart: "line" },
      { label: "Expense Reports", href: "/reports/expense-reports", description: "Expense breakdown and analysis", chart: "pie" },
      { label: "Budget Reports", href: "/reports/budget-reports", description: "Budget vs actual comparison", chart: "bar" },
      { label: "Payroll Reports", href: "/reports/payroll-reports", description: "Salary and payroll summaries", chart: "area" },
    ],
  },
  {
    title: "HR Reports",
    description: "Human resources and staff analytics",
    icon: <Users size={20} />,
    color: "#7C3AED",
    bgColor: "#F5F3FF",
    reports: [
      { label: "Employee Reports", href: "/reports/employee-reports", description: "Staff strength and distribution", chart: "pie" },
      { label: "Leave Reports", href: "/reports/leave-reports", description: "Leave usage and trends", chart: "bar" },
      { label: "Performance Reports", href: "/reports/performance-reports", description: "Performance metrics and reviews", chart: "line" },
    ],
  },
  {
    title: "AI Analytics",
    description: "Predictive insights and advanced analytics",
    icon: <Activity size={20} />,
    color: "#DC2626",
    bgColor: "#FEF2F2",
    reports: [
      { label: "Occupancy Analytics", href: "/reports/occupancy-analytics", description: "Occupancy patterns and predictions", chart: "line" },
      { label: "Revenue Analytics", href: "/reports/revenue-analytics", description: "Revenue forecasting and insights", chart: "area" },
      { label: "Defaulter Analytics", href: "/reports/defaulter-analytics", description: "Defaulter prediction and risk", chart: "pie" },
      { label: "Predictive Insights", href: "/reports/predictive-insights", description: "AI-powered trend predictions", chart: "bar" },
    ],
  },
];

// ─── Overview Stats ─────────────────────────────────────────────────────

const OVERVIEW_STATS = [
  {
    label: "Total Reports",
    value: "19",
    subtitle: "Across all categories",
    icon: <FileText size={18} />,
    color: "#4338CA",
    bgColor: "#EEF0FD",
  },
  {
    label: "Data Points",
    value: "12,847",
    trend: "up" as const,
    trendValue: "+8.2%",
    subtitle: "vs last month",
    icon: <BarChart3 size={18} />,
    color: "#059669",
    bgColor: "#ECFDF5",
  },
  {
    label: "Active Reports",
    value: "7",
    trend: "up" as const,
    trendValue: "+2",
    subtitle: "new this week",
    icon: <Activity size={18} />,
    color: "#7C3AED",
    bgColor: "#F5F3FF",
  },
  {
    label: "Export Activity",
    value: "156",
    trend: "up" as const,
    trendValue: "+12.5%",
    subtitle: "exports this month",
    icon: <Download size={18} />,
    color: "#DC2626",
    bgColor: "#FEF2F2",
  },
];

export default function ReportsAnalyticsHub() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      {/* Header */}
      <ReportHeader
        title="Reports & Analytics"
        description="Comprehensive reports, charts, and data analytics for all hostel operations."
        filename="reports-analytics-overview"
      />

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {OVERVIEW_STATS.map((stat) => (
          <StatsCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="mb-6">
        <RevenueOverviewCard />
      </div>

      <div className="mb-6">
        <TrendGraphsGrid />
      </div>

      {/* Report Categories */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
          All Report Categories
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {REPORT_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="card p-5"
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: category.bgColor, color: category.color }}
                >
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
                <span className="ml-auto text-[11px] font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                  {category.reports.length}
                </span>
              </div>

              <div className="space-y-1">
                {category.reports.map((report) => (
                  <a
                    key={report.href}
                    href={report.href}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
                  >
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center shrink-0"
                      style={{ backgroundColor: category.bgColor, color: category.color }}
                    >
                      {report.chart === "bar" && <BarChart3 size={12} />}
                      {report.chart === "line" && <TrendingUp size={12} />}
                      {report.chart === "pie" && <PieChart size={12} />}
                      {report.chart === "area" && <Activity size={12} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {report.label}
                      </p>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                        {report.description}
                      </p>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all"
                    />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}