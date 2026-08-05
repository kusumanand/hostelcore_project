"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  Edit3,
  Filter,
  Sun,
  Moon,
  Sunrise,
  Users,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type ShiftType = "Morning" | "Evening" | "Night" | "General";
type ShiftStatus = "Active" | "Completed" | "Upcoming" | "Swap Requested";

interface ShiftAllocation {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  department: string;
  shiftType: ShiftType;
  startTime: string;
  endTime: string;
  startDate: string;
  endDate: string;
  status: ShiftStatus;
  assignedBy: string;
  notes?: string;
}

const SHIFTS: ShiftAllocation[] = [
  { id: "SFT-001", staffId: "STF-2001", staffName: "Vikram Sharma", role: "Warden", department: "Administration", shiftType: "General", startTime: "08:00 AM", endTime: "05:00 PM", startDate: "24 Jul 2026", endDate: "24 Jul 2026", status: "Active", assignedBy: "System" },
  { id: "SFT-002", staffId: "STF-2002", staffName: "Rajesh Kumar", role: "Security Guard", department: "Security", shiftType: "Night", startTime: "06:00 PM", endTime: "06:00 AM", startDate: "24 Jul 2026", endDate: "24 Jul 2026", status: "Active", assignedBy: "Vikram Sharma" },
  { id: "SFT-003", staffId: "STF-2003", staffName: "Anjali Singh", role: "Housekeeping", department: "Operations", shiftType: "Morning", startTime: "07:00 AM", endTime: "03:00 PM", startDate: "24 Jul 2026", endDate: "24 Jul 2026", status: "Active", assignedBy: "Vikram Sharma" },
  { id: "SFT-004", staffId: "STF-2004", staffName: "Mohit Patel", role: "Maintenance", department: "Maintenance", shiftType: "General", startTime: "08:00 AM", endTime: "04:00 PM", startDate: "24 Jul 2026", endDate: "24 Jul 2026", status: "Active", assignedBy: "Vikram Sharma" },
  { id: "SFT-005", staffId: "STF-2005", staffName: "Priya Verma", role: "Support Staff", department: "Administration", shiftType: "General", startTime: "09:00 AM", endTime: "05:30 PM", startDate: "24 Jul 2026", endDate: "24 Jul 2026", status: "Active", assignedBy: "Vikram Sharma" },
  { id: "SFT-006", staffId: "STF-2006", staffName: "Deepak Singh", role: "Cook", department: "Mess Operations", shiftType: "Morning", startTime: "06:00 AM", endTime: "02:00 PM", startDate: "24 Jul 2026", endDate: "24 Jul 2026", status: "Active", assignedBy: "Vikram Sharma" },
  { id: "SFT-007", staffId: "STF-2002", staffName: "Rajesh Kumar", role: "Security Guard", department: "Security", shiftType: "Evening", startTime: "06:00 AM", endTime: "06:00 PM", startDate: "25 Jul 2026", endDate: "25 Jul 2026", status: "Upcoming", assignedBy: "Vikram Sharma", notes: "Rotating shift" },
  { id: "SFT-008", staffId: "STF-2003", staffName: "Anjali Singh", role: "Housekeeping", department: "Operations", shiftType: "Evening", startTime: "03:00 PM", endTime: "11:00 PM", startDate: "25 Jul 2026", endDate: "25 Jul 2026", status: "Upcoming", assignedBy: "Vikram Sharma", notes: "Evening cleaning shift" },
  { id: "SFT-009", staffId: "STF-2006", staffName: "Deepak Singh", role: "Cook", department: "Mess Operations", shiftType: "Evening", startTime: "02:00 PM", endTime: "10:00 PM", startDate: "25 Jul 2026", endDate: "25 Jul 2026", status: "Swap Requested", assignedBy: "Vikram Sharma", notes: "Requested swap with morning shift" },
  { id: "SFT-010", staffId: "STF-2001", staffName: "Vikram Sharma", role: "Warden", department: "Administration", shiftType: "General", startTime: "08:00 AM", endTime: "05:00 PM", startDate: "23 Jul 2026", endDate: "23 Jul 2026", status: "Completed", assignedBy: "System" },
  { id: "SFT-011", staffId: "STF-2004", staffName: "Mohit Patel", role: "Maintenance", department: "Maintenance", shiftType: "General", startTime: "08:00 AM", endTime: "04:00 PM", startDate: "23 Jul 2026", endDate: "23 Jul 2026", status: "Completed", assignedBy: "Vikram Sharma" },
  { id: "SFT-012", staffId: "STF-2005", staffName: "Priya Verma", role: "Support Staff", department: "Administration", shiftType: "General", startTime: "09:00 AM", endTime: "05:30 PM", startDate: "23 Jul 2026", endDate: "23 Jul 2026", status: "Completed", assignedBy: "Vikram Sharma" },
];

