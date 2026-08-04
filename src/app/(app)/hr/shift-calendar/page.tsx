"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sun,
  Moon,
  Cloud,
  Clock,
  User,
  Search,
  Filter,
  Plus,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type ShiftType = "Morning" | "Evening" | "Night" | "General" | "Off";

interface CalendarDay {
  date: number;
  dayName: string;
  isToday: boolean;
  isCurrentMonth: boolean;
}

interface ShiftCalendarEntry {
  staffId: string;
  staffName: string;
  date: string;
  shiftType: ShiftType;
}

const SHIFT_ICONS: Record<string, React.ElementType> = {
  Morning: Sun,
  Evening: Cloud,
  Night: Moon,
  General: Clock,
  Off: Clock,
};

const SHIFT_COLORS: Record<ShiftType, string> = {
  Morning: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-700/30",
  Evening: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-700/30",
  Night: "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-700/30",
  General: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-700/30",
  Off: "bg-slate-100 text-slate-400 border-slate-200 dark:bg-navy-800 dark:text-slate-500 dark:border-navy-700/60",
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function generateCalendarData(month: number, year: number, customEntries?: ShiftCalendarEntry[]): ShiftCalendarEntry[] {
  if (customEntries && customEntries.length > 0) {
    return customEntries;
  }
  const entries: ShiftCalendarEntry[] = [];
  const daysInMonth = new Date(year, month, 0).getDate();
  const shiftTypes: ShiftType[] = ["Morning", "Evening", "Night", "General"];

  STAFF.forEach((staff) => {
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${String(day).padStart(2, "0")} ${MONTHS[month - 1].slice(0, 3)} ${year}`;
      const dayOfWeek = new Date(year, month - 1, day).getDay();
      if (dayOfWeek === 0) {
        entries.push({ staffId: staff.id, staffName: staff.name, date: dateStr, shiftType: "Off" });
      } else {
        const shiftIndex = (STAFF.indexOf(staff) + day) % 4;
        entries.push({ staffId: staff.id, staffName: staff.name, date: dateStr, shiftType: shiftTypes[shiftIndex] });
      }
    }
  });

  return entries;
}

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

function getFirstDayOfMonth(month: number, year: number) {
  return new Date(year, month - 1, 1).getDay();
}

export default function ShiftCalendarPage() {
  const now = new Date();
  const [viewMode, setViewMode] = useState<"monthly" | "staff">("monthly");
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [selectedStaff, setSelectedStaff] = useState<string>("all");
  const [customEntries, setCustomEntries] = useState<ShiftCalendarEntry[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newEntry, setNewEntry] = useState({
    staffId: STAFF[0]?.id || "",
    shiftType: "Morning" as ShiftType,
    startDate: "",
    endDate: "",
  });

  const calendarData = useMemo(() => generateCalendarData(selectedMonth, selectedYear, customEntries), [selectedMonth, selectedYear, customEntries]);

  const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
  const firstDay = getFirstDayOfMonth(selectedMonth, selectedYear);

  const calendarDays: CalendarDay[] = useMemo(() => {
    const days: CalendarDay[] = [];
    const today = new Date();

    for (let i = 0; i < firstDay; i++) {
      days.push({ date: 0, dayName: "", isToday: false, isCurrentMonth: false });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dayOfWeek = new Date(selectedYear, selectedMonth - 1, d).getDay();
      days.push({
        date: d,
        dayName: DAYS_OF_WEEK[dayOfWeek],
        isToday: d === today.getDate() && selectedMonth === today.getMonth() + 1 && selectedYear === today.getFullYear(),
        isCurrentMonth: true,
      });
    }

    return days;
  }, [daysInMonth, firstDay, selectedMonth, selectedYear]);

  const filteredStaff = selectedStaff === "all" ? STAFF : STAFF.filter((s) => s.id === selectedStaff);

  const navigateMonth = (delta: number) => {
    let newMonth = selectedMonth + delta;
    let newYear = selectedYear;
    if (newMonth < 1) { newMonth = 12; newYear -= 1; }
    if (newMonth > 12) { newMonth = 1; newYear += 1; }
    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
  };

  const getShiftForDate = (staffId: string, day: number): ShiftCalendarEntry | undefined => {
    const dateStr = `${String(day).padStart(2, "0")} ${MONTHS[selectedMonth - 1].slice(0, 3)} ${selectedYear}`;
    return calendarData.find((e) => e.staffId === staffId && e.date === dateStr);
  };

  const summaryCounts = useMemo(() => {
    const today = new Date();
    const todayStr = `${String(today.getDate()).padStart(2, "0")} ${MONTHS[today.getMonth()].slice(0, 3)} ${today.getFullYear()}`;
    const todayEntries = calendarData.filter((e) => e.date === todayStr);
    return {
      morning: todayEntries.filter((e) => e.shiftType === "Morning").length,
      evening: todayEntries.filter((e) => e.shiftType === "Evening").length,
      night: todayEntries.filter((e) => e.shiftType === "Night").length,
      general: todayEntries.filter((e) => e.shiftType === "General").length,
      off: todayEntries.filter((e) => e.shiftType === "Off").length,
    };
  }, [calendarData]);

  const handleCreateCalendar = () => {
    if (!newEntry.staffId || !newEntry.startDate || !newEntry.endDate) return;
    const startParts = newEntry.startDate.split("-");
    const endParts = newEntry.endDate.split("-");
    const start = new Date(parseInt(startParts[0]), parseInt(startParts[1]) - 1, parseInt(startParts[2]));
    const end = new Date(parseInt(endParts[0]), parseInt(endParts[1]) - 1, parseInt(endParts[2]));
    const staff = STAFF.find(s => s.id === newEntry.staffId);
    if (!staff) return;

    const newEntries: ShiftCalendarEntry[] = [];
    const current = new Date(start);
    while (current <= end) {
      const dateStr = `${String(current.getDate()).padStart(2, "0")} ${MONTHS[current.getMonth()].slice(0, 3)} ${current.getFullYear()}`;
      const dayOfWeek = current.getDay();
      newEntries.push({
        staffId: staff.id,
        staffName: staff.name,
        date: dateStr,
        shiftType: dayOfWeek === 0 ? "Off" : newEntry.shiftType,
      });
      current.setDate(current.getDate() + 1);
    }

    setCustomEntries(prev => {
      const filtered = prev.filter(e => e.staffId !== staff.id);
      return [...filtered, ...newEntries];
    });
    setShowCreateModal(false);
    setNewEntry({ staffId: STAFF[0]?.id || "", shiftType: "Morning", startDate: "", endDate: "" });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR · Shift Calendar" />

      {/* Today's Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <StatCard icon={<Sun size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Morning" value={String(summaryCounts.morning)} delta="Today" deltaTone="neutral" />
        <StatCard icon={<Cloud size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Evening" value={String(summaryCounts.evening)} delta="Today" deltaTone="neutral" />
        <StatCard icon={<Moon size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Night" value={String(summaryCounts.night)} delta="Today" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="General" value={String(summaryCounts.general)} delta="Today" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#64748B" iconBg="#F1F5F9" label="Off Duty" value={String(summaryCounts.off)} delta="Today" deltaTone="neutral" />
      </div>

      {/* Controls */}
      <section className="card p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => setViewMode("monthly")} className={`px-3 py-1.5 text-[12px] font-medium rounded-lg transition-colors ${viewMode === "monthly" ? "gold-gradient text-navy-950" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-400 dark:hover:bg-navy-700"}`}>
              Monthly View
            </button>
            <button onClick={() => setViewMode("staff")} className={`px-3 py-1.5 text-[12px] font-medium rounded-lg transition-colors ${viewMode === "staff" ? "gold-gradient text-navy-950" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-400 dark:hover:bg-navy-700"}`}>
              Staff View
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
            >
              <Plus size={16} />
              Create Calendar
            </button>

            <div className="flex items-center gap-2">
              <button onClick={() => navigateMonth(-1)} className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <ChevronLeft size={16} className="text-slate-600 dark:text-slate-300" />
              </button>
              <div className="flex items-center gap-1">
                <select value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  {MONTHS.map((name, idx) => (
                    <option key={idx + 1} value={idx + 1}>{name}</option>
                  ))}
                </select>
                <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  {Array.from({ length: 5 }, (_, i) => {
                    const y = now.getFullYear() - 2 + i;
                    return <option key={y} value={y}>{y}</option>;
                  })}
                </select>
              </div>
              <button onClick={() => navigateMonth(1)} className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <ChevronRight size={16} className="text-slate-600 dark:text-slate-300" />
              </button>
            </div>

            <select value={selectedStaff} onChange={(e) => setSelectedStaff(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="all">All Staff</option>
              {STAFF.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Create Calendar Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Shift Calendar</h3>
              <button onClick={() => setShowCreateModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Employee</label>
                <select value={newEntry.staffId} onChange={e => setNewEntry({...newEntry, staffId: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  {STAFF.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.role})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Shift Type</label>
                <select value={newEntry.shiftType} onChange={e => setNewEntry({...newEntry, shiftType: e.target.value as ShiftType})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Morning">Morning (06:00 - 14:00)</option>
                  <option value="Evening">Evening (14:00 - 22:00)</option>
                  <option value="Night">Night (22:00 - 06:00)</option>
                  <option value="General">General (08:00 - 17:00)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Start Date</label>
                  <input type="date" value={newEntry.startDate} onChange={e => setNewEntry({...newEntry, startDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">End Date</label>
                  <input type="date" value={newEntry.endDate} onChange={e => setNewEntry({...newEntry, endDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreateCalendar} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Calendar size={16} className="inline mr-1" />
                  Create Calendar
                </button>
                <button onClick={() => setShowCreateModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {viewMode === "monthly" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex items-center gap-2">
            <Calendar size={16} className="text-gold" />
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">
              {MONTHS[selectedMonth - 1]} {selectedYear} · Shift Schedule
            </h2>
            <span className="ml-auto text-[11px] text-slate-400">
              {selectedStaff === "all" ? `All ${STAFF.length} staff` : STAFF.find(s => s.id === selectedStaff)?.name}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-3 py-2.5 font-semibold w-[140px]">Staff</th>
                  {calendarDays.filter(d => d.isCurrentMonth).map((day) => (
                    <th key={day.date} className={`px-1 py-2.5 text-center font-semibold w-[36px] ${day.isToday ? "text-gold-dark dark:text-gold" : ""}`}>
                      <div>{day.date}</div>
                      <div className="text-[9px]">{day.dayName}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filteredStaff.map((staff) => (
                  <tr key={staff.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-100 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full gold-gradient text-[8px] font-bold text-navy-950">
                          {staff.name.split(" ").map((p) => p[0]).join("")}
                        </span>
                        <span className="truncate max-w-[100px]">{staff.name}</span>
                      </div>
                    </td>
                    {calendarDays.filter(d => d.isCurrentMonth).map((day) => {
                      const entry = getShiftForDate(staff.id, day.date);
                      const shiftType = entry?.shiftType ?? "Off";
                      const colorClass = SHIFT_COLORS[shiftType];
                      const Icon = SHIFT_ICONS[shiftType];
                      return (
                        <td key={day.date} className="px-0 py-1 text-center">
                          {shiftType !== "Off" ? (
                            <div className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${colorClass} border`} title={shiftType}>
                              <Icon size={10} />
                            </div>
                          ) : (
                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full text-slate-300 dark:text-slate-600 text-[10px]">&mdash;</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 border-t border-slate-100 dark:border-navy-700/60 flex flex-wrap gap-3">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Legend:</span>
            {(Object.keys(SHIFT_COLORS) as ShiftType[]).filter(s => s !== "Off").map((type) => {
              const Icon = SHIFT_ICONS[type];
              return (
                <span key={type} className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${SHIFT_COLORS[type]} border`}>
                  <Icon size={10} />
                  {type}
                </span>
              );
            })}
          </div>
        </section>
      )}

      {viewMode === "staff" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStaff.map((staff) => {
            const staffEntries = calendarData.filter((e) => e.staffId === staff.id);
            const morningDays = staffEntries.filter((e) => e.shiftType === "Morning").length;
            const eveningDays = staffEntries.filter((e) => e.shiftType === "Evening").length;
            const nightDays = staffEntries.filter((e) => e.shiftType === "Night").length;
            const generalDays = staffEntries.filter((e) => e.shiftType === "General").length;
            const offDays = staffEntries.filter((e) => e.shiftType === "Off").length;

            return (
              <div key={staff.id} className="card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                    {staff.name.split(" ").map((p) => p[0]).join("")}
                  </span>
                  <div>
                    <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">{staff.name}</h3>
                    <p className="text-[11px] text-slate-400">{staff.role} &middot; {staff.department}</p>
                  </div>
                </div>

                <div className="flex gap-2 mb-3">
                  <div className="flex-1 text-center p-2 rounded-lg bg-amber-50 dark:bg-amber-500/10">
                    <p className="text-[10px] text-slate-500">Morning</p>
                    <p className="text-[14px] font-bold text-amber-600 dark:text-amber-400">{morningDays}</p>
                  </div>
                  <div className="flex-1 text-center p-2 rounded-lg bg-blue-50 dark:bg-blue-500/10">
                    <p className="text-[10px] text-slate-500">Evening</p>
                    <p className="text-[14px] font-bold text-blue-600 dark:text-blue-400">{eveningDays}</p>
                  </div>
                  <div className="flex-1 text-center p-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/10">
                    <p className="text-[10px] text-slate-500">Night</p>
                    <p className="text-[14px] font-bold text-indigo-600 dark:text-indigo-400">{nightDays}</p>
                  </div>
                  <div className="flex-1 text-center p-2 rounded-lg bg-slate-50 dark:bg-navy-800">
                    <p className="text-[10px] text-slate-500">Off</p>
                    <p className="text-[14px] font-bold text-slate-600 dark:text-slate-400">{offDays}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-navy-700/60 pt-2">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">This Week</p>
                  <div className="flex gap-1">
                    {DAYS_OF_WEEK.map((day, idx) => {
                      const today = new Date();
                      const currentDay = today.getDate() - today.getDay() + idx;
                      const dateStr = `${String(currentDay).padStart(2, "0")} ${MONTHS[selectedMonth - 1].slice(0, 3)} ${selectedYear}`;
                      const entry = calendarData.find((e) => e.staffId === staff.id && e.date === dateStr);
                      const shiftType = entry?.shiftType ?? "Off";
                      const Icon = SHIFT_ICONS[shiftType];
                      return (
                        <div key={day} className="flex-1 text-center">
                          <p className="text-[9px] text-slate-400 mb-1">{day[0]}</p>
                          <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${shiftType !== "Off" ? SHIFT_COLORS[shiftType] : "text-slate-300 dark:text-slate-600"}`}>
                            {shiftType !== "Off" ? <Icon size={10} /> : <>&mdash;</>}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}