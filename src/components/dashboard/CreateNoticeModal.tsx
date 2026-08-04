"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

const CATEGORIES = ["General", "Urgent", "Event", "Maintenance", "Holiday", "Fee Reminder"];
const PRIORITIES = ["Low", "Medium", "High"];
const AUDIENCES = ["All Residents", "Specific Floor", "Specific Block", "Staff Only", "Parents"];
const CHANNELS = ["In-App", "Email", "SMS", "WhatsApp", "All Channels"];

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function CreateNoticeModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState(PRIORITIES[0]);
  const [audience, setAudience] = useState(AUDIENCES[0]);
  const [sendVia, setSendVia] = useState(CHANNELS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Close on Escape and lock background scroll while the modal is open.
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
    // Demo build: notice publishing isn't wired to a backend yet.
    setSubmitted(true);
    setTimeout(onClose, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto bg-navy-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="card w-full max-w-2xl my-8 p-6 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 transition-colors"
        >
          <X size={18} />
        </button>
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white pr-8">
          Create Notice
        </h3>
        <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 mb-5">
          Draft and publish a notice to residents, parents or staff.
        </p>

        {submitted ? (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Notice published successfully.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={labelClass}>Notice Title</label>
              <input
                className={inputClass}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Hostel Closed for Maintenance"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Category</label>
              <select className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Priority</label>
              <select className={inputClass} value={priority} onChange={(e) => setPriority(e.target.value)}>
                {PRIORITIES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Audience</label>
              <select className={inputClass} value={audience} onChange={(e) => setAudience(e.target.value)}>
                {AUDIENCES.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Send Via</label>
              <select className={inputClass} value={sendVia} onChange={(e) => setSendVia(e.target.value)}>
                {CHANNELS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Message</label>
              <textarea
                className={`${inputClass} h-24 py-2 resize-none`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write the notice content here..."
                required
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
                Publish Notice
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
