"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, XCircle, Clock, MapPin, Camera, QrCode, Smartphone } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const EMPLOYEE = {
  id: "STF-2001",
  name: "Vikram Sharma",
  role: "Warden",
  department: "Administration",
};

const ATTENDANCE_RECORDS = [
  { date: "22 Jul 2026", checkIn: "08:15 AM", checkOut: "05:30 PM", status: "Present", hours: "9h 15m", late: false, early: false },
  { date: "21 Jul 2026", checkIn: "08:30 AM", checkOut: "05:15 PM", status: "Present", hours: "8h 45m", late: false, early: false },
  { date: "20 Jul 2026", checkIn: "09:10 AM", checkOut: "05:00 PM", status: "Late", hours: "7h 50m", late: true, early: false },
  { date: "19 Jul 2026", checkIn: "08:00 AM", checkOut: "04:30 PM", status: "Present", hours: "8h 30m", late: false, early: true },
  { date: "18 Jul 2026", checkIn: "08:20 AM", checkOut: "05:45 PM", status: "Present", hours: "9h 25m", late: false, early: false },
  { date: "17 Jul 2026", checkIn: "08:00 AM", checkOut: "05:00 PM", status: "Present", hours: "9h 00m", late: false, early: false },
  { date: "16 Jul 2026", checkIn: "—", checkOut: "—", status: "Absent", hours: "—", late: false, early: false },
  { date: "15 Jul 2026", checkIn: "08:35 AM", checkOut: "05:20 PM", status: "Present", hours: "8h 45m", late: false, early: false },
  { date: "14 Jul 2026", checkIn: "09:15 AM", checkOut: "05:10 PM", status: "Late", hours: "7h 55m", late: true, early: false },
  { date: "13 Jul 2026", checkIn: "08:10 AM", checkOut: "05:30 PM", status: "Present", hours: "9h 20m", late: false, early: false },
];

const statusColors: Record<string, string> = {
  Present: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Late: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Absent: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Holiday: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

const statusIcons: Record<string, React.ReactNode> = {
  Present: <CheckCircle2 size={14} />,
  Late: <Clock size={14} />,
  Absent: <XCircle size={14} />,
};

export default function EmployeeSelfAttendancePage() {
  const [currentTab, setCurrentTab] = useState<"history" | "qr">("history");
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState("08:15 AM");

  const presentDays = ATTENDANCE_RECORDS.filter((r) => r.status === "Present").length;
  const lateDays = ATTENDANCE_RECORDS.filter((r) => r.status === "Late").length;
  const absentDays = ATTENDANCE_RECORDS.filter((r) => r.status === "Absent").length;

  const handleCheckIn = () => {
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setCheckInTime(time);
    setIsCheckedIn(true);
  };

  const handleCheckOut = () => {
    setIsCheckedIn(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="Employee Self Service · Self Attendance" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Present" value={String(presentDays)} delta="Last 10 days" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Late" value={String(lateDays)} delta="Marked late" deltaTone="neutral" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Absent" value={String(absentDays)} delta="Unmarked" deltaTone="down" />
        <StatCard icon={<Clock size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Today's Hours" value="9h 15m" delta="On time" deltaTone="up" />
      </div>

      {/* Check In / Out Card */}
      <section className="card p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Today's Attendance</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
              {isCheckedIn ? `Checked in at ${checkInTime}` : "Not checked in yet"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isCheckedIn ? (
              <button onClick={handleCheckOut} className="flex items-center gap-2 bg-rose-600 text-white text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:bg-rose-700 transition">
                <Camera size={16} />
                Check Out
              </button>
            ) : (
              <button onClick={handleCheckIn} className="flex items-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">
                <Camera size={16} />
                Check In
              </button>
            )}
            <div className="flex items-center gap-1.5 text-[12px] text-slate-500 dark:text-slate-400">
              <MapPin size={14} />
              <span>Hostel Campus</span>
            </div>
          </div>
        </div>

        {/* QR / Manual Tabs */}
        <div className="mt-4 flex items-center gap-1 border-b border-slate-100 dark:border-navy-700/60">
          <button
            onClick={() => setCurrentTab("history")}
            className={`px-3 py-2 text-[12px] font-medium transition border-b-2 ${currentTab === "history" ? "border-gold text-navy-900 dark:text-white" : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700"}`}
          >
            <Smartphone size={14} className="inline mr-1.5" />
            Manual
          </button>
          <button
            onClick={() => setCurrentTab("qr")}
            className={`px-3 py-2 text-[12px] font-medium transition border-b-2 ${currentTab === "qr" ? "border-gold text-navy-900 dark:text-white" : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700"}`}
          >
            <QrCode size={14} className="inline mr-1.5" />
            QR Scan
          </button>
        </div>

        {currentTab === "qr" && (
          <div className="mt-4 flex flex-col items-center justify-center py-8">
            <div className="w-48 h-48 bg-slate-100 dark:bg-navy-800 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-navy-600">
              <QrCode size={80} className="text-slate-400 dark:text-slate-600" />
            </div>
            <p className="mt-3 text-[12px] text-slate-500 dark:text-slate-400">Scan the QR code at the entrance to mark attendance</p>
          </div>
        )}
      </section>

      {/* Attendance History */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Attendance History (Last 10 Days)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Check In</th>
                <th className="px-4 py-3 font-semibold">Check Out</th>
                <th className="px-4 py-3 font-semibold">Hours</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {ATTENDANCE_RECORDS.map((record) => (
                <tr key={record.date} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{record.date}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{record.checkIn}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{record.checkOut}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{record.hours}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[record.status]}`}>
                      {record.status !== "Holiday" && statusIcons[record.status]}
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}