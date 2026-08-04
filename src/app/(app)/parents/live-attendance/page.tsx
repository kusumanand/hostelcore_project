"use client";

import { useState, useMemo } from "react";
import {
  Fingerprint,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  X,
  ChevronRight,
  Calendar,
  User,
  MapPin,
  Wifi,
  Smartphone,
  AlertTriangle,
  BarChart3,
  Users,
  Eye,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  parentId: string;
  parentName: string;
  hostel: string;
  room: string;
  date: string;
  checkIn: string;
  checkOut: string | null;
  status: "Present" | "Absent" | "Late" | "Half-Day" | "Holiday";
  method: "QR" | "Face" | "Biometric" | "Manual";
  verifiedBy?: string;
  location: string;
  device: string;
}

const initialAttendance: AttendanceRecord[] = [
  { id: "ATT-001", studentId: "STU-001", studentName: "Aarav Sharma", parentId: "PAR001", parentName: "Rajesh Sharma", hostel: "Boys Hostel A", room: "A-101", date: "14 Jul 2026", checkIn: "07:45 AM", checkOut: "06:30 PM", status: "Present", method: "QR", location: "Main Gate", device: "QR Scanner #1" },
  { id: "ATT-002", studentId: "STU-002", studentName: "Ananya Gupta", parentId: "PAR003", parentName: "Anil Gupta", hostel: "Girls Hostel", room: "G-201", date: "14 Jul 2026", checkIn: "08:00 AM", checkOut: null, status: "Present", method: "Face", location: "Girls Hostel Entrance", device: "Face Scanner #2" },
  { id: "ATT-003", studentId: "STU-003", studentName: "Neha Verma", parentId: "PAR005", parentName: "Rakesh Verma", hostel: "Girls Hostel", room: "G-105", date: "14 Jul 2026", checkIn: "08:15 AM", checkOut: "05:45 PM", status: "Present", method: "Biometric", location: "Main Gate", device: "Biometric #3" },
  { id: "ATT-004", studentId: "STU-004", studentName: "Rohan Singh", parentId: "PAR006", parentName: "Kavita Singh", hostel: "Boys Hostel B", room: "B-301", date: "14 Jul 2026", checkIn: "09:30 AM", checkOut: null, status: "Late", method: "QR", location: "Main Gate", device: "QR Scanner #2" },
  { id: "ATT-005", studentId: "STU-001", studentName: "Aarav Sharma", parentId: "PAR001", parentName: "Rajesh Sharma", hostel: "Boys Hostel A", room: "A-101", date: "13 Jul 2026", checkIn: "07:50 AM", checkOut: "07:00 PM", status: "Present", method: "QR", location: "Main Gate", device: "QR Scanner #1" },
  { id: "ATT-006", studentId: "STU-002", studentName: "Ananya Gupta", parentId: "PAR003", parentName: "Anil Gupta", hostel: "Girls Hostel", room: "G-201", date: "13 Jul 2026", checkIn: "", checkOut: null, status: "Absent", method: "Manual", verifiedBy: "Warden", location: "-", device: "-" },
  { id: "ATT-007", studentId: "STU-003", studentName: "Neha Verma", parentId: "PAR005", parentName: "Rakesh Verma", hostel: "Girls Hostel", room: "G-105", date: "13 Jul 2026", checkIn: "08:00 AM", checkOut: "12:00 PM", status: "Half-Day", method: "Face", location: "Girls Hostel Entrance", device: "Face Scanner #2" },
  { id: "ATT-008", studentId: "STU-004", studentName: "Rohan Singh", parentId: "PAR006", parentName: "Kavita Singh", hostel: "Boys Hostel B", room: "B-301", date: "13 Jul 2026", checkIn: "07:55 AM", checkOut: "06:15 PM", status: "Present", method: "Biometric", location: "Main Gate", device: "Biometric #3" },
  { id: "ATT-009", studentId: "STU-001", studentName: "Aarav Sharma", parentId: "PAR001", parentName: "Rajesh Sharma", hostel: "Boys Hostel A", room: "A-101", date: "12 Jul 2026", checkIn: "08:00 AM", checkOut: "06:45 PM", status: "Present", method: "QR", location: "Main Gate", device: "QR Scanner #1" },
  { id: "ATT-010", studentId: "STU-002", studentName: "Ananya Gupta", parentId: "PAR003", parentName: "Anil Gupta", hostel: "Girls Hostel", room: "G-201", date: "12 Jul 2026", checkIn: "07:30 AM", checkOut: "08:00 PM", status: "Present", method: "Face", location: "Girls Hostel Entrance", device: "Face Scanner #2" },
];

