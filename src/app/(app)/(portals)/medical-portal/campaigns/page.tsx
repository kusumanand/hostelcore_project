"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Megaphone, Syringe, Droplet, HeartHandshake, Plus, X } from "lucide-react";
import { HEALTH_CAMPAIGNS, type HealthCampaign } from "@/lib/data/medical-officer-data";

const TYPE_ICON: Record<HealthCampaign["type"], JSX.Element> = {
  Awareness: <Megaphone size={16} />,
  "Vaccination Drive": <Syringe size={16} />,
  "Blood Donation": <Droplet size={16} />,
  "Wellness Program": <HeartHandshake size={16} />,
};

const CAMPAIGN_TYPES: HealthCampaign["type"][] = ["Awareness", "Vaccination Drive", "Blood Donation", "Wellness Program"];

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function HealthCampaignsPage() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [campaigns, setCampaigns] = useState(HEALTH_CAMPAIGNS);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<HealthCampaign["type"]>(CAMPAIGN_TYPES[0]);
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    const newCampaign: HealthCampaign = {
      id: `CMP-${campaigns.length + 1}`,
      title: title.trim(),
      type,
      date: new Date(date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Upcoming",
    };
    setCampaigns((prev) => [newCampaign, ...prev]);
    setTitle("");
    setDate("");
    setDescription("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Health Campaigns" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Health Awareness, Drives & Wellness Programs</h3>
              <button
                onClick={() => setShowForm(!showForm)}
                className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
              >
                {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "New Campaign"}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Create New Health Campaign</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Campaign Title</label>
                    <input
                      className={inputClass}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Seasonal Flu Vaccination Drive"
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Campaign Type</label>
                    <select className={inputClass} value={type} onChange={(e) => setType(e.target.value as HealthCampaign["type"])}>
                      {CAMPAIGN_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Scheduled Date</label>
                    <input
                      type="date"
                      className={inputClass}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Description / Details</label>
                    <textarea
                      className={`${inputClass} h-24 py-2 resize-none`}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="e.g. Free flu shots for all residents, conducted in the medical center..."
                    />
                  </div>
                </div>
                {success && <div className="mt-3"><InlineBanner tone="success" message="Campaign created successfully" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition"
                  >
                    Create Campaign
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {campaigns.map((c) => (
                <div key={c.id} className="p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center text-violet-600 shrink-0">{TYPE_ICON[c.type]}</div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{c.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{c.type} · {c.date}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${c.status === "Upcoming" ? "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}