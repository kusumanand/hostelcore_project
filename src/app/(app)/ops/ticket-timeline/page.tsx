"use client";

import { Clock, ListChecks, Activity, Repeat } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_TICKETS } from "@/lib/data/ops-complaint-data";

export default function TicketTimelinePage() {
  const timelineEntries = OPS_TICKETS.reduce((sum, ticket) => sum + ticket.timeline.length, 0);
  const ticketsWithHistory = OPS_TICKETS.filter((ticket) => ticket.timeline.length > 1).length;
  const latestUpdate = OPS_TICKETS[0]?.updatedOn ?? "N/A";

  return (
    <ModulePage
      title="Ticket Timeline"
      description="Follow ticket status history, track updates over time, and understand the sequence of actions taken on complaints."
      icon={<Clock size={22} />}
      stats={[
        { label: "Timeline Events", value: String(timelineEntries), delta: "Process visibility", icon: <Activity size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Tickets with History", value: String(ticketsWithHistory), delta: "Tracked workflows", icon: <ListChecks size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Latest Update", value: latestUpdate, delta: "Most recent action", icon: <Repeat size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Status snapshots", description: "Capture each ticket state change with timestamped notes.", icon: <Clock size={18} /> },
        { label: "Workflow transparency", description: "Review all milestones from ticket creation to resolution.", icon: <ListChecks size={18} /> },
        { label: "Audit-ready history", description: "Keep a complete chronological record for compliance review.", icon: <Activity size={18} /> },
      ]}
      quickLinks={[
        { label: "Complaint Tickets", href: "/complaints", icon: <Clock size={18} />, description: "Jump to the ticket list and open details." },
        { label: "Escalation", href: "/ops/escalation", icon: <Repeat size={18} />, description: "Review escalated ticket timelines." },
        { label: "Resolution Tracking", href: "/ops/resolution-tracking", icon: <ListChecks size={18} />, description: "See how tickets move to closure." },
      ]}
    />
  );
}
