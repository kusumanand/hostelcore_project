"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Users, Contact, ShieldAlert, Megaphone, Send } from "lucide-react";

function ContactPanel({ label, placeholder }: { label: string; placeholder: string }) {
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const send = () => {
    if (!message.trim()) return;
    setSent(true);
    setMessage("");
  };
  return (
    <section className="card p-5">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">{label}</h3>
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder={placeholder} className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      {sent && <div className="mb-3"><InlineBanner tone="success" message="Message sent" /></div>}
      <button onClick={send} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <Send size={14} /> Send
      </button>
    </section>
  );
}

export default function MedicalCommunicationPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Communication" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ContactPanel label="Contact Students" placeholder="Message to a student regarding a health matter…" />
          <ContactPanel label="Contact Parents" placeholder="Message to a parent about their ward's health…" />
          <ContactPanel label="Contact Wardens" placeholder="Message to the warden about a student's condition…" />
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Megaphone size={15} /> Broadcast Health Notice</h3>
            <input placeholder="Notice title" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
            <textarea rows={2} placeholder="Notice details (e.g. flu precautions, drive schedule)…" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
            <button className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">Broadcast to Hostel</button>
          </section>
        </div>
      )}
    </main>
  );
}
