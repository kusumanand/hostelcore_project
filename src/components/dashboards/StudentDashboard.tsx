import StatCard from "@/components/ui/StatCard";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import RoleQuickLinks, { type QuickLinkItem } from "@/components/dashboard/RoleQuickLinks";
import {
  Wallet,
  MessageSquareWarning,
  BedDouble,
  UserPlus2,
  PackageSearch,
  IndianRupee,
  Mic,
  Upload,
  ListChecks,
  IdCard,
  Star,
  Ticket,
  Wrench,
  History,
  CalendarRange,
  FileSignature,
  Siren,
  HeartPulse,
  FileText,
  BookOpenCheck,
  Camera,
  Repeat,
  GraduationCap,
  Brush,
  Library,
  Link2,
  Share2,
} from "lucide-react";

const kpis = [
  { icon: <Wallet size={18} />, iconColor: "#059669", iconBg: "#E6F7EF", label: "Wallet Balance", value: "₹1,240", delta: "Top up", deltaTone: "neutral" as const },
  { icon: <IndianRupee size={18} />, iconColor: "#E11D48", iconBg: "#FDE9ED", label: "Fee Due", value: "₹15,000", delta: "Due 20 Jul", deltaTone: "down" as const },
  { icon: <BedDouble size={18} />, iconColor: "#4338CA", iconBg: "#EEF0FD", label: "Room", value: "B-204", delta: "Bed 2", deltaTone: "neutral" as const },
  { icon: <MessageSquareWarning size={18} />, iconColor: "#B6852A", iconBg: "#FBF1DD", label: "My Complaints", value: "1 Open", delta: "In progress", deltaTone: "neutral" as const },
];

const admissionLinks: QuickLinkItem[] = [
  { label: "My Profile", icon: <UserPlus2 size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/student-portal/profile" },
  { label: "Document Upload", icon: <Upload size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/student-portal/documents" },
  { label: "Digital ID Card", icon: <IdCard size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/student-portal/profile" },
  { label: "Accommodation", icon: <FileText size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/student-portal/accommodation" },
  { label: "Attendance & Leave", icon: <History size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/student-portal/attendance-leave" },
  { label: "Gate Pass", icon: <FileSignature size={18} />, color: "#059669", bg: "#E6F7EF", href: "/student-portal/gate-pass" },
];

const paymentsLinks: QuickLinkItem[] = [
  { label: "Online Payment", icon: <IndianRupee size={18} />, color: "#059669", bg: "#E6F7EF", href: "/student-portal/finance" },
  { label: "Fee Status", icon: <Link2 size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/student-portal/finance" },
  { label: "Apply Scholarship", icon: <GraduationCap size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/student-portal/finance" },
  { label: "My Wallet", icon: <Wallet size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/student-portal" },
  { label: "Asset Booking", icon: <PackageSearch size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/student-portal/requests" },
  { label: "Accommodation", icon: <FileText size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/student-portal/accommodation" },
];

const supportLinks: QuickLinkItem[] = [
  { label: "Complaint Ticket", icon: <Ticket size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/student-portal/requests" },
  { label: "Service Request", icon: <Mic size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/student-portal/requests" },
  { label: "Upload Evidence", icon: <Camera size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/student-portal/requests" },
  { label: "Resolution Tracking", icon: <ListChecks size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/student-portal/requests" },
  { label: "Communication", icon: <Wrench size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/student-portal/communication" },
  { label: "Feedback", icon: <Star size={18} />, color: "#059669", bg: "#E6F7EF", href: "/student-portal/feedback" },
];

const campusLifeLinks: QuickLinkItem[] = [
  { label: "Meal Pre-Booking", icon: <CalendarRange size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/student-portal/mess-laundry" },
  { label: "Laundry Booking", icon: <Star size={18} />, color: "#059669", bg: "#E6F7EF", href: "/student-portal/mess-laundry" },
  { label: "Study Room Booking", icon: <BookOpenCheck size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/student-portal/productivity" },
  { label: "Timetable & Resources", icon: <Library size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/student-portal/productivity" },
  { label: "Assignment Sharing", icon: <Share2 size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/student-portal/productivity" },
  { label: "Cleaning Schedule", icon: <Brush size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/student-portal/accommodation" },
  { label: "Room Transfer", icon: <Repeat size={18} />, color: "#C2410C", bg: "#FDEDE1", href: "/student-portal/accommodation" },
];

const emergencyLinks: QuickLinkItem[] = [
  { label: "SOS Alert", icon: <Siren size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/student-portal/health" },
  { label: "Medical Emergency", icon: <HeartPulse size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/student-portal/health" },
];

export default function StudentDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Student portal · Everything you need, in one place" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <RoleQuickLinks title="Admission & KYC" items={admissionLinks} />
      <RoleQuickLinks title="Payments & Wallet" items={paymentsLinks} />
      <RoleQuickLinks title="Complaints & Support" items={supportLinks} />
      <RoleQuickLinks title="Campus Life" items={campusLifeLinks} />
      <RoleQuickLinks title="Emergency" items={emergencyLinks} />
    </main>
  );
}
