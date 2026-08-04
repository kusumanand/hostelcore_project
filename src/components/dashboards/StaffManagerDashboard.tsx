import ListCard, { type ListRow } from "@/components/ui/ListCard";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import MetricStrip, { type MetricItem } from "@/components/dashboard/MetricStrip";
import RoleQuickLinks, { type QuickLinkItem } from "@/components/dashboard/RoleQuickLinks";
import {
  ListChecks,
  ClipboardCheck,
  Sparkles,
  Wrench,
  Shirt,
  Boxes,
  Users,
  AlarmClock,
  CheckCircle2,
  Timer,
} from "lucide-react";

const opsToday: MetricItem[] = [
  { icon: <ListChecks size={16} />, label: "Open Tasks", value: "24", iconColor: "#4338CA", iconBg: "#EEF0FD", tone: "neutral" },
  { icon: <CheckCircle2 size={16} />, label: "Completed Today", value: "18", iconColor: "#059669", iconBg: "#E6F7EF", tone: "up" },
  { icon: <Wrench size={16} />, label: "Maintenance Requests", value: "7", iconColor: "#B6852A", iconBg: "#FBF1DD", tone: "warning" },
  { icon: <Sparkles size={16} />, label: "Cleaning Due", value: "5 Rooms", iconColor: "#0D9488", iconBg: "#E7F8F5", tone: "neutral" },
  { icon: <Timer size={16} />, label: "SLA Breaches", value: "2", iconColor: "#E11D48", iconBg: "#FDE9ED", tone: "down" },
];

const taskQueue: ListRow[] = [
  { avatarLabel: "TK", primary: "AC Repair — Room A204", secondary: "Assigned to Ramesh · High priority", right: "In Progress", tone: "high" },
  { avatarLabel: "TK", primary: "Deep Cleaning — Block C", secondary: "Assigned to Housekeeping Team", right: "Scheduled", tone: "medium" },
  { avatarLabel: "TK", primary: "Laundry Pickup — Block B", secondary: "Assigned to Suresh", right: "Pending", tone: "medium" },
];

const complaintsAssigned: ListRow[] = [
  { avatarLabel: "CM", primary: "Water leakage — Room B110", secondary: "Escalated by Warden", right: "Unassigned", tone: "high" },
  { avatarLabel: "CM", primary: "Broken chair — Room C302", secondary: "Reported by Student", right: "Assigned", tone: "medium" },
];

const quickLinks: QuickLinkItem[] = [
  { label: "Create Tasks", icon: <ListChecks size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/ops/create-tasks" },
  { label: "Assign Tasks", icon: <Users size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/ops/assign-tasks" },
  { label: "Cleaning Schedule", icon: <Sparkles size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/ops/cleaning-schedule" },
  { label: "Maintenance Requests", icon: <Wrench size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/maintenance" },
  { label: "Laundry Requests", icon: <Shirt size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/ops/laundry-requests" },
  { label: "Stock Requests", icon: <Boxes size={18} />, color: "#059669", bg: "#E6F7EF", href: "/ops/stock-requests" },
  { label: "Daily Task Scheduler", icon: <AlarmClock size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/ops/daily-task-scheduler" },
  { label: "Assigned Complaints", icon: <ClipboardCheck size={18} />, color: "#C2410C", bg: "#FDEDE1", href: "/complaints" },
];

export default function StaffManagerDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Administrator workspace · Tasks, Housekeeping & Maintenance" />

      <MetricStrip title="Operations Today" icon={<ListChecks size={14} />} items={opsToday} />

      <RoleQuickLinks items={quickLinks} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ListCard title="Task Queue" icon={<ListChecks size={14} />} rows={taskQueue} />
        <ListCard title="Assigned Complaints" icon={<ClipboardCheck size={14} />} rows={complaintsAssigned} />
      </div>
    </main>
  );
}
