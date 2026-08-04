"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Search, HeartPulse, Syringe, FlaskConical, Stethoscope, Ambulance, Plus, X } from "lucide-react";
import {
  STUDENTS, MEDICAL_HISTORY, VACCINATION_RECORDS, LAB_REPORTS, type MedicalHistoryEntry,
} from "@/lib/data/medical-officer-data";

const TYPE_ICON: Record<MedicalHistoryEntry["type"], JSX.Element> = {
  "Clinic Visit": <Stethoscope size={16} />,
  Vaccination: <Syringe size={16} />,
  Emergency: <Ambulance size={16} />,
  Checkup: <HeartPulse size={16} />,
};

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function StudentMedicalRecordsPage() {
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(STUDENTS[0].id);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportType, setReportType] = useState<MedicalHistoryEntry["type"]>("Clinic Visit");
  const [reportDate, setReportDate] = useState("");
  const [reportNotes, setReportNotes] = useState("");
  const [reportMedicine, setReportMedicine] = useState("");
  const [reportSuccess, setReportSuccess] = useState(false);
  const [history, setHistory] = useState<Record<string, MedicalHistoryEntry[]>>(MEDICAL_HISTORY);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(
    () => STUDENTS.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.id.toLowerCase().includes(query.toLowerCase())),
    [query]
  );
  const student = STUDENTS.find((s) => s.id === selected) ?? STUDENTS[0];
  const studentHistory = history[selected] ?? [];
  const vaccinations = VACCINATION_RECORDS[selected] ?? [];
  const labReports = LAB_REPORTS[selected] ?? [];

  const handleAddReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportDate || !reportNotes.trim()) return;
    const entry: MedicalHistoryEntry = {
      date: new Date(reportDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      type: reportType,
      notes: reportNotes.trim(),
      ...(reportMedicine.trim() ? { medicine: reportMedicine.trim() } : {}),
    };
    setHistory((prev) => ({
      ...prev,
      [selected]: [entry, ...(prev[selected] ?? [])],
    }));
    setReportDate("");
    setReportNotes("");
    setReportMedicine("");
    setReportSuccess(true);
    setTimeout(() => setReportSuccess(false), 2000);
    setShowReportForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Student Medical Records" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4">
          <section className="card">
            <div className="p-3 border-b border-slate-100 dark:border-navy-700">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search student…"
                  className="w-full pl-8 pr-3 py-2 text-[12.5px] rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700 max-h-[60vh] overflow-y-auto">
              {filtered.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelected(s.id)}
                  className={`w-full text-left p-3 transition ${selected === s.id ? "bg-gold/10" : "hover:bg-slate-50 dark:hover:bg-navy-700/50"}`}
                >
                  <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{s.name}</p>
                  <p className="text-[11px] text-slate-400">{s.room} · {s.id}</p>
                </button>
              ))}
            </div>
          </section>

          <Tabs
            tabs={[
              {
                id: "profile", label: "Health Profile", icon: <HeartPulse size={13} />,
                content: (
                  <section className="card p-5">
                    <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">{student.name}'s Health Profile</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <ProfileField label="Room" value={student.room} />
                      <ProfileField label="Course" value={student.course} />
                      <ProfileField label="Blood Group" value={student.bloodGroup} />
                      <ProfileField label="Allergies" value={student.allergies} />
                      <ProfileField label="Chronic Diseases" value={student.chronicDiseases} />
                    </div>
                  </section>
                ),
              },
              {
                id: "history", label: "Medical History", icon: <Stethoscope size={13} />,
                content: (
                  <div className="space-y-4">
                    <section className="card">
                      <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                        <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Medical History</h3>
                        <button
                          onClick={() => setShowReportForm(!showReportForm)}
                          className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
                        >
                          {showReportForm ? <X size={14} /> : <Plus size={14} />} {showReportForm ? "Close" : "Add Medical Report"}
                        </button>
                      </div>

                      {showReportForm && (
                        <form onSubmit={handleAddReport} className="p-5 border-b border-slate-100 dark:border-navy-700">
                          <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Medical Report for {student.name}</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className={labelClass}>Report Type</label>
                              <select className={inputClass} value={reportType} onChange={(e) => setReportType(e.target.value as MedicalHistoryEntry["type"])}>
                                {(["Clinic Visit", "Vaccination", "Emergency", "Checkup"] as MedicalHistoryEntry["type"][]).map((t) => (
                                  <option key={t}>{t}</option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className={labelClass}>Date</label>
                              <input
                                type="date"
                                className={inputClass}
                                value={reportDate}
                                onChange={(e) => setReportDate(e.target.value)}
                                required
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className={labelClass}>Notes / Observations</label>
                              <textarea
                                className={`${inputClass} h-24 py-2 resize-none`}
                                value={reportNotes}
                                onChange={(e) => setReportNotes(e.target.value)}
                                placeholder="e.g. Fever and body ache, advised rest for 2 days"
                                required
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className={labelClass}>Prescribed Medicine (optional)</label>
                              <input
                                className={inputClass}
                                value={reportMedicine}
                                onChange={(e) => setReportMedicine(e.target.value)}
                                placeholder="e.g. Paracetamol 650mg, twice daily"
                              />
                            </div>
                          </div>
                          {reportSuccess && <div className="mt-3"><InlineBanner tone="success" message="Medical report added successfully" /></div>}
                          <div className="flex items-center justify-end gap-3 mt-4">
                            <button
                              type="button"
                              onClick={() => setShowReportForm(false)}
                              className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition"
                            >
                              Save Report
                            </button>
                          </div>
                        </form>
                      )}

                      {studentHistory.length === 0 ? (
                        <div className="p-6"><EmptyState icon={<Stethoscope size={20} />} title="No medical history" description="Clinic visits and checkups will appear here." /></div>
                      ) : (
                        <div className="divide-y divide-slate-100 dark:divide-navy-700">
                          {studentHistory.map((h, i) => (
                            <div key={i} className="p-4 flex gap-3">
                              <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center text-sky-500 shrink-0">{TYPE_ICON[h.type]}</div>
                              <div>
                                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{h.type} · {h.date}</p>
                                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{h.notes}</p>
                                {h.medicine && <p className="text-[11px] text-slate-400 mt-1">Prescribed: {h.medicine}</p>}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  </div>
                ),
              },
              {
                id: "vaccination", label: "Vaccination Records", icon: <Syringe size={13} />,
                content: vaccinations.length === 0 ? (
                  <EmptyState icon={<Syringe size={20} />} title="No vaccination records" description="Vaccinations administered will be tracked here." />
                ) : (
                  <section className="card divide-y divide-slate-100 dark:divide-navy-700">
                    {vaccinations.map((v, i) => (
                      <div key={i} className="p-4 flex items-center justify-between">
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.vaccine}</p>
                        <span className="text-[11px] text-slate-400">{v.date}</span>
                      </div>
                    ))}
                  </section>
                ),
              },
              {
                id: "labs", label: "Lab Reports", icon: <FlaskConical size={13} />,
                content: labReports.length === 0 ? (
                  <EmptyState icon={<FlaskConical size={20} />} title="No lab reports" description="Uploaded lab reports will appear here." />
                ) : (
                  <section className="card divide-y divide-slate-100 dark:divide-navy-700">
                    {labReports.map((l, i) => (
                      <div key={i} className="p-4 flex items-center justify-between">
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.name}</p>
                        <div className="text-right">
                          <p className="text-[12px] text-slate-600 dark:text-slate-300">{l.result}</p>
                          <p className="text-[11px] text-slate-400">{l.date}</p>
                        </div>
                      </div>
                    ))}
                  </section>
                ),
              },
            ]}
          />
        </div>
      )}
    </main>
  );
}