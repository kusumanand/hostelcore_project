"use client";

import { Zap, ShieldCheck, Clock, TrendingUp } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_TICKETS } from "@/lib/data/ops-complaint-data";

export default function SlaMonitoringPage() {
  const totalTickets = OPS_TICKETS.length;
  const atRisk = OPS_TICKETS.filter((ticket) => ticket.status !== "Resolved" && ticket.slaHours <= 24).length;
  const resolvedCount = OPS_TICKETS.filter((ticket) => ticket.status === "Resolved").length;
  const onTime = totalTickets > 0 ? Math.round((resolvedCount / totalTickets) * 100) : 0;

  return (
    <ModulePage
      title="SLA Monitoring"
      description="Monitor response and resolution SLAs for complaint tickets, identify breaches, and keep service commitments on track."
      icon={<Zap size={22} />}
      stats={[
        { label: "Total Tickets", value: String(totalTickets), delta: "Under SLA review", icon: <TrendingUp size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "At Risk", value: String(atRisk), delta: "Urgent attention", icon: <ShieldCheck size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Resolution Rate", value: `${onTime}%`, delta: "On-time closure", icon: <Clock size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Breach alerts", description: "Get instant visibility on tickets approaching or missing SLA thresholds.", icon: <ShieldCheck size={18} /> },
        { label: "Performance metrics", description: "Track response time, resolution time, and SLA compliance by team.", icon: <TrendingUp size={18} /> },
        { label: "Priority-aware SLAs", description: "Apply tighter targets for critical and high-priority tickets.", icon: <Zap size={18} /> },
      ]}
      quickLinks={[
        { label: "Ticket Priority", href: "/ops/ticket-priority", icon: <Zap size={18} />, description: "Match ticket urgency with SLA targets." },
        { label: "Escalation", href: "/ops/escalation", icon: <ShieldCheck size={18} />, description: "Handle SLA breaches with escalation rules." },
        { label: "Resolution Tracking", href: "/ops/resolution-tracking", icon: <TrendingUp size={18} />, description: "Close tickets within SLA windows." },
      ]}
    />
  );
}
