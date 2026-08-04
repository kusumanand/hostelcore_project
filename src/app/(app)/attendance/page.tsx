"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import QRCode from "qrcode";
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  Moon,
  Sun,
  AlertTriangle,
  Search,
  ChevronLeft,
  ChevronRight,
  Users,
  Ban,
  QrCode,
  Camera,
  CameraOff,
  ScanLine,
  Loader2,
  Smartphone,
  History,
  User,
  Zap,
  CalendarDays,
  RefreshCw,
  LayoutGrid,
  IdCard,
} from "lucide-react";
import {
  ATTENDANCE_RECORDS,
  DAILY_ATTENDANCE,
  type AttendanceStatus,
} from "@/lib/data/attendance-data";
import { STAFF } from "@/lib/data/staff-data";
import {
  SEC_RESIDENTS,
  ATTENDANCE_SCAN_LOG,
  initials,
  type AttendanceScanLog,
} from "@/lib/data/security-attendance-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

// ═══════════════════════════════════════════════════════════════════════════════
// Shared status helpers (Staff tab)
// ═══════════════════════════════════════════════════════════════════════════════
const statusColors: Record<AttendanceStatus, string> = {
  Present: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Absent: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Half Day": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Leave: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Late: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
};

const statusIcons: Record<AttendanceStatus, React.ReactNode> = {
  Present: <CheckCircle2 size={14} />,
  Absent: <XCircle size={14} />,
  "Half Day": <Moon size={14} />,
  Leave: <Sun size={14} />,
  Late: <AlertTriangle size={14} />,
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

function formatDate(date: number, month: number, year: number) {
  const mmm = MONTHS[month - 1].slice(0, 3);
  const dd = String(date).padStart(2, "0");
  return `${dd} ${mmm} ${year}`;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Staff Attendance Tab (preserved from original implementation)
// ═══════════════════════════════════════════════════════════════════════════════
function StaffAttendanceTab() {
  const now = new Date();
  const [selectedDate, setSelectedDate] = useState(now.getDate());
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AttendanceStatus | "All">("All");

  const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
  const dateStr = formatDate(selectedDate, selectedMonth, selectedYear);
  const dailySummary = DAILY_ATTENDANCE.find((d) => d.date === dateStr);

  const dayRecords = useMemo(() => {
    return ATTENDANCE_RECORDS.filter((rec) => rec.date === dateStr);
  }, [dateStr]);

  const absentStaff = useMemo(() => {
    const presentIds = new Set(dayRecords.map((r) => r.staffId));
    return STAFF.filter((s) => !presentIds).map((s) => ({
      id: `ABS-${s.id}`,
      staffId: s.id,
      staffName: s.name,
      department: s.department,
      role: s.role,
      date: dateStr,
      checkIn: "-",
      checkOut: "-",
      hours: "0h 00m",
      status: "Absent" as AttendanceStatus,
      remarks: "No record found",
    }));
  }, [dayRecords, dateStr]);

  const allRecords = useMemo(() => {
    const combined = [...dayRecords, ...absentStaff];
    return combined.filter((rec) => {
      const matchesQuery = `${rec.staffName} ${rec.staffId} ${rec.role} ${rec.department}`
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesQuery && (statusFilter === "All" || rec.status === statusFilter);
    });
  }, [dayRecords, absentStaff, query, statusFilter]);

  const presentCount = dayRecords.filter((r) => r.status === "Present").length;
  const absentCount = dayRecords.filter((r) => r.status === "Absent").length + absentStaff.length;
  const halfDayCount = dayRecords.filter((r) => r.status === "Half Day").length;
  const leaveCount = dayRecords.filter((r) => r.status === "Leave").length;
  const lateCount = dayRecords.filter((r) => r.status === "Late").length;
  const totalStaff = STAFF.length;

  const changeDate = (delta: number) => {
    let newDate = selectedDate + delta;
    let newMonth = selectedMonth;
    let newYear = selectedYear;

    if (newDate < 1) {
      newMonth -= 1;
      if (newMonth < 1) {
        newMonth = 12;
        newYear -= 1;
      }
      newDate = getDaysInMonth(newMonth, newYear);
    } else if (newDate > daysInMonth) {
      newMonth += 1;
      if (newMonth > 12) {
        newMonth = 1;
        newYear += 1;
      }
      newDate = 1;
    }

    setSelectedDate(newDate);
    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
  };

  return (
    <div className="space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Staff" value={String(totalStaff)} delta={dateStr} deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Present" value={String(presentCount)} delta={`${totalStaff > 0 ? Math.round((presentCount / totalStaff) * 100) : 0}%`} deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Absent" value={String(absentCount)} delta={`${totalStaff > 0 ? Math.round((absentCount / totalStaff) * 100) : 0}%`} deltaTone="down" />
        <StatCard icon={<Moon size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Half Days" value={String(halfDayCount)} delta={`${totalStaff > 0 ? Math.round((halfDayCount / totalStaff) * 100) : 0}%`} deltaTone="neutral" />
        <StatCard icon={<Sun size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Leaves" value={String(leaveCount)} delta="Approved" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#EA580C" iconBg="#FFF7ED" label="Late" value={String(lateCount)} delta="Arrivals" deltaTone="down" />
      </div>

      {/* Date Picker Section */}
      <section className="card p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gold" />
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Attendance for {dateStr}</h2>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1">
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Year</label>
              <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                {Array.from({ length: 5 }, (_, i) => {
                  const y = now.getFullYear() - 2 + i;
                  return <option key={y} value={y}>{y}</option>;
                })}
              </select>
            </div>
            <div className="flex items-center gap-1">
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Month</label>
              <select value={selectedMonth} onChange={(e) => {
                const m = Number(e.target.value);
                setSelectedMonth(m);
                if (selectedDate > getDaysInMonth(m, selectedYear)) setSelectedDate(getDaysInMonth(m, selectedYear));
              }} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                {MONTHS.map((name, idx) => <option key={idx + 1} value={idx + 1}>{name}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-1 border-l border-slate-200 pl-3 dark:border-navy-600">
              <button onClick={() => changeDate(-1)} className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <ChevronLeft size={16} className="text-slate-600 dark:text-slate-300" />
              </button>
              <select value={selectedDate} onChange={(e) => setSelectedDate(Number(e.target.value))} className="w-20 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 text-center outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                {Array.from({ length: daysInMonth }, (_, i) => <option key={i + 1} value={i + 1}>Day {i + 1}</option>)}
              </select>
              <button onClick={() => changeDate(1)} className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <ChevronRight size={16} className="text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>
        </div>

        {dailySummary && (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3 border-t border-slate-100 pt-4 dark:border-navy-700/60">
            <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><CheckCircle2 size={14} className="text-emerald-500" /><span>Present: <strong>{dailySummary.present}</strong></span></div>
            <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><XCircle size={14} className="text-rose-500" /><span>Absent: <strong>{dailySummary.absent}</strong></span></div>
            <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><Moon size={14} className="text-amber-500" /><span>Half Day: <strong>{dailySummary.halfDay}</strong></span></div>
            <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><Sun size={14} className="text-blue-500" /><span>Leave: <strong>{dailySummary.leave}</strong></span></div>
            <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><AlertTriangle size={14} className="text-orange-500" /><span>Late: <strong>{dailySummary.late}</strong></span></div>
          </div>
        )}
      </section>

      {/* Attendance Records Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Staff Attendance Records</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {allRecords.length} of {totalStaff} staff members</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search staff..." className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as AttendanceStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Half Day">Half Day</option>
              <option value="Leave">Leave</option>
              <option value="Late">Late</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Staff</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Check In</th>
                <th className="px-4 py-3 font-semibold">Check Out</th>
                <th className="px-4 py-3 font-semibold">Hours</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {allRecords.map((record) => (
                <tr key={record.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {record.staffName.split(" ").map((part) => part[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{record.staffName}</p>
                        <p className="text-[11px] text-slate-400">{record.staffId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">{record.role}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{record.department}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">
                    {record.checkIn === "-" ? <span className="text-slate-400">--:--</span> : record.checkIn}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">
                    {record.checkOut === "-" ? <span className="text-slate-400">--:--</span> : record.checkOut}
                  </td>
                  <td className="px-4 py-3">{record.hours}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[record.status]}`}>
                      {statusIcons[record.status]}{record.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 max-w-[200px] truncate">{record.remarks}</td>
                </tr>
              ))}
              {!allRecords.length && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No attendance records match the selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Half Days & Leaves Summary */}
      <section className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Half Days & Leaves Overview</h2>
        {allRecords.filter((r) => r.status === "Half Day" || r.status === "Leave" || r.status === "Absent").length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {allRecords.filter((r) => r.status === "Half Day" || r.status === "Leave" || r.status === "Absent").map((record) => (
              <div key={record.id} className={`rounded-xl border p-4 ${record.status === "Half Day" ? "border-amber-200 bg-amber-50/50 dark:border-amber-700/30 dark:bg-amber-900/10" : record.status === "Leave" ? "border-blue-200 bg-blue-50/50 dark:border-blue-700/30 dark:bg-blue-900/10" : "border-rose-200 bg-rose-50/50 dark:border-rose-700/30 dark:bg-rose-900/10"}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[10px] font-bold text-slate-700 shadow-sm dark:bg-navy-800 dark:text-slate-200">
                      {record.staffName.split(" ").map((part) => part[0]).join("")}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{record.staffName}</p>
                      <p className="text-[11px] text-slate-400">{record.role}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[record.status]}`}>
                    {statusIcons[record.status]}{record.status}
                  </span>
                </div>
                <p className="mt-3 text-[12px] text-slate-500 dark:text-slate-400">{record.remarks}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-8 text-slate-400">
            <CheckCircle2 size={20} className="mr-2 text-emerald-500" />
            <span className="text-[13px]">No half days, leaves, or absences recorded for this date.</span>
          </div>
        )}
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// QR Attendance Tab
// ═══════════════════════════════════════════════════════════════════════════════
const scanStatusStyle: Record<AttendanceScanLog["status"], string> = {
  verified: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  invalid: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  duplicate: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

const MOCK_QR_MAP: Record<string, { id: string; name: string; room: string }> = Object.fromEntries(
  SEC_RESIDENTS.map((r) => [r.qrCode.toUpperCase(), { id: r.id, name: r.name, room: r.room }])
);

function QrAttendanceTab() {
  const [scans, setScans] = useState<AttendanceScanLog[]>(ATTENDANCE_SCAN_LOG);
  const [qrInput, setQrInput] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [scanResult, setScanResult] = useState<AttendanceScanLog["status"] | null>(null);
  const [scannedResident, setScannedResident] = useState<{ name: string; room: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [methodFilter, setMethodFilter] = useState<string>("All");

  const handleQrSubmit = useCallback(() => {
    const trimmed = qrInput.trim().toUpperCase();
    if (!trimmed) return;

    const resident = MOCK_QR_MAP[trimmed];
    if (!resident) {
      setScanResult("invalid");
      setScannedResident(null);
      setQrInput("");
      return;
    }

    const duplicate = scans.find((s) => s.residentId === resident.id && s.status === "verified");
    const now = new Date();
    const timestamp = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

    if (duplicate) {
      setScanResult("duplicate");
      setScannedResident(resident);
    } else {
      setScanResult("verified");
      setScannedResident(resident);
      const newScan: AttendanceScanLog = {
        id: `SCN-${Date.now()}`,
        residentId: resident.id,
        residentName: resident.name,
        room: resident.room,
        method: "QR",
        timestamp,
        status: "verified",
        device: "QR Scanner #1",
        location: "Main Gate",
      };
      setScans((prev) => [newScan, ...prev]);
    }
    setQrInput("");
  }, [qrInput, scans]);

  const filteredScans = useMemo(() => {
    return scans.filter((s) => {
      const matchesQ = !searchQuery || s.residentName.toLowerCase().includes(searchQuery.toLowerCase()) || s.room.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesM = methodFilter === "All" || s.method === methodFilter;
      return matchesQ && matchesM;
    });
  }, [scans, searchQuery, methodFilter]);

  const totalScans = scans.length;
  const verified = scans.filter((s) => s.status === "verified").length;
  const invalid = scans.filter((s) => s.status === "invalid").length;
  const unique = new Set(scans.filter((s) => s.status === "verified").map((s) => s.residentId)).size;

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<QrCode size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Total Scans Today" value={String(totalScans)} delta={`${verified} valid`} deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Valid Scans" value={String(verified)} delta={`${unique} residents`} deltaTone="neutral" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Invalid Scans" value={String(invalid)} delta={invalid > 0 ? "Requires attention" : "All clear"} deltaTone={invalid > 0 ? "down" : "up"} />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Registered Residents" value={String(SEC_RESIDENTS.length)} delta="QR enabled" deltaTone="neutral" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left - Scanner */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <ScanLine size={18} className="text-gold" /> QR Attendance Scanner
              </h3>
              <button
                onClick={() => setCameraOn(!cameraOn)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium transition ${cameraOn ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300"}`}
              >
                {cameraOn ? <Camera size={14} /> : <CameraOff size={14} />}
                {cameraOn ? "Camera On" : "Camera Off"}
              </button>
            </div>

            <div className={`relative rounded-xl border-2 border-dashed transition-all ${cameraOn ? "border-emerald-300 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-500/5" : "border-slate-300 dark:border-navy-600 bg-slate-50 dark:bg-navy-800/50"}`}>
              <div className="aspect-video flex flex-col items-center justify-center">
                {cameraOn ? (
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mb-3">
                      <Loader2 size={36} className="text-emerald-500 animate-spin" />
                    </div>
                    <p className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400">Camera Active</p>
                    <p className="text-[11px] text-slate-500 mt-1">Point camera at resident QR pass</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center mb-3">
                      <QrCode size={36} className="text-slate-400" />
                    </div>
                    <p className="text-[13px] font-medium text-slate-600 dark:text-slate-400">Camera Disabled</p>
                    <p className="text-[11px] text-slate-400 mt-1">Enable camera or enter QR code manually</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-400 mb-1.5 block">Manual QR Code Entry</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleQrSubmit()}
                  placeholder="Enter QR code (e.g. QR-RES-001)"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 outline-none focus:border-gold/50"
                />
                <button onClick={handleQrSubmit} className="px-5 py-2.5 rounded-xl gold-gradient text-white text-[13px] font-semibold hover:opacity-90 transition flex items-center gap-2">
                  <ScanLine size={15} /> Scan
                </button>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5">Test with: QR-RES-001 through QR-RES-012</p>
            </div>
          </div>

          {/* Resident QR Passes */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <IdCard size={18} className="text-gold" /> Resident QR Passes
              </h3>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <RefreshCw size={12} /> Auto-generated
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SEC_RESIDENTS.map((r) => <ResidentQrCard key={r.id} residentId={r.id} name={r.name} room={r.room} qrValue={r.qrCode} />)}
            </div>
          </div>
        </div>

        {/* Right - Scan Log */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <History size={18} className="text-gold" /> Today's Scan Log
              </h3>
              <select value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)} className="text-[12px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-transparent text-slate-600 dark:text-slate-300 outline-none">
                <option value="All">All Methods</option>
                <option value="QR">QR</option>
                <option value="Face">Face</option>
                <option value="Biometric">Biometric</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 mb-4">
              <Search size={15} className="text-slate-400 shrink-0" />
              <input type="text" placeholder="Search by name or room..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="text-[13px] text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none w-full placeholder:text-slate-400" />
            </div>

            <div className="space-y-1.5 max-h-[460px] overflow-y-auto">
              {filteredScans.length === 0 ? (
                <div className="text-center py-8">
                  <Smartphone size={32} className="mx-auto text-slate-300 dark:text-navy-600 mb-2" />
                  <p className="text-[13px] text-slate-500">No scans recorded yet</p>
                </div>
              ) : (
                filteredScans.map((scan) => (
                  <div key={scan.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center shrink-0 text-navy-950 text-[10px] font-bold">
                        {initials(scan.residentName)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate">{scan.residentName}</p>
                        <p className="text-[11px] text-slate-400">{scan.room} · {scan.device} · {scan.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={11} />{scan.timestamp}</span>
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${scanStatusStyle[scan.status]}`}>{scan.status}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Zap size={15} className="text-gold" /> Quick Info</h3>
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between"><span className="text-slate-500">Attendance Method</span><span className="font-medium text-slate-700 dark:text-slate-200">QR Pass Scan</span></div>
              <div className="flex justify-between"><span className="text-slate-500">QR Pass Validity</span><span className="font-medium text-slate-700 dark:text-slate-200">This Academic Year</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Registered Residents</span><span className="font-medium text-slate-700 dark:text-slate-200">{SEC_RESIDENTS.length}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Face Enrolled</span><span className="font-medium text-emerald-600 dark:text-emerald-400">{SEC_RESIDENTS.filter((r) => r.faceEnrolled).length}</span></div>
              <div className="border-t border-slate-200 dark:border-navy-700/60 pt-2 mt-2 flex justify-between">
                <span className="text-slate-500">Scan Success Rate</span>
                <span className="font-semibold text-slate-800 dark:text-white">{totalScans > 0 ? Math.round((verified / totalScans) * 100) : 0}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scan Result Overlay */}
      {scanResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className={`border rounded-2xl p-8 max-w-sm w-full mx-4 shadow-xl ${scanResult === "verified" ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/30" : scanResult === "invalid" ? "bg-rose-50 dark:bg-rose-500/10 border-rose-300 dark:border-rose-500/30" : "bg-amber-50 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/30"}`}>
            <div className="flex flex-col items-center text-center space-y-4">
              {scanResult === "verified" ? <CheckCircle2 size={48} className="text-emerald-500" /> : scanResult === "invalid" ? <XCircle size={48} className="text-rose-500" /> : <AlertTriangle size={48} className="text-amber-500" />}
              <div>
                <h3 className={`text-xl font-bold ${scanResult === "verified" ? "text-emerald-700 dark:text-emerald-300" : scanResult === "invalid" ? "text-rose-700 dark:text-rose-300" : "text-amber-700 dark:text-amber-300"}`}>
                  {scanResult === "verified" ? "Attendance Marked!" : scanResult === "invalid" ? "Invalid QR Code" : "Already Marked"}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  {scanResult === "verified" ? "Resident check-in recorded" : scanResult === "invalid" ? "No matching resident found" : "This resident was already scanned"}
                </p>
              </div>
              {scanResult === "verified" && scannedResident && (
                <div className="bg-white dark:bg-navy-800 rounded-xl px-6 py-3 w-full border border-slate-200 dark:border-navy-700">
                  <div className="flex items-center gap-3 justify-center">
                    <User size={18} className="text-slate-400" />
                    <div className="text-left">
                      <p className="font-semibold text-slate-800 dark:text-white text-sm">{scannedResident.name}</p>
                      <p className="text-xs text-slate-500">Room: {scannedResident.room}</p>
                    </div>
                  </div>
                </div>
              )}
              <button onClick={() => { setScanResult(null); setScannedResident(null); }} className="px-6 py-2.5 rounded-xl bg-slate-800 dark:bg-navy-700 text-white text-sm font-semibold hover:bg-slate-700 transition">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ResidentQrCard({ residentId, name, room, qrValue }: { residentId: string; name: string; room: string; qrValue: string }) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(qrValue, { width: 128, margin: 1, color: { dark: "#0a1024", light: "#ffffff" } })
      .then((url) => { if (active) setDataUrl(url); })
      .catch(() => { if (active) setDataUrl(""); });
    return () => { active = false; };
  }, [qrValue]);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-navy-700/60 bg-slate-50 dark:bg-navy-900 p-3 flex flex-col items-center text-center gap-2">
      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={dataUrl} alt={`QR for ${name}`} width={76} height={76} className="rounded-lg bg-white p-1" />
      ) : (
        <div className="w-[76px] h-[76px] rounded-lg bg-white dark:bg-navy-800 flex items-center justify-center">
          <Loader2 size={20} className="animate-spin text-slate-400" />
        </div>
      )}
      <div>
        <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">{name}</p>
        <p className="text-[10px] text-slate-400">{room} · {residentId}</p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main Page (Tabbed Hub)
// ═══════════════════════════════════════════════════════════════════════════════
type TabKey = "qr" | "staff";

export default function AttendancePage() {
  const [tab, setTab] = useState<TabKey>("qr");

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "qr", label: "QR Attendance", icon: <QrCode size={15} /> },
    { key: "staff", label: "Staff Attendance", icon: <Users size={15} /> },
  ];

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security & Attendance · Attendance Hub" />

      {/* Tab switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 card p-2">
        <div className="flex items-center gap-2 px-2">
          <LayoutGrid size={15} className="text-gold" />
          <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Attendance Hub</span>
        </div>
        <div className="flex gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-medium transition ${tab === t.key ? "gold-gradient text-navy-950 shadow-sm" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700"}`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
        <div className="hidden sm:block ml-auto pr-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-navy-900 text-[11px] text-slate-500 dark:text-slate-400">
            <CalendarDays size={13} className="text-gold" />
            {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
          </div>
        </div>
      </div>

      {tab === "qr" ? <QrAttendanceTab /> : <StaffAttendanceTab />}
    </main>
  );
}

