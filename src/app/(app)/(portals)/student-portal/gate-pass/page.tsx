"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { DoorOpen, Contact, QrCode, Plus, CheckCircle2 } from "lucide-react";
import {
  GATE_PASSES, GATE_PASS_TIMELINE, VISITOR_REQUESTS, type GatePassStatus, type VisitorRequestStatus,
} from "@/lib/data/student-portal-data";

const GP_STATUS_CLASS: Record<GatePassStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Denied: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Used: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  Expired: "bg-slate-100 text-slate-400 dark:bg-navy-700 dark:text-slate-500",
};

const VIS_STATUS_CLASS: Record<VisitorRequestStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Denied: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Completed: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
};

function GatePassTab() {
  const [purpose, setPurpose] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const apply = () => {
    if (!purpose.trim()) return setError("Please enter the purpose of your gate pass.");
    setError("");
    setSuccess(true);
    setPurpose("");
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="card p-5">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Apply Gate Pass</h3>
          <input
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="Purpose (e.g. Doctor visit)"
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3"
          />
          {error && <div className="mb-3"><InlineBanner tone="error" message={error} /></div>}
          {success && <div className="mb-3"><InlineBanner tone="success" message="Gate pass request submitted" /></div>}
          <button onClick={apply} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
            <Plus size={14} /> Apply
          </button>
        </section>

        <section className="card p-5 flex flex-col items-center justify-center text-center">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">QR Gate Pass</h3>
          <div className="w-28 h-28 rounded-lg border-2 border-dashed border-slate-300 dark:border-navy-700 flex items-center justify-center text-slate-400 mb-2">
            <QrCode size={44} />
          </div>
          <p className="text-[11px] text-slate-400">Active pass QR will appear here once approved</p>
        </section>
      </div>

      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Approval Timeline — GP-7702</h3>
        <ol className="space-y-3">
          {GATE_PASS_TIMELINE.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle2 size={16} className={step.done ? "text-emerald-500" : "text-slate-300 dark:text-navy-600"} />
              <div>
                <p className={`text-[12px] font-medium ${step.done ? "text-slate-700 dark:text-slate-100" : "text-slate-400"}`}>{step.step}</p>
                <p className="text-[11px] text-slate-400">{step.time}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Pass History</h3>
        </div>
        {GATE_PASSES.length === 0 ? (
          <div className="p-6"><EmptyState icon={<DoorOpen size={20} />} title="No gate passes yet" description="Passes you apply for will show up here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {GATE_PASSES.map((g) => (
              <div key={g.id} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{g.purpose}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{g.date} · {g.outTime} – {g.inTime}</p>
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${GP_STATUS_CLASS[g.status]}`}>{g.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function VisitorsTab() {
  const [requests, setRequests] = useState(VISITOR_REQUESTS);
  const [visitorName, setVisitorName] = useState("");
  const [relation, setRelation] = useState("Friend");
  const [requestedDate, setRequestedDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const registerVisitor = () => {
    if (!visitorName.trim() || !requestedDate || !timeSlot) {
      setError("Please complete visitor name, date, and time slot.");
      setSuccess(false);
      return;
    }

    setRequests((prev) => [
      {
        id: `VIS-${Date.now()}`,
        visitorName: visitorName.trim(),
        relation,
        requestedDate,
        timeSlot,
        status: "Pending",
      },
      ...prev,
    ]);

    setVisitorName("");
    setRelation("Friend");
    setRequestedDate("");
    setTimeSlot("");
    setError("");
    setSuccess(true);
  };

  return (
    <section className="card">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Visitor Requests</h3>
            <p className="text-[11px] text-slate-400">Register a visitor and track the approval status.</p>
          </div>
        </div>
      </div>
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            value={visitorName}
            onChange={(e) => setVisitorName(e.target.value)}
            placeholder="Visitor name"
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
          <select
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            {[
              "Friend",
              "Family",
              "Relative",
              "Guest",
              "Other",
            ].map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <input
            type="date"
            value={requestedDate}
            onChange={(e) => setRequestedDate(e.target.value)}
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
          <input
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            placeholder="Time slot (e.g. 5:00 PM – 7:00 PM)"
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>
        {error && <InlineBanner tone="error" message={error} />}
        {success && <InlineBanner tone="success" message="Visitor request submitted successfully." />}
        <button
          onClick={registerVisitor}
          className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2"
        >
          <Plus size={14} /> Register Visitor
        </button>
      </div>
      {requests.length === 0 ? (
        <div className="p-6"><EmptyState icon={<Contact size={20} />} title="No visitor requests" description="Requests for visitors coming to see you will appear here." /></div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {requests.map((v) => (
            <div key={v.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.visitorName} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{v.requestedDate} · {v.timeSlot}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${VIS_STATUS_CLASS[v.status]}`}>{v.status}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function GatePassPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-3">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Gate Pass & Visitors" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "gatepass", label: "Gate Pass", icon: <DoorOpen size={13} />, content: <GatePassTab /> },
            { id: "visitors", label: "Visitor Request", icon: <Contact size={13} />, content: <VisitorsTab /> },
          ]}
        />
      )}
    </main>
  );
}
