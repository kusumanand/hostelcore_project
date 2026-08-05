"use client";

import { useMemo, useState } from "react";
import {
  CalendarClock,
  CalendarPlus,
  Users,
  MapPin,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  Trophy,
  Plus,
  X,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HostelEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  type: "Cultural" | "Sports" | "Academic" | "Festival" | "Workshop";
  registrations: number;
  status: "Upcoming" | "Ongoing" | "Completed";
}

const INITIAL_EVENTS: HostelEvent[] = [
  { id: "EVT-01", title: "Annual Cultural Fest", date: "12 Aug 2026", time: "5:00 PM", venue: "Main Auditorium", type: "Cultural", registrations: 210, status: "Upcoming" },
  { id: "EVT-02", title: "Inter-Hostel Cricket Tournament", date: "15 Aug 2026", time: "9:00 AM", venue: "Sports Ground", type: "Sports", registrations: 120, status: "Upcoming" },
  { id: "EVT-03", title: "Placement & Career Workshop", date: "18 Aug 2026", time: "11:00 AM", venue: "Seminar Hall", type: "Workshop", registrations: 85, status: "Upcoming" },
  { id: "EVT-04", title: "Independence Day Celebration", date: "15 Aug 2026", time: "8:00 AM", venue: "Main Lawn", type: "Festival", registrations: 320, status: "Ongoing" },
  { id: "EVT-05", title: "Hackathon 2026", date: "22 Aug 2026", time: "10:00 AM", venue: "Computer Lab", type: "Academic", registrations: 64, status: "Upcoming" },
  { id: "EVT-06", title: "Freshers' Welcome Night", date: "05 Jul 2026", time: "7:00 PM", venue: "Main Auditorium", type: "Cultural", registrations: 180, status: "Completed" },
];

const typeColors: Record<HostelEvent["type"], string> = {
  Cultural: "bg-pink-500/15 text-pink-600 dark:text-pink-400",
  Sports: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  Academic: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  Festival: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Workshop: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
};

const statusColors: Record<HostelEvent["status"], string> = {
  Upcoming: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  Ongoing: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  Completed: "bg-slate-500/15 text-slate-500 dark:text-slate-400",
};

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function EventsPage() {
  const [events, setEvents] = useState<HostelEvent[]>(INITIAL_EVENTS);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "Upcoming" | "Ongoing" | "Completed">("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", date: "", time: "", venue: "", type: "Cultural" as HostelEvent["type"] });

  const filtered = useMemo(() => {
    return events.filter((e) => {
      const matchesQuery =
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.venue.toLowerCase().includes(query.toLowerCase()) ||
        e.type.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "All" || e.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [events, query, filter]);

  const upcoming = events.filter((e) => e.status === "Upcoming").length;
  const ongoing = events.filter((e) => e.status === "Ongoing").length;
  const completed = events.filter((e) => e.status === "Completed").length;
  const totalRegistrations = events.reduce((s, e) => s + e.registrations, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent: HostelEvent = {
      id: `EVT-${String(events.length + 7).padStart(2, "0")}`,
      title: form.title,
      date: form.date || "TBD",
      time: form.time || "TBD",
      venue: form.venue || "TBD",
      type: form.type,
      registrations: 0,
      status: "Upcoming",
    };
    setEvents((prev) => [newEvent, ...prev]);
    setShowAdd(false);
    setForm({ title: "", date: "", time: "", venue: "", type: "Cultural" });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Events · Activity calendar & registrations" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={<CalendarClock size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Upcoming Events" value={String(upcoming)} delta="Scheduled" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Ongoing" value={String(ongoing)} delta="Live now" deltaTone="up" />
        <StatCard icon={<Trophy size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Completed" value={String(completed)} delta="This term" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Total Registrations" value={String(totalRegistrations)} delta="All events" deltaTone="neutral" />
      </div>

      {/* Toolbar */}
      <div className="card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:w-auto">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events by title, venue, or type..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={15} className="text-slate-400" />
          {(["All", "Upcoming", "Ongoing", "Completed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${
                filter === f
                  ? "gold-gradient text-navy-950"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition shrink-0"
        >
          <CalendarPlus size={15} />
          Add Event
        </button>
      </div>

      {/* Event list */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full p-10 text-center text-sm text-slate-400">
            No events match your search.
          </div>
        ) : (
          filtered.map((e) => (
            <div key={e.id} className="card p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-2">
                <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center text-navy-950 dark:text-white shrink-0">
                  <CalendarClock size={18} />
                </div>
                <div className="flex gap-1.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${typeColors[e.type]}`}>{e.type}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusColors[e.status]}`}>{e.status}</span>
                </div>
              </div>
              <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mt-3">{e.title}</h3>
              <div className="mt-3 space-y-1.5 text-[12px] text-slate-500 dark:text-slate-400">
                <p className="flex items-center gap-2"><Clock size={13} /> {e.date} · {e.time}</p>
                <p className="flex items-center gap-2"><MapPin size={13} /> {e.venue}</p>
                <p className="flex items-center gap-2"><Users size={13} /> {e.registrations} registered</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Event Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto bg-navy-950/60 backdrop-blur-sm"
          onClick={() => setShowAdd(false)}
        >
          <div className="card w-full max-w-xl my-8 p-6 relative shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowAdd(false)}
              aria-label="Close"
              className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 transition-colors"
            >
              <X size={18} />
            </button>
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white pr-8 flex items-center gap-2">
              <CalendarPlus size={16} className="text-gold" />
              Add New Event
            </h3>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 mb-5">
              Create a new event for the activity calendar.
            </p>
            <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass}>Event Title</label>
                <input className={inputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Annual Sports Meet" required />
              </div>
              <div>
                <label className={labelClass}>Date</label>
                <input type="date" className={inputClass} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>
              <div>
                <label className={labelClass}>Time</label>
                <input type="time" className={inputClass} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
              </div>
              <div>
                <label className={labelClass}>Venue</label>
                <input className={inputClass} value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} placeholder="e.g. Main Auditorium" />
              </div>
              <div>
                <label className={labelClass}>Type</label>
                <select className={inputClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as HostelEvent["type"] })}>
                  <option>Cultural</option>
                  <option>Sports</option>
                  <option>Academic</option>
                  <option>Festival</option>
                  <option>Workshop</option>
                </select>
              </div>
              <div className="sm:col-span-2 flex items-center justify-end gap-3 mt-1">
                <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating add button for mobile */}
      <button
        onClick={() => setShowAdd(true)}
        className="fixed bottom-6 right-6 sm:hidden w-14 h-14 rounded-full gold-gradient text-navy-950 flex items-center justify-center shadow-lg"
        aria-label="Add event"
      >
        <Plus size={24} />
      </button>
    </main>
  );
}
