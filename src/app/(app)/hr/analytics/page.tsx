"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Clock3,
  Wallet,
  BriefcaseBusiness,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  CalendarDays,
  FileText,
  GraduationCap,
  Star,
  IndianRupee,
  Building2,
  ChevronDown,
  Filter,
  Search,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  UserCog,
  ClipboardCheck,
  Ban,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { STAFF, STAFF_EXTRAS } from "@/lib/data/staff-data";
import { ATTENDANCE_RECORDS, DAILY_ATTENDANCE } from "@/lib/data/attendance-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
type TimeRange = "7d" | "30d" | "90d" | "1y";
type Department = string;
type ChartMetric = "attendance" | "leaves" | "payroll" | "performance";

// ─── Derived Data ────────────────────────────────────────────────────────────
const DEPARTMENTS = [...new Set(STAFF.map((s) => s.department))];

const activeStaff = STAFF.filter((s) => s.status === "Active");
const onLeaveStaff = STAFF.filter((s) => s.status === "On Leave");
const resignedStaff = STAFF.filter((s) => s.status === "Resigned");

const totalSalary = STAFF.reduce((acc, s) => {
  const num = parseInt(s.salary.replace(/[₹,]/g, ""));
  return acc + num;
}, 0);

const avgAttendance = STAFF_EXTRAS
  ? Math.round(
      Object.values(STAFF_EXTRAS).reduce((acc, e) => {
        const pct = parseInt(e.attendance);
        return acc + (isNaN(pct) ? 0 : pct);
      }, 0) / Math.max(Object.keys(STAFF_EXTRAS).length, 1)
    )
  : 0;

const avgPerformance = STAFF_EXTRAS
  ? (() => {
      const map: Record<string, number> = {
        Excellent: 95,
        "Very Good": 85,
        Good: 75,
        Average: 65,
        Poor: 50,
      };
      const vals = Object.values(STAFF_EXTRAS).map((e) => map[e.performance] ?? 70);
      return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    })()
  : 0;

// ─── Department Stats ────────────────────────────────────────────────────────
function getDepartmentStats() {
  return DEPARTMENTS.map((dept) => {
    const members = STAFF.filter((s) => s.department === dept);
    const active = members.filter((s) => s.status === "Active").length;
    const salary = members.reduce((acc, s) => {
      const num = parseInt(s.salary.replace(/[₹,]/g, ""));
      return acc + num;
    }, 0);
    return { department: dept, total: members.length, active, salary };
  });
}

// ─── Attendance Trend ────────────────────────────────────────────────────────
function getAttendanceTrend(days: number) {
  return DAILY_ATTENDANCE.slice(0, days).reverse();
}

// ─── Leave Stats ─────────────────────────────────────────────────────────────
function getLeaveStats() {
  const total = onLeaveStaff.length;
  const byDept: Record<string, number> = {};
  onLeaveStaff.forEach((s) => {
    byDept[s.department] = (byDept[s.department] ?? 0) + 1;
  });
  return { total, byDept };
}

// ─── Role Distribution ───────────────────────────────────────────────────────
function getRoleDistribution() {
  const map: Record<string, number> = {};
  STAFF.forEach((s) => {
    map[s.role] = (map[s.role] ?? 0) + 1;
  });
  return Object.entries(map)
    .map(([role, count]) => ({ role, count, pct: Math.round((count / STAFF.length) * 100) }))
    .sort((a, b) => b.count - a.count);
}

// ─── Mini Bar Chart Component ────────────────────────────────────────────────
function MiniBar({ value, max, color = "#B6852A", label }: { value: number; max: number; color?: string; label: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex items-center gap-2 group">
      <span className="w-20 text-[11px] text-slate-500 dark:text-slate-400 truncate text-right shrink-0">{label}</span>
      <div className="flex-1 h-5 bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="w-8 text-[11px] font-semibold text-slate-700 dark:text-slate-200 text-right shrink-0">{value}</span>
    </div>
  );
}

