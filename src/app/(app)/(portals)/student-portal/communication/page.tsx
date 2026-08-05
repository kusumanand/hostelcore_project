"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import { MessageCircle, Send, Megaphone, HelpCircle, Ticket, ChevronDown, Plus } from "lucide-react";
import { FAQS, SUPPORT_TICKETS } from "@/lib/data/student-portal-data";

interface ChatMessage { id: string; from: "student" | "staff"; staffName?: string; text: string; time: string }

const CHAT_THREADS: Record<string, ChatMessage[]> = {
  Warden: [
    { id: "w1", from: "staff", staffName: "Warden Office", text: "Your gate pass request is under review.", time: "Today, 8:10 AM" },
  ],
  Reception: [
    { id: "r1", from: "staff", staffName: "Reception", text: "A parcel has arrived for you at the front desk.", time: "Yesterday, 2:15 PM" },
  ],
  "Hostel Office": [
    { id: "h1", from: "staff", staffName: "Hostel Office", text: "Please submit your fee payment before 05 Aug.", time: "2 days ago" },
  ],
};

function ChatTab() {
  const [thread, setThread] = useState<keyof typeof CHAT_THREADS>("Warden");
  const [messages, setMessages] = useState(CHAT_THREADS[thread]);
  const [draft, setDraft] = useState("");

  const switchThread = (t: keyof typeof CHAT_THREADS) => {
    setThread(t);
    setMessages(CHAT_THREADS[t]);
  };

  const send = () => {
    if (!draft.trim()) return;
    setMessages((prev) => [...prev, { id: `s${prev.length + 1}`, from: "student", text: draft.trim(), time: "Just now" }]);
    setDraft("");
  };

  return (
    <div className="card flex flex-col sm:flex-row h-[60vh] overflow-hidden">
      <div className="sm:w-48 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-navy-700 flex sm:flex-col overflow-x-auto sm:overflow-visible">
        {Object.keys(CHAT_THREADS).map((t) => (
          <button
            key={t}
            onClick={() => switchThread(t as keyof typeof CHAT_THREADS)}
            className={`text-left text-[12px] font-medium px-4 py-3 whitespace-nowrap shrink-0 ${thread === t ? "bg-gold/10 text-gold-dark dark:text-gold" : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-700/50"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "student" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-xl px-3.5 py-2.5 ${m.from === "student" ? "gold-gradient text-navy-950" : "bg-slate-100 dark:bg-navy-700 text-slate-700 dark:text-slate-100"}`}>
                {m.from === "staff" && <p className="text-[10px] font-semibold opacity-70 mb-0.5">{m.staffName}</p>}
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
  return (
    <section className="card p-5 flex items-start gap-3">
      <Megaphone size={20} className="text-violet-500 shrink-0 mt-0.5" />
      <div>
        <p className="text-[13px] font-semibold text-slate-800 dark:text-white">Broadcast Messages</p>
        <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">Hostel-wide announcements from the admin office appear here — check the Notifications module for the full list.</p>
      </div>
    </section>
  );
}

function FaqTab() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {FAQS.map((f, i) => (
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

function TicketsTab() {
  return (
    <section className="card">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
        <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Support Tickets</h3>
        <button className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
          <Plus size={14} /> New Ticket
        </button>
      </div>
      <div className="divide-y divide-slate-100 dark:divide-navy-700">
        {SUPPORT_TICKETS.map((t) => (
          <div key={t.id} className="p-4 flex items-center justify-between">
            <p className="text-[13px] text-slate-700 dark:text-slate-100">{t.subject} <span className="text-slate-400 text-[11px]">· {t.createdOn}</span></p>
            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${t.status === "Resolved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{t.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function CommunicationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Communication" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "chat", label: "Chat", icon: <MessageCircle size={13} />, content: <ChatTab /> },
            { id: "broadcast", label: "Broadcast", icon: <Megaphone size={13} />, content: <BroadcastTab /> },
            { id: "faq", label: "FAQs", icon: <HelpCircle size={13} />, content: <FaqTab /> },
            { id: "tickets", label: "Support Tickets", icon: <Ticket size={13} />, content: <TicketsTab /> },
          ]}
        />
      )}
    </main>
  );
}
