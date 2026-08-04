"use client";

import { ListChecks, CheckCircle2, Clock, Activity } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_TICKETS } from "@/lib/data/ops-complaint-data";

export default function ResolutionTrackingPage() {
  const resolvedCount = OPS_TICKETS.filter((ticket) => ticket.status === "Resolved").length;
  const inProgressCount = OPS_TICKETS.filter((ticket) => ticket.status === "In Progress").length;
  const closedCount = OPS_TICKETS.filter((ticket) => ticket.status === "Closed").length;
  const lastUpdate = OPS_TICKETS[0]?.updatedOn ?? "N/A";

  return (
    <ModulePage
      title="Resolution Tracking"
      description="Monitor ticket closure progress, resolve service issues efficiently, and keep stakeholders informed throughout the lifecycle."
      icon={<ListChecks size={22} />}
      stats={[
        { label: "Resolved Tickets", value: String(resolvedCount), delta: "Closed successfully", icon: <CheckCircle2 size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "In Progress", value: String(inProgressCount), delta: "Active follow-ups", icon: <Activity size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Last Update", value: lastUpdate, delta: "Most recent status change", icon: <Clock size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Progress dashboards", description: "See which tickets are on track, delayed, or overdue.", icon: <Activity size={18} /> },
        { label: "Closure confirmation", description: "Ensure resolution notes and approvals are captured on close.", icon: <CheckCircle2 size={18} /> },
        { label: "Update history", description: "Review the latest ticket actions and final resolution summary.", icon: <Clock size={18} /> },
      ]}
      quickLinks={[
        { label: "Ticket Timeline", href: "/ops/ticket-timeline", icon: <Clock size={18} />, description: "Trace all ticket updates and milestones." },
        { label: "Complaint Tickets", href: "/complaints", icon: <ListChecks size={18} />, description: "Open ticket list and view ticket details." },
        { label: "AI Suggestions", href: "/ops/ai-resolution", icon: <CheckCircle2 size={18} />, description: "Use AI advice for faster issue resolution." },
      ]}
    />
  );
}
