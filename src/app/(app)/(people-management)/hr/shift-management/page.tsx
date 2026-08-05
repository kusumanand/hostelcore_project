"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Clock,
  Sun,
  Moon,
  Cloud,
  Calendar,
  User,
  CheckCircle2,
  XCircle,
  Edit3,
  Save,
  Plus,
  ArrowLeftRight,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type ShiftType = "Morning" | "Evening" | "Night" | "General";

interface Shift {
  id: string;
  type: ShiftType;
  startTime: string;
  endTime: string;
  description: string;
  color: string;
}

interface ShiftAssignment {
  id: string;
  staffId: string;
  staffName: string;
  shiftId: string;
  shiftType: ShiftType;
  startDate: string;
  endDate: string;
  daysOfWeek: string[];
  status: "Active" | "Inactive";
}

const SHIFTS: Shift[] = [
  { id: "SH-001", type: "Morning", startTime: "06:00", endTime: "14:00", description: "Early morning shift covering breakfast and cleaning", color: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-700/30" },
  { id: "SH-002", type: "Evening", startTime: "14:00", endTime: "22:00", description: "Afternoon to evening shift covering dinner and activities", color: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-700/30" },
  { id: "SH-003", type: "Night", startTime: "22:00", endTime: "06:00", description: "Overnight shift for security and emergencies", color: "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-700/30" },
  { id: "SH-004", type: "General", startTime: "08:00", endTime: "17:00", description: "Standard day shift for administrative staff", color: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-700/30" },
];

const SHIFT_ICONS: Record<ShiftType, LucideIcon> = {
  Morning: Sun,
  Evening: Cloud,
  Night: Moon,
  General: Clock,
};

const INITIAL_ASSIGNMENTS: ShiftAssignment[] = [
  { id: "SA-001", staffId: "STF-2001", staffName: "Vikram Sharma", shiftId: "SH-004", shiftType: "General", startDate: "01 Jan 2026", endDate: "31 Dec 2026", daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri"], status: "Active" },
  { id: "SA-002", staffId: "STF-2002", staffName: "Rajesh Kumar", shiftId: "SH-003", shiftType: "Night", startDate: "01 Jan 2026", endDate: "31 Dec 2026", daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], status: "Active" },
  { id: "SA-003", staffId: "STF-2003", staffName: "Anjali Singh", shiftId: "SH-001", shiftType: "Morning", startDate: "15 Jul 2026", endDate: "15 Aug 2026", daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], status: "Active" },
  { id: "SA-004", staffId: "STF-2004", staffName: "Mohit Patel", shiftId: "SH-004", shiftType: "General", startDate: "01 Jun 2026", endDate: "31 Dec 2026", daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri"], status: "Active" },
  { id: "SA-005", staffId: "STF-2005", staffName: "Priya Verma", shiftId: "SH-004", shiftType: "General", startDate: "18 Jun 2026", endDate: "31 Dec 2026", daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri"], status: "Active" },
  { id: "SA-006", staffId: "STF-2006", staffName: "Deepak Singh", shiftId: "SH-001", shiftType: "Morning", startDate: "01 Jul 2026", endDate: "31 Jul 2026", daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], status: "Active" },
];

const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function ShiftManagementPage() {
  const [activeTab, setActiveTab] = useState<"assignments" | "shifts">("assignments");
  const [query, setQuery] = useState("");
  const [shiftFilter, setShiftFilter] = useState<ShiftType | "All">("All");
  const [statusFilter, setStatusFilter] = useState<"Active" | "Inactive" | "All">("All");
  const [selectedId, setSelectedId] = useState(INITIAL_ASSIGNMENTS[0].id);
  const [assignments, setAssignments] = useState<ShiftAssignment[]>(INITIAL_ASSIGNMENTS);
  const [editingShiftId, setEditingShiftId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [showChangeShiftModal, setShowChangeShiftModal] = useState(false);
  const [changingAssignment, setChangingAssignment] = useState<ShiftAssignment | null>(null);
  const [newShiftType, setNewShiftType] = useState<ShiftType>("General");
  const [showNewAssignmentForm, setShowNewAssignmentForm] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    staffName: "",
    shiftType: "General" as ShiftType,
    startDate: "",
    endDate: "",
    daysOfWeek: [] as string[],
  });

  const activeAssignments = assignments.filter((a) => a.status === "Active").length;
  const morningCount = assignments.filter((a) => a.shiftType === "Morning" && a.status === "Active").length;
  const eveningCount = assignments.filter((a) => a.shiftType === "Evening" && a.status === "Active").length;
  const nightCount = assignments.filter((a) => a.shiftType === "Night" && a.status === "Active").length;

  const filteredAssignments = useMemo(() => {
    return assignments.filter((a) => {
      const matchesQuery = `${a.staffName} ${a.staffId} ${a.shiftType}`.toLowerCase().includes(query.toLowerCase());
      const matchesShift = shiftFilter === "All" || a.shiftType === shiftFilter;
      const matchesStatus = statusFilter === "All" || a.status === statusFilter;
      return matchesQuery && matchesShift && matchesStatus;
    });
  }, [query, shiftFilter, statusFilter, assignments]);

  const selectedAssignment = assignments.find((a) => a.id === selectedId) ?? assignments[0];

  const handleEditShift = (assignmentId: string, currentShiftType: string) => {
    setEditingShiftId(assignmentId);
    setEditValue(currentShiftType);
  };

  const handleSaveShift = () => {
    if (editingShiftId && editValue) {
      setAssignments(prev => prev.map(a => 
        a.id === editingShiftId ? { ...a, shiftType: editValue as ShiftType } : a
      ));
    }
    setEditingShiftId(null);
  };

  const handleDeleteAssignment = (id: string) => {
    if (confirm("Are you sure you want to delete this shift assignment?")) {
      setAssignments(prev => prev.filter(a => a.id !== id));
      if (selectedId === id) {
        setSelectedId(assignments[0].id);
      }
    }
  };

  const handleChangeShift = (assignment: ShiftAssignment) => {
    setChangingAssignment(assignment);
    setNewShiftType(assignment.shiftType);
    setShowChangeShiftModal(true);
  };

  const handleConfirmChangeShift = () => {
    if (!changingAssignment) return;
    setAssignments(prev => prev.map(a => 
      a.id === changingAssignment.id ? { ...a, shiftType: newShiftType } : a
    ));
    setShowChangeShiftModal(false);
    setChangingAssignment(null);
  };

  const handleCreateAssignment = () => {
    if (!newAssignment.staffName || !newAssignment.startDate) return;
    const newId = `SA-${String(assignments.length + 1).padStart(3, "0")}`;
    const created: ShiftAssignment = {
      id: newId,
      staffId: `STF-${2000 + assignments.length + 1}`,
      staffName: newAssignment.staffName,
      shiftId: SHIFTS.find(s => s.type === newAssignment.shiftType)?.id || "SH-004",
      shiftType: newAssignment.shiftType,
      startDate: newAssignment.startDate,
      endDate: newAssignment.endDate || "Ongoing",
      daysOfWeek: newAssignment.daysOfWeek.length > 0 ? newAssignment.daysOfWeek : ["Mon", "Tue", "Wed", "Thu", "Fri"],
      status: "Active",
    };
    setAssignments(prev => [...prev, created]);
    setShowNewAssignmentForm(false);
    setNewAssignment({ staffName: "", shiftType: "General", startDate: "", endDate: "", daysOfWeek: [] });
    setSelectedId(newId);
  };

  const toggleDay = (day: string) => {
    setNewAssignment(prev => ({
      ...prev,
      daysOfWeek: prev.daysOfWeek.includes(day)
        ? prev.daysOfWeek.filter(d => d !== day)
        : [...prev.daysOfWeek, day],
    }));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR · Shift Management" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Clock size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Assignments" value={String(assignments.length)} delta="All shifts" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Shifts" value={String(activeAssignments)} delta="Currently assigned" deltaTone="up" />
        <StatCard icon={<Sun size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Morning / Evening" value={`${morningCount} / ${eveningCount}`} delta="Day shifts" deltaTone="neutral" />
        <StatCard icon={<Moon size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Night / General" value={`${nightCount} / ${assignments.filter((a) => a.shiftType === "General" && a.status === "Active").length}`} delta="Special shifts" deltaTone="neutral" />
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-100 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button onClick={() => setActiveTab("assignments")} className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${activeTab === "assignments" ? "border-gold text-gold dark:text-gold" : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"}`}>
            Shift Assignments
          </button>
          <button onClick={() => setActiveTab("shifts")} className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${activeTab === "shifts" ? "border-gold text-gold dark:text-gold" : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"}`}>
            Shift Types
          </button>
        </div>
      </div>

      {activeTab === "assignments" && (
        <>
          {/* New Assignment Form */}
          {showNewAssignmentForm && (
            <section className="card p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
                <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">New Shift Assignment</h2>
                <button onClick={() => setShowNewAssignmentForm(false)} className="text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">✕</button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Staff Name</label>
                  <input value={newAssignment.staffName} onChange={e => setNewAssignment({...newAssignment, staffName: e.target.value})} placeholder="Enter staff name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Shift Type</label>
                  <select value={newAssignment.shiftType} onChange={e => setNewAssignment({...newAssignment, shiftType: e.target.value as ShiftType})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Morning">Morning</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Start Date</label>
                  <input type="date" value={newAssignment.startDate} onChange={e => setNewAssignment({...newAssignment, startDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">End Date</label>
                  <input type="date" value={newAssignment.endDate} onChange={e => setNewAssignment({...newAssignment, endDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Days of Week</label>
                  <div className="flex gap-2 mt-1">
                    {DAYS_OF_WEEK.map(day => (
                      <button key={day} onClick={() => toggleDay(day)} className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition ${newAssignment.daysOfWeek.includes(day) ? "bg-gold text-navy-950 border-gold" : "bg-slate-50 text-slate-600 border-slate-200 dark:bg-navy-800 dark:text-slate-400 dark:border-navy-600"}`}>
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={handleCreateAssignment} className="gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" />
                  Create Assignment
                </button>
                <button onClick={() => setShowNewAssignmentForm(false)} className="border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  Cancel
                </button>
              </div>
            </section>
          )}

          {/* Change Shift Modal */}
          {showChangeShiftModal && changingAssignment && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
              <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
                <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
                  <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Change Shift</h3>
                  <button onClick={() => setShowChangeShiftModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                    <XCircle size={16} className="text-slate-500" />
                  </button>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">
                      {changingAssignment.staffName.split(" ").map((p) => p[0]).join("")}
                    </span>
                    <div>
                      <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{changingAssignment.staffName}</h4>
                      <p className="text-[12px] text-slate-500">Current: {changingAssignment.shiftType}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">New Shift Type</label>
                    <select value={newShiftType} onChange={e => setNewShiftType(e.target.value as ShiftType)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                      <option value="Morning">Morning (06:00 - 14:00)</option>
                      <option value="Evening">Evening (14:00 - 22:00)</option>
                      <option value="Night">Night (22:00 - 06:00)</option>
                      <option value="General">General (08:00 - 17:00)</option>
                    </select>
                  </div>
                  <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                    <button onClick={handleConfirmChangeShift} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                      <ArrowLeftRight size={16} className="inline mr-1" />
                      Confirm Change
                    </button>
                    <button onClick={() => setShowChangeShiftModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Selected Assignment Detail */}
          <section className="card p-5">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-navy-700/60">
              <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">
                {selectedAssignment.staffName.split(" ").map((p) => p[0]).join("")}
              </span>
              <div>
                <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedAssignment.staffName}</h2>
                <p className="text-[12px] text-slate-500">{selectedAssignment.staffId}</p>
              </div>
              <span className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${selectedAssignment.status === "Active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300"}`}>
                {selectedAssignment.status === "Active" ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                {selectedAssignment.status}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <ProfileField label="Shift Type" value={selectedAssignment.shiftType} />
              <ProfileField label="Start Date" value={selectedAssignment.startDate} />
              <ProfileField label="End Date" value={selectedAssignment.endDate} />
              <ProfileField label="Days of Week" value={selectedAssignment.daysOfWeek.join(", ")} />
            </div>
            {(() => {
              const shift = SHIFTS.find((s) => s.type === selectedAssignment.shiftType);
              if (!shift) return null;
              const Icon = SHIFT_ICONS[shift.type];
              return (
                <div className="mt-4 flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <Icon size={20} className="text-gold" />
                  <div>
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{shift.type} Shift</p>
                    <p className="text-[12px] text-slate-500">{shift.startTime} - {shift.endTime} · {shift.description}</p>
                  </div>
                </div>
              );
            })()}
          </section>

          {/* All Assignments Table */}
          <section className="card overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Shift Assignments</h2>
                <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filteredAssignments.length} of {assignments.length} assignments</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <label className="relative">
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search employee..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </label>
                <select value={shiftFilter} onChange={(e) => setShiftFilter(e.target.value as ShiftType | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="All">All Shifts</option>
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Night">Night</option>
                  <option value="General">General</option>
                </select>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as "Active" | "Inactive" | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <button onClick={() => setShowNewAssignmentForm(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} />
                  New
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="px-4 py-3 font-semibold">Employee</th>
                    <th className="px-4 py-3 font-semibold">Shift Type</th>
                    <th className="px-4 py-3 font-semibold">Duration</th>
                    <th className="px-4 py-3 font-semibold">Days</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {filteredAssignments.map((a) => {
                    const Icon = SHIFT_ICONS[a.shiftType];
                    return (
                      <tr key={a.id} onClick={() => setSelectedId(a.id)} className={`cursor-pointer text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition ${selectedId === a.id ? "bg-gold/10" : ""}`}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                              {a.staffName.split(" ").map((p) => p[0]).join("")}
                            </span>
                            <div>
                              <p className="font-semibold text-slate-700 dark:text-slate-100">{a.staffName}</p>
                              <p className="text-[11px] text-slate-400">{a.staffId}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${SHIFTS.find(s => s.type === a.shiftType)?.color}`}>
                            <Icon size={12} />
                            {a.shiftType}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-slate-700 dark:text-slate-200">{a.startDate}</p>
                          <p className="text-[11px] text-slate-400">to {a.endDate}</p>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            {DAYS_OF_WEEK.map((day) => (
                              <span key={day} className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-semibold ${a.daysOfWeek.includes(day) ? "bg-gold/20 text-gold-dark dark:text-gold" : "bg-slate-100 text-slate-400 dark:bg-navy-800 dark:text-slate-500"}`}>
                                {day[0]}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${a.status === "Active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300"}`}>
                            {a.status === "Active" ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                            {a.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            {editingShiftId === a.id ? (
                              <button onClick={() => handleSaveShift()} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition" title="Save">
                                <Save size={14} className="text-emerald-600" />
                              </button>
                            ) : (
                              <button onClick={() => handleEditShift(a.id, a.shiftType)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit Shift">
                                <Edit3 size={14} className="text-slate-500" />
                              </button>
                            )}
                            <button onClick={() => handleChangeShift(a)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Change Shift">
                              <ArrowLeftRight size={14} className="text-slate-500" />
                            </button>
                            <button onClick={() => handleDeleteAssignment(a.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-700/30 dark:hover:bg-rose-900/20 transition" title="Delete">
                              <Trash2 size={14} className="text-rose-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {!filteredAssignments.length && (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-400">No shift assignments match the selected filters.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {activeTab === "shifts" && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SHIFTS.map((shift) => {
            const Icon = SHIFT_ICONS[shift.type];
            const assignedStaff = assignments.filter((a) => a.shiftId === shift.id && a.status === "Active");
            return (
              <div key={shift.id} className="card p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center text-navy-950">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{shift.type} Shift</h3>
                    <p className="text-[12px] text-slate-500">{shift.startTime} - {shift.endTime}</p>
                  </div>
                </div>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 mb-4">{shift.description}</p>
                <div className="border-t border-slate-100 dark:border-navy-700/60 pt-3">
                  <h4 className="text-[12px] font-semibold text-slate-500 uppercase tracking-wide mb-2">Assigned Staff ({assignedStaff.length})</h4>
                  <div className="space-y-2">
                    {assignedStaff.map((a) => (
                      <div key={a.id} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                          {a.staffName.split(" ").map((p) => p[0]).join("")}
                        </span>
                        <span className="text-[12px] font-medium text-slate-700 dark:text-slate-200">{a.staffName}</span>
                        <span className="ml-auto text-[11px] text-slate-400">{a.daysOfWeek.length} days/week</span>
                      </div>
                    ))}
                    {!assignedStaff.length && <p className="text-[12px] text-slate-400 italic">No staff currently assigned</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}