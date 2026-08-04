"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import { MessageCircleQuestion, HelpCircle, Ticket, ChevronDown } from "lucide-react";
import { INQUIRIES, FAQS, SUPPORT_TICKETS } from "@/lib/data/receptionist-data";

function InquiriesTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {INQUIRIES.map((i) => (
        <div key={i.id} className="p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{i.name} <span className="text-slate-400 font-normal">· {i.from}</span></p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{i.subject}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${i.status === "Open" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>{i.status}</span>
        </div>
      ))}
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
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {SUPPORT_TICKETS.map((t) => (
        <div key={t.id} className="p-4 flex items-center justify-between">
          <p className="text-[13px] text-slate-700 dark:text-slate-100">{t.subject} <span className="text-slate-400 text-[11px]">· {t.createdOn}</span></p>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{t.status}</span>
        </div>
      ))}
    </section>
  );
}

export default function InquiriesHelpDeskPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Inquiry & Help Desk" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "inquiries", label: "Student & Parent Inquiries", icon: <MessageCircleQuestion size={13} />, content: <InquiriesTab /> },
            { id: "faqs", label: "FAQs", icon: <HelpCircle size={13} />, content: <FaqTab /> },
            { id: "tickets", label: "Support Tickets", icon: <Ticket size={13} />, content: <TicketsTab /> },
          ]}
        />
      )}
    </main>
  );
}
