"use client";
import Link from "next/link";
import { BookOpen, ArrowRight, LucideIcon, BookCopy, IndianRupee, BarChart3 } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Book Management", href: "/books", icon: BookOpen, description: "Catalog and manage library books", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Book Issue & Return", href: "/issue-return", icon: BookCopy, description: "Track book issues and returns", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Fine Management", href: "/fine-management", icon: IndianRupee, description: "Manage late fees and penalties", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Library Reports", href: "/library/reports", icon: BarChart3, description: "Library usage and inventory reports", color: "#7C3AED", bgColor: "#F1E9FE" },
];
export default function OpsLibraryPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Operations · Library" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<BookOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Books" value="3,500" delta="Library catalog" deltaTone="neutral" />
      <StatCard icon={<BookCopy size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Currently Issued" value="85" delta="Active loans" deltaTone="up" />
      <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Fines Collected" value="₹4,200" delta="This month" deltaTone="neutral" />
      <StatCard icon={<BarChart3 size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Daily Visitors" value="120" delta="Today" deltaTone="up" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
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
