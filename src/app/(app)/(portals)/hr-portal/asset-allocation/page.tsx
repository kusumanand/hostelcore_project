"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { IdCard, PlusCircle } from "lucide-react";
import { EMPLOYEE_ASSETS } from "@/lib/data/hr-manager-data";

export default function AssetAllocationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Asset Allocation" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Laptops, ID Cards, Access Cards, Uniforms & Office Equipment</h3>
            <button className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
              <PlusCircle size={14} /> Allocate Asset
            </button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {EMPLOYEE_ASSETS.map((a, i) => (
              <div key={i} className="p-4 flex items-center gap-3">
                <IdCard size={16} className="text-slate-400" />
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{a.employee}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{a.asset} · Allocated {a.allocatedOn}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
