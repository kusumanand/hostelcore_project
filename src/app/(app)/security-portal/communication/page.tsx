"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { MessageCircle, Megaphone, HelpCircle, Send, ChevronDown } from "lucide-react";
import { SECURITY_FAQS } from "@/lib/data/security-guard-data";

interface ChatMessage { id: string; from: "guard" | "staff"; text: string; time: string }
const THREADS: Record<string, ChatMessage[]> = {
  Warden: [{ id: "1", from: "staff", text: "Please share tonight's visitor log by 9 PM.", time: "Today, 6:00 PM" }],
  "Hostel Office": [{ id: "1", from: "staff", text: "Reminder: fire drill tomorrow at 11 AM.", time: "Yesterday" }],
  "Medical Officer": [{ id: "1", from: "staff", text: "Notify me immediately for any injury cases.", time: "2 days ago" }],
  Reception: [{ id: "1", from: "staff", text: "A parcel needs to be handed to Block B residents.", time: "3 days ago" }],
};

function ChatTab() {
  const [thread, setThread] = useState<keyof typeof THREADS>("Warden");
  const [messages, setMessages] = useState(THREADS[thread]);
  const [draft, setDraft] = useState("");

  const switchThread = (t: keyof typeof THREADS) => {
    setThread(t);
    setMessages(THREADS[t]);
  };
  const send = () => {
    if (!draft.trim()) return;
    setMessages((prev) => [...prev, { id: `${prev.length + 1}`, from: "guard", text: draft.trim(), time: "Just now" }]);
    setDraft("");
  };

  return (
    <div className="card flex flex-col sm:flex-row h-[60vh] overflow-hidden">
      <div className="sm:w-48 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-navy-700 flex sm:flex-col overflow-x-auto sm:overflow-visible">
        {Object.keys(THREADS).map((t) => (
          <button key={t} onClick={() => switchThread(t as keyof typeof THREADS)} className={`text-left text-[12px] font-medium px-4 py-3 whitespace-nowrap shrink-0 ${thread === t ? "bg-gold/10 text-gold-dark dark:text-gold" : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-700/50"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "guard" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-xl px-3.5 py-2.5 ${m.from === "guard" ? "gold-gradient text-navy-950" : "bg-slate-100 dark:bg-navy-700 text-slate-700 dark:text-slate-100"}`}>
                <p className="text-[13px] leading-relaxed">{m.text}</p>
                <p className="text-[10px] opacity-60 mt-1">{m.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 border-t border-slate-100 dark:border-navy-700 flex items-center gap-2">
          <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message…" className="flex-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <button onClick={send} className="w-10 h-10 rounded-lg gold-gradient text-navy-950 flex items-center justify-center shrink-0 hover:brightness-105 transition"><Send size={16} /></button>
        </div>
      </div>
    </div>
  );
}

function BroadcastTab() {
  const [sent, setSent] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Megaphone size={15} /> Broadcast Message</h3>
      <textarea rows={3} placeholder="Broadcast a security message to all guards / hostel office…" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      {sent && <div className="mb-3"><InlineBanner tone="success" message="Broadcast sent" /></div>}
      <button onClick={() => setSent(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">Send Broadcast</button>
    </section>
  );
}

function FaqTab() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {SECURITY_FAQS.map((f, i) => (
        <div key={i} className="p-4">
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between text-left">
            <span className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{f.q}</span>
            <ChevronDown size={14} className={`text-slate-400 transition-transform shrink-0 ml-2 ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-2">{f.a}</p>}
        </div>
      ))}
    </section>
  );
}

export default function SecurityCommunicationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Communication" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "chat", label: "Chat", icon: <MessageCircle size={13} />, content: <ChatTab /> },
            { id: "broadcast", label: "Broadcast", icon: <Megaphone size={13} />, content: <BroadcastTab /> },
            { id: "faq", label: "FAQs", icon: <HelpCircle size={13} />, content: <FaqTab /> },
          ]}
        />
      )}
    </main>
  );
}