const shiftIcons: Record<ShiftType, React.ReactNode> = {
  Morning: <Sunrise size={14} />,
  Evening: <Sun size={14} />,
  Night: <Moon size={14} />,
  General: <Clock size={14} />,
};

const shiftColors: Record<ShiftType, string> = {
  Morning: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Evening: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
  Night: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  General: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const statusColors: Record<ShiftStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Completed: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Upcoming: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Swap Requested": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

export default function ShiftAllocationPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShiftStatus | "All">("All");
  const [shiftFilter, setShiftFilter] = useState<ShiftType | "All">("All");
  const [selectedShift, setSelectedShift] = useState<ShiftAllocation | null>(null);
  const [showModal, setShowModal] = useState(false);

  const activeCount = SHIFTS.filter((s) => s.status === "Active").length;
  const upcomingCount = SHIFTS.filter((s) => s.status === "Upcoming").length;
  const swapCount = SHIFTS.filter((s) => s.status === "Swap Requested").length;
  const completedCount = SHIFTS.filter((s) => s.status === "Completed").length;

  const filteredShifts = useMemo(() => {
    return SHIFTS.filter((s) => {
      const matchesQuery = `${s.staffName} ${s.role} ${s.department} ${s.id} ${s.shiftType}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || s.status === statusFilter;
      const matchesShift = shiftFilter === "All" || s.shiftType === shiftFilter;
      return matchesQuery && matchesStatus && matchesShift;
    });
  }, [query, statusFilter, shiftFilter]);

  const openDetail = (shift: ShiftAllocation) => {
    setSelectedShift(shift);
    setShowModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Operations · Shift Allocation" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Clock size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Shifts" value={String(activeCount)} delta="Currently on duty" deltaTone="up" />
        <StatCard icon={<Calendar size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Upcoming" value={String(upcomingCount)} delta="Scheduled shifts" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Swap Requests" value={String(swapCount)} delta="Pending approval" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Completed" value={String(completedCount)} delta="Finished shifts" deltaTone="up" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Shift Allocations</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredShifts.length} of {SHIFTS.length} shifts</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search staff or role..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as ShiftStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Swap Requested">Swap Requested</option>
            </select>
            <select value={shiftFilter} onChange={(e) => setShiftFilter(e.target.value as ShiftType | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Shifts</option>
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
              <option value="Night">Night</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Staff</th>
                <th className="px-4 py-3 font-semibold">Shift</th>
                <th className="px-4 py-3 font-semibold">Timing</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredShifts.map((shift) => (
                <tr key={shift.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                        {shift.staffName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-200">{shift.staffName}</p>
                        <p className="text-[10px] text-slate-400">{shift.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${shiftColors[shift.shiftType]}`}>
                      {shiftIcons[shift.shiftType]} {shift.shiftType}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">
                    {shift.startTime} - {shift.endTime}
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    <p>{shift.startDate}</p>
                    {shift.startDate !== shift.endDate && <p className="text-[10px] text-slate-400">to {shift.endDate}</p>}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{shift.department}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[shift.status]}`}>
                      {shift.status === "Active" && <CheckCircle2 size={12} />}
                      {shift.status === "Upcoming" && <Calendar size={12} />}
                      {shift.status === "Completed" && <CheckCircle2 size={12} />}
                      {shift.status === "Swap Requested" && <AlertTriangle size={12} />}
                      {shift.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openDetail(shift)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details"><Eye size={14} className="text-slate-500" /></button>
                      <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
                      {shift.status === "Swap Requested" && (
                        <button className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition" title="Approve Swap"><CheckCircle2 size={14} className="text-emerald-600" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredShifts.length && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No shifts match the selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && selectedShift && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Shift Details</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{selectedShift.id}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedShift.status]}`}>{selectedShift.status}</span>
              </div>
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{selectedShift.staffName.split(" ").map((p) => p[0]).join("")}</span>
                <div><h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedShift.staffName}</h4><p className="text-[12px] text-slate-500">{selectedShift.role} · {selectedShift.department}</p></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Shift Type</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedShift.shiftType}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Timing</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedShift.startTime} - {selectedShift.endTime}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Start Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedShift.startDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">End Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedShift.endDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Assigned By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedShift.assignedBy}</p></div>
              </div>
              {selectedShift.notes && (
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Notes</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{selectedShift.notes}</p></div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}