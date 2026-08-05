"use client";
import Link from "next/link";
import { Package, ArrowRight, LucideIcon, ShoppingCart, Users, Bell, QrCode, Wrench, ClipboardList, Truck } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Asset Tracking", href: "/inventory", icon: Package, description: "Track all hostel assets and equipment", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Furniture Tracking", href: "/inventory/furniture", icon: Package, description: "Furniture inventory management", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Purchase Orders", href: "/inventory/purchase-orders", icon: ShoppingCart, description: "Create and manage purchase orders", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Vendor Management", href: "/inventory/vendor-management", icon: Users, description: "Manage vendor relationships", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Stock Alerts", href: "/inventory/stock-alerts", icon: Bell, description: "Low stock and reorder alerts", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "QR Asset Tracking", href: "/inventory/qr-asset-tracking", icon: QrCode, description: "QR code-based asset tracking", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Maintenance Scheduling", href: "/inventory/maintenance-scheduling", icon: Wrench, description: "Schedule asset maintenance", color: "#EA580C", bgColor: "#FFF7ED" },
  { label: "AMC Tracking", href: "/ops/amc-tracking", icon: ClipboardList, description: "Annual maintenance contracts", color: "#9333EA", bgColor: "#F3E8FF" },
  { label: "Vendor Billing", href: "/mess/vendor-billing", icon: Truck, description: "Vendor billing and payments", color: "#0369A1", bgColor: "#E3F2FB" },
];
export default function OpsInventoryPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Operations · Inventory & Assets" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<Package size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Assets" value="1,240" delta="All items" deltaTone="neutral" />
      <StatCard icon={<Bell size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Low Stock" value="6" delta="Reorder needed" deltaTone="down" />
      <StatCard icon={<ShoppingCart size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Pending Orders" value="4" delta="Awaiting delivery" deltaTone="up" />
      <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Active Vendors" value="8" delta="Registered" deltaTone="neutral" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {MODULES.map((m) => { const I=m.icon; return (
        <Link key={m.href} href={m.href} className="card p-5 group hover:shadow-md transition-all duration-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{backgroundColor:m.bgColor,color:m.color}}><I size={24} /></div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{m.label}</h3>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{m.description}</p>
            </div>
            <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark shrink-0 mt-1 transition-colors" />
          </div>
        </Link>
      );})}
    </div>
  </main>
); }
