"use client";
import { Camera, Users, CheckCircle2, AlertTriangle, ScanFace } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { SEC_RESIDENTS, initials, initialsColor } from "@/lib/data/security-attendance-data";

export default function FaceCapturePage() {
  const enrolled = SEC_RESIDENTS.filter((r) => r.faceEnrolled);
  const notEnrolled = SEC_RESIDENTS.filter((r) => !r.faceEnrolled);
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Face Capture" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Residents" value={String(SEC_RESIDENTS.length)} delta="Total" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Face Enrolled" value={String(enrolled.length)} delta="Complete" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Not Enrolled" value={String(notEnrolled.length)} delta="Needs capture" deltaTone="down" />
        <StatCard icon={<ScanFace size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Avg Confidence" value="94%" delta="Recognition" deltaTone="up" />
      </div>
      <div className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Face Enrollment Status</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {SEC_RESIDENTS.map((r) => (
            <div key={r.id} className={`rounded-xl border p-3 flex flex-col items-center text-center gap-2 ${r.faceEnrolled ? "border-emerald-200 dark:border-emerald-500/30" : "border-dashed border-slate-200 dark:border-navy-700/60 opacity-60"}`}>
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${r.faceEnrolled ? initialsColor(r.name) : "bg-slate-100 dark:bg-navy-700"} flex items-center justify-center text-white font-bold text-sm`}>
                {r.faceEnrolled ? r.name.split(" ").map(n => n[0]).slice(0,2).join("").toUpperCase() : "?"}
              </div>
              <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200 truncate">{r.name}</p>
              <p className="text-[10px] text-slate-400">{r.room}</p>
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.faceEnrolled ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400"}`}>
                {r.faceEnrolled ? <CheckCircle2 size={10} /> : <Camera size={10} />}
                {r.faceEnrolled ? `${r.faceConfidence}%` : "Not Enrolled"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}