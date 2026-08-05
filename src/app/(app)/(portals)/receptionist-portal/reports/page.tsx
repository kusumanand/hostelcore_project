"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Download } from "lucide-react";
import { CHECKIN_TREND } from "@/lib/data/receptionist-data";

export default function ReceptionReportsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Reports & Analytics" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="flex justify-end">
            <button className="text-[12px] font-medium px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1.5">
              <Download size={14} /> Export Report (PDF/Excel)
            </button>
          </div>
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Weekly Check-in Trend</h3>
            <div className="min-h-[240px]">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={CHECKIN_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Bar dataKey="checkins" fill="#0D9488" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Available Reports</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px] text-slate-600 dark:text-slate-300 list-disc list-inside">
              <li>Admissions Reports</li><li>Check-In / Check-Out Reports</li><li>Visitor Reports</li><li>Inquiry Reports</li>
              <li>Document Reports</li><li>Complaint Reports</li><li>Room Occupancy Reports</li><li>Front Desk Activity Reports</li>
            </ul>
          </div>
        </>
      )}
    </main>
  );
}
