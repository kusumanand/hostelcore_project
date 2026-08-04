"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Send, MessageCircle } from "lucide-react";

interface ChatMessage {
  id: string;
  from: "parent" | "staff";
  staffName?: string;
  text: string;
  time: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: "m1", from: "staff", staffName: "Warden Office", text: "Hello! Your visit request for 02 Aug has been approved.", time: "Yesterday, 4:10 PM" },
  { id: "m2", from: "parent", text: "Thank you! Can Aarav also step out for lunch with us that day?", time: "Yesterday, 4:32 PM" },
  { id: "m3", from: "staff", staffName: "Warden Office", text: "Yes, that's fine — please have him check in with the gate desk before leaving.", time: "Yesterday, 4:40 PM" },
];

export default function CommunicationPage() {
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSend = () => {
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: `m${prev.length + 1}`, from: "parent", text: draft.trim(), time: "Just now" },
    ]);
    setDraft("");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Communication" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <section className="card flex flex-col h-[65vh]">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <MessageCircle size={16} />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-slate-800 dark:text-white">Warden Office</p>
              <p className="text-[11px] text-slate-400">Usually replies within a few hours</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === "parent" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] rounded-xl px-3.5 py-2.5 ${
                  m.from === "parent"
                    ? "gold-gradient text-navy-950"
                    : "bg-slate-100 dark:bg-navy-700 text-slate-700 dark:text-slate-100"
                }`}>
                  {m.from === "staff" && <p className="text-[10px] font-semibold opacity-70 mb-0.5">{m.staffName}</p>}
                  <p className="text-[13px] leading-relaxed">{m.text}</p>
                  <p className="text-[10px] opacity-60 mt-1">{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-slate-100 dark:border-navy-700 flex items-center gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message…"
              className="flex-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
            <button onClick={handleSend} className="w-10 h-10 rounded-lg gold-gradient text-navy-950 flex items-center justify-center shrink-0 hover:brightness-105 transition">
              <Send size={16} />
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
