"use client";

import { useState, useMemo } from "react";
import {
  ShoppingCart,
  Search,
  RefreshCw,
  CheckCircle2,
  Clock,
  XCircle,
  Package,
  IndianRupee,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface PurchaseOrder {
  id: string;
  vendor: string;
  items: string;
  quantity: number;
  totalAmount: number;
  status: "pending" | "approved" | "delivered" | "cancelled";
  orderDate: string;
  expectedDelivery: string;
  approvedBy: string;
}

const ORDERS: PurchaseOrder[] = [
  { id: "PO-001", vendor: "Furniture World Ltd.", items: "Bed Frames (10), Mattresses (10)", quantity: 20, totalAmount: 115000, status: "delivered", orderDate: "2026-03-01", expectedDelivery: "2026-03-15", approvedBy: "Admin" },
  { id: "PO-002", vendor: "ElectroMart Supplies", items: "Ceiling Fans (15), LED Lights (30)", quantity: 45, totalAmount: 45000, status: "approved", orderDate: "2026-03-20", expectedDelivery: "2026-04-05", approvedBy: "Admin" },
  { id: "PO-003", vendor: "CleanTech Solutions", items: "Water Cooler (2), RO System (1)", quantity: 3, totalAmount: 42000, status: "pending", orderDate: "2026-04-01", expectedDelivery: "2026-04-20", approvedBy: "—" },
  { id: "PO-004", vendor: "SafeGuard Systems", items: "Fire Extinguishers (8)", quantity: 8, totalAmount: 20000, status: "delivered", orderDate: "2026-02-15", expectedDelivery: "2026-02-28", approvedBy: "Admin" },
  { id: "PO-005", vendor: "TechWorld Electronics", items: "LED TV (2), Projector (1)", quantity: 3, totalAmount: 62000, status: "approved", orderDate: "2026-03-25", expectedDelivery: "2026-04-10", approvedBy: "Admin" },
  { id: "PO-006", vendor: "Furniture World Ltd.", items: "Study Tables (20), Chairs (20)", quantity: 40, totalAmount: 108000, status: "pending", orderDate: "2026-04-02", expectedDelivery: "2026-04-25", approvedBy: "—" },
  { id: "PO-007", vendor: "LaundryPro Inc.", items: "Washing Machine (3)", quantity: 3, totalAmount: 36000, status: "cancelled", orderDate: "2026-03-10", expectedDelivery: "2026-03-30", approvedBy: "Admin" },
];

export default function PurchaseOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return ORDERS.filter((po) => {
      const matchesSearch = po.id.toLowerCase().includes(searchQuery.toLowerCase()) || po.vendor.toLowerCase().includes(searchQuery.toLowerCase()) || po.items.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || po.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const totalAmount = ORDERS.reduce((s, po) => s + po.totalAmount, 0);
  const pendingCount = ORDERS.filter((po) => po.status === "pending").length;
  const deliveredCount = ORDERS.filter((po) => po.status === "delivered").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      delivered: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      approved: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
      pending: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      cancelled: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.pending;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Inventory · Purchase Orders" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ShoppingCart size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Orders" value={String(ORDERS.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending" value={String(pendingCount)} delta="Awaiting approval" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Delivered" value={String(deliveredCount)} delta="Completed" deltaTone="up" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Value" value={`₹${(totalAmount / 1000).toFixed(1)}K`} delta="All orders" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search orders..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/inventory" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Back to Inventory
          </Link>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">PO ID</th>
                <th className="px-4 py-3 font-semibold">Vendor</th>
                <th className="px-4 py-3 font-semibold">Items</th>
                <th className="px-4 py-3 font-semibold">Qty</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Order Date</th>
                <th className="px-4 py-3 font-semibold">Expected Delivery</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((po) => (
                <tr key={po.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{po.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{po.vendor}</td>
                  <td className="px-4 py-3 text-slate-500 max-w-[200px] truncate">{po.items}</td>
                  <td className="px-4 py-3">{po.quantity}</td>
                  <td className="px-4 py-3 font-medium">₹{po.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(po.status)}`}>
                      {po.status.charAt(0).toUpperCase() + po.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{po.orderDate}</td>
                  <td className="px-4 py-3 text-slate-500">{po.expectedDelivery}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-[13px] text-slate-400">No purchase orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}