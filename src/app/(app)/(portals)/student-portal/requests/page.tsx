"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { MessageSquareWarning, Wrench, Package, Plus, Image as ImageIcon } from "lucide-react";
import { COMPLAINTS, SERVICE_REQUESTS, ASSET_BOOKINGS, ASSETS_AVAILABLE, type ComplaintStatus, type ServiceRequest } from "@/lib/data/student-portal-data";

const STATUS_CLASS: Record<ComplaintStatus, string> = {
  Open: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

function ComplaintsTab() {
  const [category, setCategory] = useState("Maintenance");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [title, setTitle] = useState("");

  const submit = () => {
    if (!title.trim()) return setError("Please describe the issue.");
    setError("");
    setSuccess(true);
    setTitle("");
  };

  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Register Complaint</h3>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3">
          {["Maintenance", "Mess", "Housekeeping", "Roommate", "Other"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Describe the issue" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
        <button className="w-full flex items-center justify-center gap-2 text-[12px] font-medium text-slate-500 dark:text-slate-400 border border-dashed border-slate-300 dark:border-navy-700 rounded-lg py-3 mb-3 hover:border-gold/50 transition">
          <ImageIcon size={14} /> Upload Images (optional)
        </button>
        {error && <div className="mb-3"><InlineBanner tone="error" message={error} /></div>}
        {success && <div className="mb-3"><InlineBanner tone="success" message="Complaint registered — tracking has begun" /></div>}
        <button onClick={submit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Submit Complaint
        </button>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Complaint Status & Resolution Tracking</h3></div>
        {COMPLAINTS.length === 0 ? (
          <div className="p-6"><EmptyState icon={<MessageSquareWarning size={20} />} title="No complaints" description="Complaints you raise will be tracked here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {COMPLAINTS.map((c) => (
              <div key={c.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{c.title}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{c.category} · Raised {c.raisedOn}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{c.lastUpdate}</p>
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full self-start sm:self-center ${STATUS_CLASS[c.status]}`}>{c.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ServiceRequestsTab() {
  const [requests, setRequests] = useState(SERVICE_REQUESTS);
  const [serviceType, setServiceType] = useState<ServiceRequest["type"]>("Electric Repair");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const addServiceRequest = () => {
    if (!serviceType || !notes.trim()) {
      setError("Please select a request type and enter details.");
      setSuccess(false);
      return;
    }

    setRequests((prev) => [
      {
        id: `SVC-${Date.now()}`,
        type: serviceType,
        raisedOn: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        status: "Open",
      },
      ...prev,
    ]);
    setNotes("");
    setError("");
    setSuccess(true);
  };

  return (
    <div className="space-y-3">
      <section className="card p-5 max-w-lg">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Service Requests</h3>
            <p className="text-[11px] text-slate-400">Submit a new maintenance or facility request.</p>
          </div>
        </div>
        <div className="space-y-3">
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value as ServiceRequest["type"])}
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            {[
              "Electric Repair",
              "Plumbing",
              "Internet Issue",
              "Furniture Repair",
              "Housekeeping",
              "Maintenance",
            ].map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder="Describe the issue or request details"
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
          {error && <InlineBanner tone="error" message={error} />}
          {success && <InlineBanner tone="success" message="Service request submitted successfully." />}
          <button onClick={addServiceRequest} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
            <Plus size={14} /> Submit Request
          </button>
        </div>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Request History</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {requests.map((s) => (
            <div key={s.id} className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Wrench size={16} className="text-slate-400" />
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{s.type}</p>
                  <p className="text-[11px] text-slate-400">Raised {s.raisedOn}</p>
                </div>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[s.status]}`}>{s.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AssetBookingTab() {
  const [bookings, setBookings] = useState(ASSET_BOOKINGS);
  const [asset, setAsset] = useState<typeof ASSETS_AVAILABLE[number]>(ASSETS_AVAILABLE[0]);
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const addAssetBooking = () => {
    if (!date) {
      setError("Please select a booking date.");
      setSuccess(false);
      return;
    }

    setBookings((prev) => [
      {
        id: `AST-${Date.now()}`,
        asset,
        date,
        status: "Pending",
      },
      ...prev,
    ]);
    setDate("");
    setAsset(ASSETS_AVAILABLE[0]);
    setError("");
    setSuccess(true);
  };

  return (
    <div className="space-y-3">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Asset Booking</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={asset}
            onChange={(e) => setAsset(e.target.value as typeof ASSETS_AVAILABLE[number])}
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            {ASSETS_AVAILABLE.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>
        {error && <div className="mt-3"><InlineBanner tone="error" message={error} /></div>}
        {success && <div className="mt-3"><InlineBanner tone="success" message="Asset booking request submitted." /></div>}
        <button onClick={addAssetBooking} className="mt-3 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Book Asset
        </button>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Booking History</h3></div>
        {bookings.length === 0 ? (
          <div className="p-6"><EmptyState icon={<Package size={20} />} title="No asset bookings" description="Assets you book will be listed here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {bookings.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between">
                <p className="text-[13px] text-slate-700 dark:text-slate-100">{a.asset} · {a.date}</p>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${a.status === "Approved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{a.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function RequestsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-3">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Requests & Services" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "complaints", label: "Complaint Registration", icon: <MessageSquareWarning size={13} />, content: <ComplaintsTab /> },
            { id: "services", label: "Service Requests", icon: <Wrench size={13} />, content: <ServiceRequestsTab /> },
            { id: "assets", label: "Asset Booking", icon: <Package size={13} />, content: <AssetBookingTab /> },
          ]}
        />
      )}
    </main>
  );
}
