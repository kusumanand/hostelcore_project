"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { MessageCircle, Megaphone, Send } from "lucide-react";

interface ChatMessage { id: string; from: "admin" | "staff"; text: string; time: string }
const THREADS: Record<string, ChatMessage[]> = {
  Students: [{ id: "1", from: "staff", text: "Requesting information about the mid-term break schedule.", time: "Today, 9:00 AM" }],
  Parents: [{ id: "1", from: "staff", text: "Could you confirm the hostel fee due date?", time: "Yesterday" }],
  Employees: [{ id: "1", from: "staff", text: "Requesting approval for the new supply order.", time: "2 days ago" }],
  HR: [{ id: "1", from: "staff", text: "New employee onboarding scheduled for next week.", time: "2 days ago" }],
  Accountant: [{ id: "1", from: "staff", text: "Monthly financial summary is ready for review.", time: "3 days ago" }],
  Warden: [{ id: "1", from: "staff", text: "Room transfer requests need your final approval.", time: "3 days ago" }],
  Receptionist: [{ id: "1", from: "staff", text: "Front desk activity report submitted.", time: "3 days ago" }],
  Security: [{ id: "1", from: "staff", text: "Daily security report submitted.", time: "3 days ago" }],
  "Medical Officer": [{ id: "1", from: "staff", text: "Weekly health report is ready.", time: "3 days ago" }],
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
    setMessages((prev) => [...prev, { id: `${prev.length + 1}`, from: "admin", text: draft.trim(), time: "Just now" }]);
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
            <div key={m.id} className={`flex ${m.from === "admin" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-xl px-3.5 py-2.5 ${m.from === "admin" ? "gold-gradient text-navy-950" : "bg-slate-100 dark:bg-navy-700 text-slate-700 dark:text-slate-100"}`}>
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
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Megaphone size={15} /> Broadcast / Circular</h3>
      <textarea rows={3} placeholder="Hostel-wide announcement…" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      {sent && <div className="mb-3"><InlineBanner tone="success" message="Broadcast sent to all recipients" /></div>}
      <button onClick={() => setSent(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">Send Broadcast</button>
    </section>
  );
}

export default function AdminCommunicationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Communication" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "chat", label: "Chat", icon: <MessageCircle size={13} />, content: <ChatTab /> },
            { id: "broadcast", label: "Broadcast", icon: <Megaphone size={13} />, content: <BroadcastTab /> },
          ]}
        />
      )}
    </main>
  );
}
