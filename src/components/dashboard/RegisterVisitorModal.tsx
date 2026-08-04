"use client";

import { useEffect, useState } from "react";
import { X, Contact } from "lucide-react";

const TIME_SLOTS = [
  "9:00 AM – 11:00 AM",
  "11:00 AM – 1:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "5:00 PM – 7:00 PM",
  "6:00 PM – 8:00 PM",
];

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function RegisterVisitorModal({ onClose }: { onClose: () => void }) {
  const [visitorName, setVisitorName] = useState("");
  const [relation, setRelation] = useState("");
  const [phone, setPhone] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [purpose, setPurpose] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(onClose, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto bg-navy-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="card w-full max-w-xl my-8 p-6 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 transition-colors"
        >
          <X size={18} />
        </button>
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white pr-8 flex items-center gap-2">
          <Contact size={16} className="text-gold" />
          Register Visitor
        </h3>
        <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 mb-5">
          Register a visitor who will be coming to meet you at the hostel.
        </p>

        {submitted ? (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Visitor registered successfully.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Visitor Name</label>
              <input
                className={inputClass}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder="e.g. Rakesh Mehta"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Relation</label>
              <input
                className={inputClass}
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="e.g. Father, Mother, Cousin"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                className={inputClass}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Visit Date</label>
              <input
                type="date"
                className={inputClass}
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Time Slot</label>
              <select className={inputClass} value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
                {TIME_SLOTS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Purpose (optional)</label>
              <input
                className={inputClass}
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="e.g. Family visit, bringing essentials"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-end gap-3 mt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition"
              >
                Register Visitor
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}