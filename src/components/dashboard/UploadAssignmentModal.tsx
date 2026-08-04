"use client";

import { useEffect, useState } from "react";
import { X, Upload, FileText } from "lucide-react";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function UploadAssignmentModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [fileName, setFileName] = useState("");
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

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
          <Upload size={16} className="text-gold" />
          Upload Assignment
        </h3>
        <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 mb-5">
          Share an assignment or study material with your batchmates.
        </p>

        {submitted ? (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Assignment uploaded successfully.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={labelClass}>Assignment Title</label>
              <input
                className={inputClass}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Data Structures — Assignment 5"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Subject</label>
              <input
                className={inputClass}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. CS301"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>File</label>
              <label className="w-full h-24 flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 dark:border-navy-600 text-slate-500 dark:text-slate-400 text-[12px] cursor-pointer hover:border-gold hover:text-gold transition-all">
                <FileText size={20} />
                {fileName || "Click to choose a file (PDF, DOCX, ZIP)"}
                <input type="file" accept=".pdf,.doc,.docx,.zip" onChange={handleFileChange} className="hidden" required />
              </label>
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
                Upload
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}