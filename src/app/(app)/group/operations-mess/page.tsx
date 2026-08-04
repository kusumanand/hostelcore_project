"use client";
import Link from "next/link";
import { UtensilsCrossed, ArrowRight, LucideIcon, ClipboardList, QrCode, Package, ShoppingCart, Star, Apple, Scale, AlertTriangle, Receipt, ChefHat, Salad } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Menu Planning", href: "/mess/menu-planning", icon: ClipboardList, description: "Plan weekly and monthly menus", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Daily Menu", href: "/mess/daily-menu", icon: ChefHat, description: "View and manage today's menu", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Meal Attendance", href: "/mess", icon: UtensilsCrossed, description: "Track meal attendance", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "QR Meal Scan", href: "/mess/qr-scan", icon: QrCode, description: "QR-based meal check-in", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Meal Pre-Booking", href: "/mess/meal-pre-booking", icon: ClipboardList, description: "Advance meal booking system", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Food Inventory", href: "/inventory", icon: Package, description: "Manage food stock and inventory", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Vendor Purchase", href: "/mess/vendor-purchase", icon: ShoppingCart, description: "Manage vendor purchases and orders", color: "#0369A1", bgColor: "#E3F2FB" },
  { label: "Food Rating", href: "/mess/food-rating", icon: Star, description: "Collect food quality feedback", color: "#9333EA", bgColor: "#F3E8FF" },
  { label: "Nutrition Report", href: "/mess/nutrition-report", icon: Apple, description: "Nutritional analysis and reports", color: "#15803D", bgColor: "#DCFCE7" },
  { label: "Food Wastage", href: "/mess/food-wastage", icon: AlertTriangle, description: "Track and reduce food wastage", color: "#EA580C", bgColor: "#FFF7ED" },
  { label: "Diet Management", href: "/mess/diet-management", icon: Salad, description: "Special diet meal planning", color: "#1D4ED8", bgColor: "#DBEAFE" },
  { label: "Mess Billing", href: "/mess/mess-billing", icon: Receipt, description: "Mess billing and accounting", color: "#B6852A", bgColor: "#FBF1DD" },
];
export default function OpsMessPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Operations · Mess Management" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<UtensilsCrossed size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Meals Today" value="1,240" delta="Served" deltaTone="up" />
      <StatCard icon={<Star size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Avg Rating" value="4.2/5" delta="This week" deltaTone="up" />
      <StatCard icon={<Package size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Stock Items" value="85" delta="In inventory" deltaTone="neutral" />
      <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Low Stock" value="4" delta="Reorder soon" deltaTone="down" />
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
