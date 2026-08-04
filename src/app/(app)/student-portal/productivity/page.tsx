"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { BookOpenCheck, Upload, FileText, CalendarDays, Download, Plus } from "lucide-react";
import { STUDY_ROOMS, STUDY_ROOM_BOOKINGS, ASSIGNMENTS, TIMETABLE, RESOURCES } from "@/lib/data/student-portal-data";

function StudyRoomTab() {
  const [booked, setBooked] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Available Rooms</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {STUDY_ROOMS.map((r) => (
            <div key={r.id} className="p-3.5 rounded-lg border border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.name}</p>
                <p className="text-[11px] text-slate-400">Capacity {r.capacity}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${r.available ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-400 dark:bg-navy-700"}`}>
                {r.available ? "Available" : "Full"}
              </span>
            </div>
          ))}
        </div>
        {booked && <div className="mt-3"><InlineBanner tone="success" message="Study room reserved for 6:00 PM – 8:00 PM" /></div>}
        <button onClick={() => setBooked(true)} className="mt-3 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Reserve Study Room
        </button>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Booking History</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {STUDY_ROOM_BOOKINGS.map((b) => (
            <div key={b.id} className="p-4 flex items-center justify-between">
              <p className="text-[13px] text-slate-700 dark:text-slate-100">{b.room} · {b.date}, {b.time}</p>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{b.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AssignmentsTab() {
  const [assignments, setAssignments] = useState(ASSIGNMENTS);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const uploadAssignment = () => {
    if (!title.trim() || !subject.trim() || !fileName) {
      setError("Please provide assignment title, subject, and file.");
      setSuccess(false);
      return;
    }

    setAssignments((prev) => [
      {
        id: `ASG-${Date.now()}`,
        title: title.trim(),
        subject: subject.trim(),
        uploadedBy: "You",
        date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        size: fileName.includes(".") ? `${fileName.split(".").pop()?.toUpperCase() || "FILE"}` : "1.0 MB",
      },
      ...prev,
    ]);

    setTitle("");
    setSubject("");
    setFileName("");
    setError("");
    setSuccess(true);
  };

  return (
    <div className="space-y-3">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Upload Assignment</h3>
        <div className="space-y-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Assignment title"
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
          <label className="w-full h-14 flex items-center justify-center rounded-lg border border-dashed border-slate-300 dark:border-navy-600 text-slate-500 dark:text-slate-400 text-[12px] cursor-pointer hover:border-gold hover:text-gold transition-all">
            <input
              type="file"
              className="hidden"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
            />
            {fileName ? `Selected: ${fileName}` : "Choose file to upload"}
          </label>
          {error && <InlineBanner tone="error" message={error} />}
          {success && <InlineBanner tone="success" message="Assignment uploaded successfully." />}
          <button onClick={uploadAssignment} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
            <Upload size={14} /> Upload Assignment
          </button>
        </div>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Assignment Sharing</h3>
          <span className="text-[11px] text-slate-400">View recent uploads</span>
        </div>
        {assignments.length === 0 ? (
          <div className="p-6"><EmptyState icon={<FileText size={20} />} title="No assignments" description="Uploaded and shared assignments will appear here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {assignments.map((a) => (
              <div key={a.id} className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center text-sky-600 shrink-0">
                  <FileText size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100 truncate">{a.title}</p>
                  <p className="text-[11px] text-slate-400">{a.subject} · {a.uploadedBy} · {a.date} · {a.size}</p>
                </div>
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition shrink-0">
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ResourcesTab() {
  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Timetable</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {TIMETABLE.map((t) => (
            <div key={t.day} className="p-4 flex items-center gap-3">
              <CalendarDays size={16} className="text-slate-400 shrink-0" />
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{t.day}</p>
                <p className="text-[11px] text-slate-400">{t.slots}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Student Resources & Important Downloads</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {RESOURCES.map((r) => (
            <div key={r.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText size={16} className="text-slate-400" />
                <p className="text-[13px] text-slate-700 dark:text-slate-100">{r.title} <span className="text-slate-400 text-[11px]">· {r.type}</span></p>
              </div>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition">
                <Download size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function ProductivityPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-3">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Student Productivity" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "studyroom", label: "Study Room Booking", icon: <BookOpenCheck size={13} />, content: <StudyRoomTab /> },
            { id: "assignments", label: "Assignment Sharing", icon: <Upload size={13} />, content: <AssignmentsTab /> },
            { id: "resources", label: "Resources & Timetable", icon: <CalendarDays size={13} />, content: <ResourcesTab /> },
          ]}
        />
      )}
    </main>
  );
}
