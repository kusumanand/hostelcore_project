import StatCard from "@/components/ui/StatCard";
import ListCard, { type ListRow } from "@/components/ui/ListCard";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import RoleQuickLinks, { type QuickLinkItem } from "@/components/dashboard/RoleQuickLinks";
import {
  DoorOpen,
  Car,
  Camera,
  QrCode,
  ShieldAlert,
  Radio,
  MonitorCheck,
  KeyRound,
  ScanFace,
  Moon,
} from "lucide-react";

const kpis = [
  { icon: <DoorOpen size={18} />, iconColor: "#4338CA", iconBg: "#EEF0FD", label: "Visitors In", value: "21", delta: "Today", deltaTone: "neutral" as const },
  { icon: <Car size={18} />, iconColor: "#0D9488", iconBg: "#E7F8F5", label: "Vehicles Logged", value: "37", delta: "Today", deltaTone: "neutral" as const },
  { icon: <MonitorCheck size={18} />, iconColor: "#B6852A", iconBg: "#FBF1DD", label: "CCTV Cameras Online", value: "18/18", delta: "All active", deltaTone: "up" as const },
  { icon: <ShieldAlert size={18} />, iconColor: "#E11D48", iconBg: "#FDE9ED", label: "Curfew Alerts", value: "0", delta: "All clear", deltaTone: "neutral" as const },
];

const gateLog: ListRow[] = [
  { avatarLabel: "VK", primary: "Vikram Singh", secondary: "Visiting Room A101 · OTP verified", right: "Checked In", tone: "low" },
  { avatarLabel: "DL", primary: "Delivery — Zomato", secondary: "Gate 2", right: "Checked Out", tone: "neutral" },
  { avatarLabel: "NS", primary: "Neha Shah", secondary: "Awaiting face capture", right: "Pending", tone: "medium" },
];

const deviceLogs: ListRow[] = [
  { avatarLabel: "RF", primary: "RFID Reader — Main Gate", secondary: "Last sync 2 min ago", right: "Online", tone: "low" },
  { avatarLabel: "CC", primary: "CCTV — Block C Corridor", secondary: "Recording", right: "Online", tone: "low" },
  { avatarLabel: "BM", primary: "Biometric — Block A", secondary: "Last sync 40 min ago", right: "Check", tone: "medium" },
];

const quickLinks: QuickLinkItem[] = [
  { label: "Visitor Registration", icon: <DoorOpen size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/visitors" },
  { label: "QR Pass", icon: <QrCode size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/security/qr-pass" },
  { label: "Vehicle Entry", icon: <Car size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/security/vehicle-entry" },
  { label: "Face Capture", icon: <ScanFace size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/security/face-capture" },
  { label: "CCTV Monitoring", icon: <Camera size={18} />, color: "#059669", bg: "#E6F7EF", href: "/cctv-logs" },
  { label: "RFID Access", icon: <KeyRound size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/security/rfid-access" },
  { label: "Gate Pass Verification", icon: <Radio size={18} />, color: "#C2410C", bg: "#FDEDE1", href: "/gate-entry" },
  { label: "Curfew Monitoring", icon: <Moon size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/security/curfew-monitoring" },
];

export default function SecurityGuardDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security workspace · Gate, Attendance & Monitoring" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <RoleQuickLinks items={quickLinks} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ListCard title="Gate Log" icon={<DoorOpen size={14} />} rows={gateLog} />
        <ListCard title="Device Status" icon={<MonitorCheck size={14} />} rows={deviceLogs} />
      </div>
    </main>
  );
}
