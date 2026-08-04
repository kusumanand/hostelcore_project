import StatCard from "@/components/ui/StatCard";
import ListCard, { type ListRow } from "@/components/ui/ListCard";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import RoleQuickLinks, { type QuickLinkItem } from "@/components/dashboard/RoleQuickLinks";
import {
  UserPlus,
  Users,
  DoorOpen,
  IdCard,
  QrCode,
  ScanFace,
  Truck,
  Contact,
  Smile,
  ClipboardList,
  FileCheck,
} from "lucide-react";

const kpis = [
  { icon: <UserPlus size={18} />, iconColor: "#4338CA", iconBg: "#EEF0FD", label: "New Admissions Today", value: "6", delta: "+2", sub: "vs Yesterday" },
  { icon: <Users size={18} />, iconColor: "#0D9488", iconBg: "#E7F8F5", label: "On Waiting List", value: "12", delta: "Needs review", deltaTone: "neutral" as const },
  { icon: <DoorOpen size={18} />, iconColor: "#B6852A", iconBg: "#FBF1DD", label: "Visitors Today", value: "21", delta: "+5", sub: "vs Yesterday" },
  { icon: <IdCard size={18} />, iconColor: "#E11D48", iconBg: "#FDE9ED", label: "Pending KYC", value: "4", delta: "Action needed", deltaTone: "down" as const },
];

const admissionQueue: ListRow[] = [
  { avatarLabel: "AK", primary: "Ankit Kumar", secondary: "Application submitted · Documents pending", right: "In Review", tone: "medium" },
  { avatarLabel: "RS", primary: "Riya Shah", secondary: "KYC verification pending", right: "Pending", tone: "medium" },
  { avatarLabel: "MV", primary: "Manav Verma", secondary: "Ready for room allocation", right: "Approved", tone: "low" },
];

const visitorLog: ListRow[] = [
  { avatarLabel: "VG", primary: "Vikram Gupta", secondary: "Visiting Rahul Sharma · Room A101", right: "Checked In", tone: "low" },
  { avatarLabel: "NS", primary: "Neha Shah", secondary: "Visiting Priya Singh · Room B204", right: "Awaiting OTP", tone: "medium" },
  { avatarLabel: "PC", primary: "Parcel — Courier", secondary: "For Room C112", right: "Delivered", tone: "neutral" },
];

const quickLinks: QuickLinkItem[] = [
  { label: "Online Admission", icon: <UserPlus size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/admissions" },
  { label: "Waiting List", icon: <ClipboardList size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/receptionist/waiting-list" },
  { label: "KYC Verification", icon: <IdCard size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/receptionist/kyc-verification" },
  { label: "Visitor Registration", icon: <DoorOpen size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/visitors" },
  { label: "QR Pass", icon: <QrCode size={18} />, color: "#059669", bg: "#E6F7EF", href: "/receptionist/qr-pass" },
  { label: "Face Capture", icon: <ScanFace size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/receptionist/face-capture" },
  { label: "Courier Management", icon: <Truck size={18} />, color: "#C2410C", bg: "#FDEDE1", href: "/receptionist/courier-management" },
  { label: "Resident Search", icon: <Contact size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/residents" },
];

export default function ReceptionistDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Front Desk workspace · Admissions & Visitors" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <RoleQuickLinks items={quickLinks} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ListCard title="Admission Queue" icon={<FileCheck size={14} />} rows={admissionQueue} />
        <ListCard title="Visitor Log" icon={<Smile size={14} />} rows={visitorLog} />
      </div>
    </main>
  );
}