const statusStyle: Record<string, string> = {
  Present: "bg-emerald-50 text-emerald-700",
  Absent: "bg-rose-50 text-rose-700",
  Late: "bg-amber-50 text-amber-700",
  "Half-Day": "bg-blue-50 text-blue-700",
  Holiday: "bg-purple-50 text-purple-700",
};

const methodStyle: Record<string, string> = {
  QR: "bg-cyan-50 text-cyan-700",
  Face: "bg-indigo-50 text-indigo-700",
  Biometric: "bg-emerald-50 text-emerald-700",
  Manual: "bg-slate-50 text-slate-700",
};

export default function LiveAttendancePage() {
  const [attendance, setAttendance] = useState(initialAttendance);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState<AttendanceRecord | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const filteredAttendance = useMemo(() => {
    return attendance.filter((a) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || a.studentName.toLowerCase().includes(q) || a.parentName.toLowerCase().includes(q) || a.hostel.toLowerCase().includes(q) || a.room.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || a.status === statusFilter;
      const matchesDate = dateFilter === "All" || a.date === dateFilter;
      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [attendance, search, statusFilter, dateFilter]);

  const uniqueDates = useMemo(() => [...new Set(attendance.map(a => a.date))], [attendance]);

  const stats = [
    { label: "Today's Records", value: attendance.filter(a => a.date === "14 Jul 2026").length, icon: Fingerprint, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Present Today", value: attendance.filter(a => a.date === "14 Jul 2026" && a.status === "Present").length, icon: CheckCircle, color: "#059669", bg: "#E6F7EF" },
    { label: "Absent Today", value: attendance.filter(a => a.date === "14 Jul 2026" && a.status === "Absent").length, icon: XCircle, color: "#E11D48", bg: "#FDE9ED" },
    { label: "Late Today", value: attendance.filter(a => a.date === "14 Jul 2026" && a.status === "Late").length, icon: Clock, color: "#D97706", bg: "#FEF3C7" },
  ];

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Live Attendance" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by student, parent, hostel, or room..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Status</option>
            <option>Present</option>
            <option>Absent</option>
            <option>Late</option>
            <option>Half-Day</option>
          </select>
          <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Dates</option>
            {uniqueDates.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Parent</th>
                <th className="px-4 py-3 font-medium">Hostel / Room</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Check In</th>
                <th className="px-4 py-3 font-medium">Check Out</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Method</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendance.map((record) => (
                <tr key={record.id} className="border-b last:border-0 border-slate-50 dark:border-navy-800 hover:bg-slate-50/70 dark:hover:bg-navy-800/40 cursor-pointer transition-colors" onClick={() => { setSelectedRecord(record); setShowDetail(true); }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                        {record.studentName.split(" ").map(n => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{record.studentName}</p>
                        <p className="text-[11px] text-slate-400">{record.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{record.parentName}</td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{record.hostel} / {record.room}</td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{record.date}</td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{record.checkIn || "—"}</td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{record.checkOut || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusStyle[record.status]}`}>{record.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${methodStyle[record.method]}`}>{record.method}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedRecord(record); setShowDetail(true); }} className="p-1.5 hover:bg-slate-100 rounded dark:hover:bg-navy-700" title="View Details">
                      <Eye size={14} className="text-slate-500" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredAttendance.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-10 text-center text-[13px] text-slate-400">No attendance records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showDetail && selectedRecord && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetail(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedRecord.studentName}</p>
                <p className="text-[12px] text-slate-400">{selectedRecord.id}</p>
              </div>
              <button onClick={() => setShowDetail(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <span className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyle[selectedRecord.status]}`}>{selectedRecord.status}</span>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Student</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium mt-1">{selectedRecord.studentName}</p>
                <p className="text-[12px] text-slate-400">{selectedRecord.studentId}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parent</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedRecord.parentName}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Location</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedRecord.hostel} · Room {selectedRecord.room}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Attendance Details</h4>
                <div className="mt-2 space-y-2 text-[13px] text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2"><Calendar size={14} className="text-slate-400" /> Date: {selectedRecord.date}</div>
                  <div className="flex items-center gap-2"><Clock size={14} className="text-emerald-500" /> Check In: {selectedRecord.checkIn || "—"}</div>
                  <div className="flex items-center gap-2"><Clock size={14} className="text-rose-500" /> Check Out: {selectedRecord.checkOut || "—"}</div>
                  <div className="flex items-center gap-2"><MapPin size={14} className="text-slate-400" /> Location: {selectedRecord.location}</div>
                  <div className="flex items-center gap-2"><Smartphone size={14} className="text-slate-400" /> Device: {selectedRecord.device}</div>
                  <div className="flex items-center gap-2"><Fingerprint size={14} className="text-slate-400" /> Method: {selectedRecord.method}</div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}