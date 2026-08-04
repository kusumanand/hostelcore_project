import StatCard from "@/components/ui/StatCard";
import ListCard, { type ListRow } from "@/components/ui/ListCard";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import RoleQuickLinks, { type QuickLinkItem } from "@/components/dashboard/RoleQuickLinks";
import {
  Stethoscope,
  Syringe,
  Ambulance,
  Pill,
  ClipboardPlus,
  HeartPulse,
  Hospital,
  FileBarChart,
} from "lucide-react";

const kpis = [
  { icon: <Stethoscope size={18} />, iconColor: "#4338CA", iconBg: "#EEF0FD", label: "Checkups Today", value: "14", delta: "+3", sub: "vs Yesterday" },
  { icon: <Syringe size={18} />, iconColor: "#0D9488", iconBg: "#E7F8F5", label: "Vaccinations Due", value: "9", delta: "This week", deltaTone: "neutral" as const },
  { icon: <Ambulance size={18} />, iconColor: "#E11D48", iconBg: "#FDE9ED", label: "Active Emergencies", value: "0", delta: "All clear", deltaTone: "neutral" as const },
  { icon: <Pill size={18} />, iconColor: "#B6852A", iconBg: "#FBF1DD", label: "Medicine Reminders", value: "22", delta: "Sent today", deltaTone: "neutral" as const },
];

const recentCheckups: ListRow[] = [
  { avatarLabel: "AK", primary: "Ankit Kumar", secondary: "Routine checkup · Fever, mild", right: "Under Observation", tone: "medium" },
  { avatarLabel: "RS", primary: "Riya Shah", secondary: "Vaccination — Tetanus booster", right: "Completed", tone: "low" },
  { avatarLabel: "MV", primary: "Manav Verma", secondary: "Follow-up · Sprained ankle", right: "Scheduled", tone: "neutral" },
];

const hospitalTieUps: ListRow[] = [
  { avatarLabel: "HT", primary: "City Care Hospital", secondary: "24/7 emergency tie-up · 2 km away", right: "Active", tone: "low" },
  { avatarLabel: "HT", primary: "Sunrise Clinic", secondary: "General consultation partner", right: "Active", tone: "low" },
];

const quickLinks: QuickLinkItem[] = [
  { label: "Health Checkup Records", icon: <ClipboardPlus size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/medical/health-checkup-records" },
  { label: "Medical Records", icon: <HeartPulse size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/health-wellness" },
  { label: "Vaccination Records", icon: <Syringe size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/medical/vaccination-records" },
  { label: "Medical Emergency Alerts", icon: <Ambulance size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/medical/emergency-alerts" },
  { label: "Hospital Tie-ups", icon: <Hospital size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/medical/hospital-tie-ups" },
  { label: "Medicine Reminder", icon: <Pill size={18} />, color: "#059669", bg: "#E6F7EF", href: "/medical/medicine-reminder" },
  { label: "Health Reports", icon: <FileBarChart size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/medical/health-reports" },
];

export default function MedicalOfficerDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Medical Officer workspace · Health & Wellness" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <RoleQuickLinks items={quickLinks} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ListCard title="Recent Checkups" icon={<Stethoscope size={14} />} rows={recentCheckups} />
        <ListCard title="Hospital Tie-ups" icon={<Hospital size={14} />} rows={hospitalTieUps} />
      </div>
    </main>
  );
}