// ─── Attendance Dot Chart ────────────────────────────────────────────────────
function AttendanceDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Present: "bg-emerald-500",
    Absent: "bg-rose-500",
    "Half Day": "bg-amber-400",
    Leave: "bg-blue-400",
    Late: "bg-orange-400",
  };
  return (
    <div
      className={`w-2.5 h-2.5 rounded-full ${colors[status] ?? "bg-slate-300"}`}
      title={status}
    />
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function HrAnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("30d");
  const [selectedDept, setSelectedDept] = useState<Department | "All">("All");
  const [activeChart, setActiveChart] = useState<ChartMetric>("attendance");

  const days = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : timeRange === "90d" ? 90 : 365;

  const deptStats = useMemo(() => getDepartmentStats(), []);
  const roleDist = useMemo(() => getRoleDistribution(), []);
  const leaveStats = useMemo(() => getLeaveStats(), []);
  const attendanceTrend = useMemo(() => getAttendanceTrend(days), [days]);

  const filteredStaff = useMemo(() => {
    if (selectedDept === "All") return STAFF;
    return STAFF.filter((s) => s.department === selectedDept);
  }, [selectedDept]);

  const deptSalaryTotal = useMemo(() => {
    return filteredStaff.reduce((acc, s) => {
      const num = parseInt(s.salary.replace(/[₹,]/g, ""));
      return acc + num;
    }, 0);
  }, [filteredStaff]);

  const recentAttendance = useMemo(() => {
    return ATTENDANCE_RECORDS.slice(0, 20);
  }, []);

  const attendanceSummary = useMemo(() => {
    const total = recentAttendance.length;
    const present = recentAttendance.filter((r) => r.status === "Present").length;
    const absent = recentAttendance.filter((r) => r.status === "Absent").length;
    const late = recentAttendance.filter((r) => r.status === "Late").length;
    const halfDay = recentAttendance.filter((r) => r.status === "Half Day").length;
    const leave = recentAttendance.filter((r) => r.status === "Leave").length;
    return { total, present, absent, late, halfDay, leave };
  }, [recentAttendance]);

  const maxRoleCount = Math.max(...roleDist.map((r) => r.count), 1);
  const maxDeptSalary = Math.max(...deptStats.map((d) => d.salary), 1);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR · Analytics & Insights" />

      {/* ── KPI Row ─────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<Users size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Employees"
          value={String(STAFF.length)}
          delta={`${activeStaff.length} active`}
          deltaTone="up"
        />
        <StatCard
          icon={<UserCheck size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Active Staff"
          value={String(activeStaff.length)}
          delta={`${Math.round((activeStaff.length / STAFF.length) * 100)}% of total`}
          deltaTone="up"
        />
        <StatCard
          icon={<IndianRupee size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Monthly Payroll"
          value={`₹${(totalSalary / 1000).toFixed(1)}K`}
          delta={`${STAFF.length} employees`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<Activity size={18} />}
          iconColor="#7C3AED"
          iconBg="#F1E9FE"
          label="Avg Attendance"
          value={`${avgAttendance}%`}
          delta={`${avgPerformance}% performance`}
          deltaTone={avgAttendance >= 90 ? "up" : "down"}
        />
      </div>

      {/* ── Controls ────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-navy-600 p-1 bg-white dark:bg-navy-800">
          {(["7d", "30d", "90d", "1y"] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 text-[11px] font-semibold rounded-md transition ${
                timeRange === range
                  ? "gold-gradient text-navy-950"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Filter size={13} className="text-slate-400" />
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          {(["attendance", "leaves", "payroll", "performance"] as ChartMetric[]).map((metric) => (
            <button
              key={metric}
              onClick={() => setActiveChart(metric)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-lg transition ${
                activeChart === metric
                  ? "gold-gradient text-navy-950"
                  : "border border-slate-200 dark:border-navy-600 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {metric === "attendance" && <ClipboardCheck size={13} />}
              {metric === "leaves" && <CalendarDays size={13} />}
              {metric === "payroll" && <IndianRupee size={13} />}
              {metric === "performance" && <Star size={13} />}
              <span className="hidden sm:inline capitalize">{metric}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Grid ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ── Left Column ──────────────────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-5">

          {/* Department Salary Distribution */}
          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                <Building2 size={16} className="text-gold" />
                Department Salary Distribution
              </h3>
              <span className="text-[11px] text-slate-400">
                Total: ₹{(deptSalaryTotal / 1000).toFixed(1)}K
              </span>
            </div>
            <div className="space-y-2.5">
              {deptStats.map((dept) => (
                <MiniBar
                  key={dept.department}
                  label={dept.department}
                  value={dept.salary}
                  max={maxDeptSalary}
                  color="#4338CA"
                />
              ))}
            </div>
          </section>

          {/* Attendance Trend */}
          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                <BarChart3 size={16} className="text-gold" />
                Attendance Trend ({timeRange})
              </h3>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Present
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  Absent
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  Late
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="px-3 py-2 font-semibold">Date</th>
                    <th className="px-3 py-2 font-semibold">Day</th>
                    <th className="px-3 py-2 font-semibold text-center">Present</th>
                    <th className="px-3 py-2 font-semibold text-center">Absent</th>
                    <th className="px-3 py-2 font-semibold text-center">Late</th>
                    <th className="px-3 py-2 font-semibold text-center">Leave</th>
                    <th className="px-3 py-2 font-semibold text-center">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {attendanceTrend.map((day) => {
                    const rate = day.totalStaff > 0 ? Math.round((day.present / day.totalStaff) * 100) : 0;
                    return (
                      <tr
                        key={day.date}
                        className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                      >
                        <td className="px-3 py-2 font-medium text-slate-700 dark:text-slate-200">{day.date}</td>
                        <td className="px-3 py-2 text-slate-400">{day.dayOfWeek}</td>
                        <td className="px-3 py-2 text-center font-semibold text-emerald-600 dark:text-emerald-400">{day.present}</td>
                        <td className="px-3 py-2 text-center font-semibold text-rose-600 dark:text-rose-400">{day.absent}</td>
                        <td className="px-3 py-2 text-center font-semibold text-amber-600 dark:text-amber-400">{day.late}</td>
                        <td className="px-3 py-2 text-center font-semibold text-blue-600 dark:text-blue-400">{day.leave}</td>
                        <td className="px-3 py-2 text-center">
                          <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            rate >= 80
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                              : rate >= 60
                                ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                                : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                          }`}>
                            {rate}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Recent Attendance Records */}
          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                <ClipboardCheck size={16} className="text-gold" />
                Recent Attendance Records
              </h3>
              <span className="text-[11px] text-slate-400">Last 20 entries</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="px-3 py-2 font-semibold">Employee</th>
                    <th className="px-3 py-2 font-semibold">Date</th>
                    <th className="px-3 py-2 font-semibold">Check In</th>
                    <th className="px-3 py-2 font-semibold">Check Out</th>
                    <th className="px-3 py-2 font-semibold">Hours</th>
                    <th className="px-3 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {recentAttendance.map((record) => (
                    <tr
                      key={record.id}
                      className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                    >
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                            {record.staffName.split(" ").map((p) => p[0]).join("")}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-700 dark:text-slate-100">{record.staffName}</p>
                            <p className="text-[10px] text-slate-400">{record.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2 text-slate-500">{record.date}</td>
                      <td className="px-3 py-2 font-medium text-slate-700 dark:text-slate-200">{record.checkIn}</td>
                      <td className="px-3 py-2 text-slate-500">{record.checkOut}</td>
                      <td className="px-3 py-2 text-slate-500">{record.hours}</td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          record.status === "Present"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                            : record.status === "Absent"
                              ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                              : record.status === "Late"
                                ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                                : record.status === "Half Day"
                                  ? "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300"
                                  : "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                        }`}>
                          {record.status === "Present" && <CheckCircle2 size={10} />}
                          {record.status === "Absent" && <Ban size={10} />}
                          {record.status === "Late" && <AlertTriangle size={10} />}
                          {record.status === "Half Day" && <Clock3 size={10} />}
                          {record.status === "Leave" && <CalendarDays size={10} />}
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* ── Right Column ─────────────────────────────────────────────── */}
        <div className="space-y-5">

          {/* Attendance Summary */}
          <section className="card p-5">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <PieChart size={16} className="text-gold" />
              Attendance Summary
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/30">
                <div className="flex items-center gap-2">
                  <UserCheck size={14} className="text-emerald-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">Present</span>
                </div>
                <span className="text-[13px] font-bold text-emerald-600 dark:text-emerald-400">
                  {attendanceSummary.present}
                  <span className="text-[11px] font-normal text-slate-400 ml-1">
                    ({Math.round((attendanceSummary.present / Math.max(attendanceSummary.total, 1)) * 100)}%)
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/30">
                <div className="flex items-center gap-2">
                  <UserX size={14} className="text-rose-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">Absent</span>
                </div>
                <span className="text-[13px] font-bold text-rose-600 dark:text-rose-400">
                  {attendanceSummary.absent}
                  <span className="text-[11px] font-normal text-slate-400 ml-1">
                    ({Math.round((attendanceSummary.absent / Math.max(attendanceSummary.total, 1)) * 100)}%)
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30">
                <div className="flex items-center gap-2">
                  <Clock3 size={14} className="text-amber-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">Late</span>
                </div>
                <span className="text-[13px] font-bold text-amber-600 dark:text-amber-400">
                  {attendanceSummary.late}
                  <span className="text-[11px] font-normal text-slate-400 ml-1">
                    ({Math.round((attendanceSummary.late / Math.max(attendanceSummary.total, 1)) * 100)}%)
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-orange-50/50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800/30">
                <div className="flex items-center gap-2">
                  <CalendarDays size={14} className="text-orange-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">Half Day</span>
                </div>
                <span className="text-[13px] font-bold text-orange-600 dark:text-orange-400">
                  {attendanceSummary.halfDay}
                  <span className="text-[11px] font-normal text-slate-400 ml-1">
                    ({Math.round((attendanceSummary.halfDay / Math.max(attendanceSummary.total, 1)) * 100)}%)
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-blue-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">On Leave</span>
                </div>
                <span className="text-[13px] font-bold text-blue-600 dark:text-blue-400">
                  {attendanceSummary.leave}
                  <span className="text-[11px] font-normal text-slate-400 ml-1">
                    ({Math.round((attendanceSummary.leave / Math.max(attendanceSummary.total, 1)) * 100)}%)
                  </span>
                </span>
              </div>
            </div>
          </section>

          {/* Role Distribution */}
          <section className="card p-5">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <UserCog size={16} className="text-gold" />
              Role Distribution
            </h3>
            <div className="space-y-2.5">
              {roleDist.map((r) => (
                <MiniBar
                  key={r.role}
                  label={r.role}
                  value={r.count}
                  max={maxRoleCount}
                  color="#0D9488"
                />
              ))}
            </div>
          </section>

          {/* Employee Status Breakdown */}
          <section className="card p-5">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <Activity size={16} className="text-gold" />
              Employee Status
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/30">
                <div className="flex items-center gap-2">
                  <UserCheck size={14} className="text-emerald-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">Active</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-emerald-600 dark:text-emerald-400">{activeStaff.length}</span>
                  <span className="text-[11px] text-emerald-500 flex items-center gap-0.5">
                    <ArrowUpRight size={11} />
                    {Math.round((activeStaff.length / STAFF.length) * 100)}%
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30">
                <div className="flex items-center gap-2">
                  <Clock3 size={14} className="text-amber-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">On Leave</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-amber-600 dark:text-amber-400">{onLeaveStaff.length}</span>
                  <span className="text-[11px] text-amber-500 flex items-center gap-0.5">
                    <ArrowUpRight size={11} />
                    {Math.round((onLeaveStaff.length / STAFF.length) * 100)}%
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/30">
                <div className="flex items-center gap-2">
                  <UserX size={14} className="text-rose-600" />
                  <span className="text-[13px] text-slate-700 dark:text-slate-200">Resigned</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-rose-600 dark:text-rose-400">{resignedStaff.length}</span>
                  <span className="text-[11px] text-rose-500 flex items-center gap-0.5">
                    <ArrowDownRight size={11} />
                    {Math.round((resignedStaff.length / STAFF.length) * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Performance Overview */}
          <section className="card p-5">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <Star size={16} className="text-gold" />
              Performance Overview
            </h3>
            <div className="space-y-3">
              {Object.entries(
                Object.values(STAFF_EXTRAS).reduce<Record<string, number>>((acc, e) => {
                  acc[e.performance] = (acc[e.performance] ?? 0) + 1;
                  return acc;
                }, {})
              )
                .sort((a, b) => b[1] - a[1])
                .map(([rating, count]) => {
                  const colors: Record<string, string> = {
                    Excellent: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-900/10 dark:text-emerald-300 dark:border-emerald-800/30",
                    "Very Good": "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/10 dark:text-blue-300 dark:border-blue-800/30",
                    Good: "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-900/10 dark:text-amber-300 dark:border-amber-800/30",
                    Average: "bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/10 dark:text-orange-300 dark:border-orange-800/30",
                    Poor: "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-900/10 dark:text-rose-300 dark:border-rose-800/30",
                  };
                  return (
                    <div
                      key={rating}
                      className={`flex items-center justify-between p-3 rounded-lg border ${colors[rating] ?? "bg-slate-50 text-slate-700 border-slate-100"}`}
                    >
                      <span className="text-[13px] font-medium">{rating}</span>
                      <span className="text-[13px] font-bold">{count}</span>
                    </div>
                  );
                })}
            </div>
          </section>

          {/* Quick Stats */}
          <section className="card p-5">
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <BarChart3 size={16} className="text-gold" />
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 text-center">
                <p className="text-[20px] font-bold text-slate-800 dark:text-white">{DEPARTMENTS.length}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Departments</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 text-center">
                <p className="text-[20px] font-bold text-slate-800 dark:text-white">
                  {Object.keys(STAFF_EXTRAS).length}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">With Records</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 text-center">
                <p className="text-[20px] font-bold text-slate-800 dark:text-white">{avgAttendance}%</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Avg Attendance</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 text-center">
                <p className="text-[20px] font-bold text-slate-800 dark:text-white">{avgPerformance}%</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Avg Performance</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}