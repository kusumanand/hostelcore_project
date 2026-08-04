"use client";

import { TrendingUp, AlertCircle, BellRing, ShieldAlert } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_TICKETS } from "@/lib/data/ops-complaint-data";

export default function EscalationPage() {
  const escalatedCount = OPS_TICKETS.filter((ticket) => ticket.status === "Escalated").length;
  const criticalEscalated = OPS_TICKETS.filter((ticket) => ticket.status === "Escalated" && ticket.priority === "Critical").length;
  const escalationRate = OPS_TICKETS.length > 0 ? Math.round((escalatedCount / OPS_TICKETS.length) * 100) : 0;

  return (
    <ModulePage
      title="Escalation"
      description="Track escalated complaint tickets, enforce escalation rules, and restore service levels quickly."
      icon={<TrendingUp size={22} />}
      stats={[
        { label: "Escalated Tickets", value: String(escalatedCount), delta: "Needs senior review", icon: <BellRing size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Critical Escalations", value: String(criticalEscalated), delta: "Highest priority", icon: <AlertCircle size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Escalation Rate", value: `${escalationRate}%`, delta: "Of total tickets", icon: <ShieldAlert size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Auto escalation", description: "Raise alerts automatically when tickets miss response or resolution targets.", icon: <TrendingUp size={18} /> },
        { label: "Supervisor notifications", description: "Notify escalation owners immediately for faster action.", icon: <BellRing size={18} /> },
        { label: "Escalation tracking", description: "View escalation level, cause, and follow-up steps for each ticket.", icon: <ShieldAlert size={18} /> },
      ]}
      quickLinks={[
        { label: "SLA Monitoring", href: "/ops/sla-monitoring", icon: <ShieldAlert size={18} />, description: "Analyze SLA breaches that trigger escalations." },
        { label: "Ticket Priority", href: "/ops/ticket-priority", icon: <AlertCircle size={18} />, description: "Review the priority mix of escalated tickets." },
        { label: "Resolution Tracking", href: "/ops/resolution-tracking", icon: <TrendingUp size={18} />, description: "Monitor how escalated tickets get resolved." },
      ]}
    />
  );
}
