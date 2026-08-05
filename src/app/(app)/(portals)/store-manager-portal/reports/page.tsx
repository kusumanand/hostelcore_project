"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { Download } from "lucide-react";
import { STOCK_MOVEMENT_TREND, COST_BY_CATEGORY } from "@/lib/data/store-manager-data";

export default function StoreReportsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Reports & Analytics" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="flex justify-end">
            <button className="text-[12px] font-medium px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1.5">
              <Download size={14} /> Export Report (PDF/Excel)
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card p-4">
              <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Stock Movement (In vs Out)</h3>
              <div className="min-h-[240px]">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={STOCK_MOVEMENT_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="in" fill="#0D9488" radius={[6, 6, 0, 0]} name="Stock In" />
                    <Bar dataKey="out" fill="#B6852A" radius={[6, 6, 0, 0]} name="Stock Out" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card p-4">
              <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Cost Analysis by Category</h3>
              <div className="min-h-[240px]">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={COST_BY_CATEGORY} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="category" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                    <Bar dataKey="cost" fill="#4338CA" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card p-4 lg:col-span-2">
              <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Available Reports</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px] text-slate-600 dark:text-slate-300 list-disc list-inside">
                <li>Inventory Reports</li><li>Purchase Reports</li><li>Vendor Reports</li><li>Warehouse Reports</li>
                <li>Asset Reports</li><li>Issue & Return Reports</li><li>Expiry Reports</li><li>Monthly Consumption</li>
                <li>Budget Utilization</li>
              </ul>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
