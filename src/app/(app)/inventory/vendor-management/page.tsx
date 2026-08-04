"use client";

import { useState, useMemo } from "react";
import {
  Building2,
  Search,
  RefreshCw,
  Phone,
  Mail,
  Star,
  Clock,
  CheckCircle2,
  ShoppingCart,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface Vendor {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  category: string;
  status: "active" | "inactive";
  rating: number;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
}

const VENDORS: Vendor[] = [
  { id: "VDR-001", name: "Furniture World Ltd.", contactPerson: "Rajesh Kumar", phone: "+91-98765-43210", email: "rajesh@furnitureworld.com", category: "Furniture", status: "active", rating: 4.5, totalOrders: 12, totalSpent: 425000, lastOrderDate: "2026-03-15" },
  { id: "VDR-002", name: "ElectroMart Supplies", contactPerson: "Sneha Gupta", phone: "+91-87654-32109", email: "sneha@electromart.com", category: "Electrical", status: "active", rating: 4.2, totalOrders: 8, totalSpent: 189000, lastOrderDate: "2026-03-20" },
  { id: "VDR-003", name: "CleanTech Solutions", contactPerson: "Amit Verma", phone: "+91-76543-21098", email: "amit@cleantech.com", category: "Appliances", status: "active", rating: 3.8, totalOrders: 5, totalSpent: 156000, lastOrderDate: "2026-03-28" },
  { id: "VDR-004", name: "SafeGuard Systems", contactPerson: "Priya Sharma", phone: "+91-65432-10987", email: "priya@safeguard.com", category: "Safety Equipment", status: "active", rating: 4.8, totalOrders: 6, totalSpent: 98000, lastOrderDate: "2026-02-28" },
  { id: "VDR-005", name: "TechWorld Electronics", contactPerson: "Vikram Joshi", phone: "+91-54321-09876", email: "vikram@techworld.com", category: "Electronics", status: "active", rating: 4.0, totalOrders: 4, totalSpent: 215000, lastOrderDate: "2026-03-25" },
  { id: "VDR-006", name: "LaundryPro Inc.", contactPerson: "Neha Patel", phone: "+91-43210-98765", email: "neha@laundrypro.com", category: "Appliances", status: "inactive", rating: 3.5, totalOrders: 2, totalSpent: 72000, lastOrderDate: "2026-01-15" },
  { id: "VDR-007", name: "SteelCraft Industries", contactPerson: "Rohan Mehta", phone: "+91-32109-87654", email: "rohan@steelcraft.com", category: "Furniture", status: "active", rating: 4.6, totalOrders: 3, totalSpent: 89000, lastOrderDate: "2026-04-02" },
];

export default function VendorManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(VENDORS.map((v) => v.category))], []);

  const filtered = useMemo(() => {
    return VENDORS.filter((v) => {
      const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || v.id.toLowerCase().includes(searchQuery.toLowerCase()) || v.contactPerson.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "All" || v.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, categoryFilter]);

  const activeCount = VENDORS.filter((v) => v.status === "active").length;
  const totalSpent = VENDORS.reduce((s, v) => s + v.totalSpent, 0);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={10} className={star <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-slate-200 dark:text-navy-600"} />
        ))}
        <span className="ml-1 text-[10px] text-slate-400">{rating}</span>
      </div>
    );
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Inventory · Vendor Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Building2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Vendors" value={String(VENDORS.length)} delta="Registered suppliers" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active" value={String(activeCount)} delta={`${Math.round((activeCount / VENDORS.length) * 100)}% active`} deltaTone="up" />
        <StatCard icon={<ShoppingCart size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Total Orders" value={String(VENDORS.reduce((s, v) => s + v.totalOrders, 0))} delta="Across all vendors" deltaTone="neutral" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Spent" value={`₹${(totalSpent / 1000).toFixed(1)}K`} delta="Cumulative spend" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search vendors..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={() => { setSearchQuery(""); setCategoryFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/inventory" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Back to Inventory
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((vendor) => (
          <div key={vendor.id} className="card p-5">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gold-gradient/10 flex items-center justify-center shrink-0">
                  <Building2 size={22} className="text-navy-950 dark:text-white" />
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{vendor.name}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">{vendor.id} · {vendor.category}</p>
                  <div className="flex items-center gap-1 mt-1">{renderStars(vendor.rating)}</div>
                </div>
              </div>
              <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium ${vendor.status === "active" ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400"}`}>
                {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Contact</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-1">{vendor.contactPerson}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Phone</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-1">{vendor.phone}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Email</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-1 truncate">{vendor.email}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Total Orders</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-1">{vendor.totalOrders} orders · ₹{(vendor.totalSpent / 1000).toFixed(1)}K</p>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-8 text-center text-[13px] text-slate-400">No vendors found.</div>
        )}
      </div>
    </main>
  );
}

function IndianRupee({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="3" x2="18" y2="3" />
      <path d="M6 3a6 6 0 0 0 0 12h2" />
      <path d="M10 15L6 21" />
      <path d="M18 3a6 6 0 0 1 0 12h-2" />
    </svg>
  );
}