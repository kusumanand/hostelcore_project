"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  Wallet, Boxes, AlertTriangle, XCircle, CalendarClock, ArrowDownToLine, ArrowUpFromLine,
  ClipboardList, PlusCircle, ShoppingCart, PackageCheck, UserPlus, TrendingUp, FileBarChart, Warehouse, ArrowRight,
} from "lucide-react";
import { STORE_OVERVIEW, STOCK_MOVEMENTS, STORE_NOTIFICATIONS } from "@/lib/data/store-manager-data";

const QUICK_ACTIONS = [
  { label: "Add Product", href: "/store-manager-portal/inventory", icon: <PlusCircle size={16} /> },
  { label: "Purchase Request", href: "/store-manager-portal/procurement", icon: <ShoppingCart size={16} /> },
  { label: "Receive Stock", href: "/store-manager-portal/procurement", icon: <PackageCheck size={16} /> },
  { label: "Issue Inventory", href: "/store-manager-portal/issue-return", icon: <ArrowUpFromLine size={16} /> },
  { label: "Approve Supply Request", href: "/store-manager-portal/supply-requests", icon: <ClipboardList size={16} /> },
  { label: "Add Vendor", href: "/store-manager-portal/vendors", icon: <UserPlus size={16} /> },
  { label: "Warehouse Audit", href: "/store-manager-portal/warehouse", icon: <Warehouse size={16} /> },
  { label: "Generate Reports", href: "/store-manager-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function StoreManagerPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Operational Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<Wallet size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Inventory Value" value={`₹${STORE_OVERVIEW.totalInventoryValue.toLocaleString("en-IN")}`} deltaTone="neutral" delta="Total" />
            <StatCard icon={<Boxes size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Available Stock" value={String(STORE_OVERVIEW.availableStock)} deltaTone="neutral" delta="Units" />
            <StatCard icon={<AlertTriangle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Low Stock Items" value={String(STORE_OVERVIEW.lowStockItems)} deltaTone="down" delta="Needs reorder" />
            <StatCard icon={<XCircle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Out of Stock" value={String(STORE_OVERVIEW.outOfStockItems)} deltaTone="down" delta="Items" />
            <StatCard icon={<CalendarClock size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Expiring Products" value={String(STORE_OVERVIEW.expiringProducts)} deltaTone="down" delta="Within 60 days" />
            <StatCard icon={<ArrowDownToLine size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Stock In Today" value={String(STORE_OVERVIEW.stockInToday)} deltaTone="up" delta="Units" />
            <StatCard icon={<ArrowUpFromLine size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Stock Out Today" value={String(STORE_OVERVIEW.stockOutToday)} deltaTone="neutral" delta="Units" />
            <StatCard icon={<TrendingUp size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Pending Purchase Orders" value={String(STORE_OVERVIEW.pendingPurchaseOrders)} deltaTone="neutral" delta="Awaiting delivery" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Recent Transactions</h3>
                <Link href="/store-manager-portal/inventory" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {STOCK_MOVEMENTS.map((m) => (
                  <div key={m.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{m.product}</p>
                      <p className="text-[11px] text-slate-400">{m.date}</p>
                    </div>
                    <span className={`text-[10.5px] font-semibold px-2 py-1 rounded-full shrink-0 ${m.type === "Stock In" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{m.type} · {m.qty}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Recent Notifications</h3>
                <Link href="/store-manager-portal/notifications" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline">View all</Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {STORE_NOTIFICATIONS.slice(0, 4).map((n) => (
                  <div key={n.id} className="p-3.5 flex items-start gap-2.5">
                    {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />}
                    <div className={n.read ? "pl-3.5" : ""}>
                      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{n.title}</p>
                      <p className="text-[11px] text-slate-400">{n.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {QUICK_ACTIONS.map((a) => (
                <Link key={a.label} href={a.href} className="card flex flex-col items-center justify-center gap-1.5 p-3 text-center hover:border-gold/50 hover:shadow-sm transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center">{a.icon}</div>
                  <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300 leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
