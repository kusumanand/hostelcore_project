"use client";

import { Bot, Sparkles, Lightbulb, ShieldCheck } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_AI_SUGGESTIONS } from "@/lib/data/ops-complaint-data";

export default function AiResolutionPage() {
  const suggestionsCount = OPS_AI_SUGGESTIONS.length;

  return (
    <ModulePage
      title="AI Resolution Suggestions"
      description="Use AI-generated guidance for common complaint categories and improve first-time resolution rates."
      icon={<Bot size={22} />}
      stats={[
        { label: "AI Suggestions", value: String(suggestionsCount), delta: "Practical advice", icon: <Lightbulb size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Common Categories", value: "3", delta: "Triage support", icon: <Sparkles size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Service Confidence", value: "Improved", delta: "Resolution quality", icon: <ShieldCheck size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Issue-specific advice", description: "Get tailored recommendations for electrical, plumbing, and mess issues.", icon: <Lightbulb size={18} /> },
        { label: "Actionable next steps", description: "Use AI guidance to reduce troubleshooting time and avoid repeat visits.", icon: <Sparkles size={18} /> },
        { label: "Team enablement", description: "Help front desk and maintenance staff act consistently on common complaints.", icon: <ShieldCheck size={18} /> },
      ]}
      quickLinks={[
        { label: "Complaint Tickets", href: "/complaints", icon: <Bot size={18} />, description: "Open tickets for AI-assisted resolution." },
        { label: "Escalation", href: "/ops/escalation", icon: <TrendingUp size={18} />, description: "Escalate unresolved issues for expert review." },
        { label: "Resolution Tracking", href: "/ops/resolution-tracking", icon: <CheckCircle2 size={18} />, description: "Monitor AI-guided ticket closures." },
      ]}
    />
  );
}
