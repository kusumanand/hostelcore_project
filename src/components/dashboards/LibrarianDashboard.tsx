import StatCard from "@/components/ui/StatCard";
import ListCard, { type ListRow } from "@/components/ui/ListCard";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import RoleQuickLinks, { type QuickLinkItem } from "@/components/dashboard/RoleQuickLinks";
import {
  BookOpenCheck,
  BookMarked,
  RotateCcw,
  BadgeIndianRupee,
  GraduationCap,
  FileBarChart,
  Library,
} from "lucide-react";

const kpis = [
  { icon: <BookMarked size={18} />, iconColor: "#4338CA", iconBg: "#EEF0FD", label: "Total Books", value: "8,420", delta: "In catalog", deltaTone: "neutral" as const },
  { icon: <BookOpenCheck size={18} />, iconColor: "#0D9488", iconBg: "#E7F8F5", label: "Issued Today", value: "34", delta: "+6", sub: "vs Yesterday" },
  { icon: <RotateCcw size={18} />, iconColor: "#B6852A", iconBg: "#FBF1DD", label: "Due for Return", value: "19", delta: "This week", deltaTone: "neutral" as const },
  { icon: <BadgeIndianRupee size={18} />, iconColor: "#E11D48", iconBg: "#FDE9ED", label: "Fines Pending", value: "₹1,240", delta: "12 students", deltaTone: "down" as const },
];

const overdueBooks: ListRow[] = [
  { avatarLabel: "AK", primary: "Ankit Kumar", secondary: "\"Data Structures\" · Due 10 Jul", right: "4 days late", tone: "high" },
  { avatarLabel: "RS", primary: "Riya Shah", secondary: "\"Modern Physics\" · Due 14 Jul", right: "Due Soon", tone: "medium" },
  { avatarLabel: "MV", primary: "Manav Verma", secondary: "\"Clean Code\" · Due 16 Jul", right: "On Time", tone: "low" },
];

const recentIssues: ListRow[] = [
  { avatarLabel: "BK", primary: "Introduction to Algorithms", secondary: "Issued to Sahil Khan", right: "Today", tone: "neutral" },
  { avatarLabel: "BK", primary: "Atomic Habits", secondary: "Issued to Priya Singh", right: "Today", tone: "neutral" },
  { avatarLabel: "BK", primary: "Wings of Fire", secondary: "Returned by Karan Patel", right: "Yesterday", tone: "low" },
];

const quickLinks: QuickLinkItem[] = [
  { label: "Book Management", icon: <BookMarked size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/books" },
  { label: "Issue / Return", icon: <BookOpenCheck size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/issue-return" },
  { label: "Reservations", icon: <Library size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/reservations" },
  { label: "Fine Management", icon: <BadgeIndianRupee size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/fine-management" },
  { label: "Library Reports", icon: <FileBarChart size={18} />, color: "#059669", bg: "#E6F7EF", href: "/librarian/library-reports" },
  { label: "Library Integration", icon: <GraduationCap size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/librarian/library-integration" },
];

export default function LibrarianDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Librarian workspace · Books & Circulation" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <RoleQuickLinks items={quickLinks} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ListCard title="Overdue Books" icon={<RotateCcw size={14} />} rows={overdueBooks} />
        <ListCard title="Recent Activity" icon={<BookOpenCheck size={14} />} rows={recentIssues} />
      </div>
    </main>
  );
}
