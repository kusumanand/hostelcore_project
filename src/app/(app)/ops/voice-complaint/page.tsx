"use client";

import { Mic, Volume2, Clock, MessageSquare } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";
import { OPS_VOICE_COMPLAINTS, OPS_TICKETS } from "@/lib/data/ops-complaint-data";

export default function VoiceComplaintPage() {
  const recordingsCount = OPS_VOICE_COMPLAINTS.length;
  const ticketsWithVoice = OPS_TICKETS.filter((ticket) => ticket.voiceCount > 0).length;
  const averageDuration = recordingsCount > 0 ? OPS_VOICE_COMPLAINTS.map((c) => parseInt(c.duration.split(":")[1], 10) + parseInt(c.duration.split(":")[0], 10) * 60).reduce((a, b) => a + b, 0) / recordingsCount : 0;

  return (
    <ModulePage
      title="Voice Complaint"
      description="Capture spoken issue reports, attach audio evidence to tickets, and reduce time spent typing complaint descriptions."
      icon={<Mic size={22} />}
      stats={[
        { label: "Voice Records", value: String(recordingsCount), delta: "Faster reporting", icon: <Volume2 size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Tickets w/ Audio", value: String(ticketsWithVoice), delta: "Better context", icon: <MessageSquare size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
        { label: "Avg Duration", value: recordingsCount ? `${Math.round(averageDuration)}s` : "0s", delta: "Recorded audio", icon: <Clock size={18} />, color: "text-slate-900", bgColor: "bg-slate-100" },
      ]}
      features={[
        { label: "Hands-free reporting", description: "Record complaints directly from the front desk or service team.", icon: <Mic size={18} /> },
        { label: "Playback support", description: "Listen to voice notes within ticket details for accurate triage.", icon: <Volume2 size={18} /> },
        { label: "Attach to tickets", description: "Preserve audio evidence with the ticket lifecycle.", icon: <MessageSquare size={18} /> },
      ]}
      quickLinks={[
        { label: "Complaint Tickets", href: "/complaints", icon: <MessageSquare size={18} />, description: "View open tickets and assignments." },
        { label: "Photo Upload", href: "/ops/photo-upload", icon: <Volume2 size={18} />, description: "Add visual evidence to complaints." },
        { label: "AI Suggestions", href: "/ops/ai-resolution", icon: <Clock size={18} />, description: "Improve resolution quality with AI guidance." },
      ]}
    />
  );
}
