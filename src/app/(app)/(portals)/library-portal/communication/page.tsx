"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Megaphone, MessageCircleQuestion, Send, Reply, CheckCircle2 } from "lucide-react";
import { LIBRARY_QUERIES, type LibraryQuery } from "@/lib/data/librarian-data";

function BroadcastTab() {
  const [sent, setSent] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Megaphone size={15} /> Broadcast Message</h3>
      <textarea rows={3} placeholder="e.g. New arrivals, library timing changes, overdue reminders…" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      {sent && <div className="mb-3"><InlineBanner tone="success" message="Broadcast sent to all students & faculty" /></div>}
      <button onClick={() => setSent(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <Send size={14} /> Send Broadcast
      </button>
    </section>
  );
}

function QueriesTab() {
  const [queries, setQueries] = useState<LibraryQuery[]>(LIBRARY_QUERIES);
  const [replyFor, setReplyFor] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [success, setSuccess] = useState("");

  const submitReply = (id: string) => {
    if (!replyText.trim()) return;
    setQueries((prev) => prev.map((q) =>
      q.id === id
        ? { ...q, reply: replyText, repliedOn: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) }
        : q
    ));
    setReplyFor(null);
    setReplyText("");
    setSuccess("Reply sent successfully");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="space-y-4">
      {success && <InlineBanner tone="success" message={success} />}
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {queries.map((q) => (
          <div key={q.id} className="p-4">
            <div className="flex items-start gap-3">
              <MessageCircleQuestion size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{q.from} <span className="text-slate-400 font-normal">· {q.type}</span></p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{q.query}</p>
                <p className="text-[11px] text-slate-400 mt-1">{q.time}</p>

                {q.reply && (
                  <div className="mt-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20">
                    <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1"><CheckCircle2 size={12} /> Replied {q.repliedOn}</p>
                    <p className="text-[12px] text-emerald-800 dark:text-emerald-200 mt-1">{q.reply}</p>
                  </div>
                )}

                {replyFor === q.id ? (
                  <div className="mt-3 space-y-2">
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows={2}
                      placeholder="Type your reply…"
                      className="w-full text-[12px] px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
                    />
                    <div className="flex items-center gap-2">
                      <button onClick={() => submitReply(q.id)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition flex items-center gap-1.5">
                        <Send size={12} /> Send Reply
                      </button>
                      <button onClick={() => { setReplyFor(null); setReplyText(""); }} className="text-[12px] font-semibold px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-rose-300 transition">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  !q.reply && (
                    <button onClick={() => setReplyFor(q.id)} className="mt-2 text-[11px] font-semibold text-gold-dark dark:text-gold hover:underline flex items-center gap-1">
                      <Reply size={11} /> Reply
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default function LibraryCommunicationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Communication" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "broadcast", label: "Broadcast Messages", icon: <Megaphone size={13} />, content: <BroadcastTab /> },
            { id: "queries", label: "Student & Faculty Queries", icon: <MessageCircleQuestion size={13} />, content: <QueriesTab /> },
          ]}
        />
      )}
    </main>
  );
}