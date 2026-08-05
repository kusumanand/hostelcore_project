"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { AlertTriangle, Boxes, Wrench } from "lucide-react";
import { LOW_STOCK_ITEMS, ASSET_SUMMARY } from "@/lib/data/admin-portal-data";

export default function AdminInventoryPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Inventory & Asset Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<Boxes size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Assets" value={String(ASSET_SUMMARY.totalAssets)} deltaTone="neutral" delta="Hostel-wide" />
            <StatCard icon={<Wrench size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Under Maintenance" value={String(ASSET_SUMMARY.underMaintenance)} deltaTone="neutral" delta="Assets" />
            <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Low Stock Items" value={String(LOW_STOCK_ITEMS.length)} deltaTone="down" delta="Needs reorder" />
          </div>
          <section className="card divide-y divide-slate-100 dark:divide-navy-700">
            {LOW_STOCK_ITEMS.map((i, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between">
                <p className="text-[13px] text-slate-700 dark:text-slate-100">{i.name}</p>
                <span className="text-[12px] text-rose-500">{i.stock} left</span>
              </div>
            ))}
          </section>
          <p className="text-[11px] text-slate-400">Detailed procurement, vendors, and warehouse operations are managed by the Store Manager.</p>
        </>
      )}
    </main>
  );
}
