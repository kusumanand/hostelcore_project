"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Megaphone, MessageCircle, Send, Plus } from "lucide-react";
import { HOSTEL_NOTICES } from "@/lib/data/warden-data";

function NoticesTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Post Hostel Notice / Circular</h3>
        <input placeholder="Notice title" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
        <textarea rows={2} placeholder="Details…" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
        {success && <div className="mb-3"><InlineBanner tone="success" message="Notice posted" /></div>}
        <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Post Notice
        </button>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {HOSTEL_NOTICES.map((n) => (
          <div key={n.id} className="p-4 flex items-center gap-3">
            <Megaphone size={16} className="text-slate-400" />
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{n.title}</p>
              <p className="text-[11px] text-slate-400">{n.date}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

interface ChatMessage { id: string; from: "warden" | "staff"; text: string; time: string }
const THREADS: Record<string, ChatMessage[]> = {
  Students: [{ id: "1", from: "staff", text: "Can I get an extension on my leave request?", time: "Today, 10:00 AM" }],
  Parents: [{ id: "1", from: "staff", text: "Requesting a visit this weekend.", time: "Yesterday" }],
  Staff: [{ id: "1", from: "staff", text: "Room B-204 AC repair completed.", time: "2 days ago" }],
  Security: [{ id: "1", from: "staff", text: "Gate pass verification queries for tonight.", time: "3 days ago" }],
  "Medical Officer": [{ id: "1", from: "staff", text: "Rohan Gupta's condition is stable now.", time: "Today, 9:00 AM" }],
};

function ChatTab() {
  const [thread, setThread] = useState<keyof typeof THREADS>("Students");
  const [messages, setMessages] = useState(THREADS[thread]);
  const [draft, setDraft] = useState("");

  const switchThread = (t: keyof typeof THREADS) => {
    setThread(t);
    setMessages(THREADS[t]);
  };
  const send = () => {
    if (!draft.trim()) return;
    setMessages((prev) => [...prev, { id: `${prev.length + 1}`, from: "warden", text: draft.trim(), time: "Just now" }]);
    setDraft("");
  };

  return (
    <div className="card flex flex-col sm:flex-row h-[58vh] overflow-hidden">
      <div className="sm:w-44 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-navy-700 flex sm:flex-col overflow-x-auto sm:overflow-visible">
        {Object.keys(THREADS).map((t) => (
          <button key={t} onClick={() => switchThread(t as keyof typeof THREADS)} className={`text-left text-[12px] font-medium px-4 py-3 whitespace-nowrap shrink-0 ${thread === t ? "bg-gold/10 text-gold-dark dark:text-gold" : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-700/50"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "warden" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-xl px-3.5 py-2.5 ${m.from === "warden" ? "gold-gradient text-navy-950" : "bg-slate-100 dark:bg-navy-700 text-slate-700 dark:text-slate-100"}`}>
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

export default function NoticesCommunicationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Hostel Notices & Communication" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "notices", label: "Notices & Circulars", icon: <Megaphone size={13} />, content: <NoticesTab /> },
            { id: "chat", label: "Chat", icon: <MessageCircle size={13} />, content: <ChatTab /> },
          ]}
        />
      )}
    </main>
  );
}
