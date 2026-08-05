"use client";

import { useMemo, useState } from "react";
import {
  GraduationCap,
  BookOpen,
  PlayCircle,
  Users,
  FileText,
  Search,
  Filter,
  Play,
  BarChart3,
  Clock,
  Award,
  Plus,
  X,
  Monitor,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface Course {
  id: string;
  title: string;
  category: string;
  instructor: string;
  lessons: number;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  enrolled: number;
  progress: number;
}

const INITIAL_COURSES: Course[] = [
  { id: "CRS-01", title: "Data Structures & Algorithms", category: "Computer Science", instructor: "Dr. Meera Nair", lessons: 24, duration: "12 hrs", level: "Intermediate", enrolled: 145, progress: 65 },
  { id: "CRS-02", title: "Web Development Bootcamp", category: "Development", instructor: "Arjun Rao", lessons: 30, duration: "18 hrs", level: "Beginner", enrolled: 210, progress: 40 },
  { id: "CRS-03", title: "Machine Learning Fundamentals", category: "AI & ML", instructor: "Prof. S. Iyer", lessons: 18, duration: "10 hrs", level: "Advanced", enrolled: 98, progress: 25 },
  { id: "CRS-04", title: "Soft Skills & Communication", category: "Personal Growth", instructor: "Neha Gupta", lessons: 12, duration: "6 hrs", level: "Beginner", enrolled: 320, progress: 80 },
  { id: "CRS-05", title: "Digital Marketing Essentials", category: "Marketing", instructor: "Rahul Sharma", lessons: 15, duration: "8 hrs", level: "Intermediate", enrolled: 76, progress: 10 },
  { id: "CRS-06", title: "Advanced DBMS Concepts", category: "Computer Science", instructor: "Dr. Meera Nair", lessons: 20, duration: "11 hrs", level: "Advanced", enrolled: 54, progress: 0 },
];

const levelColors: Record<Course["level"], string> = {
  Beginner: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  Intermediate: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Advanced: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
};

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function LearningPortalPage() {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | Course["level"]>("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", category: "", instructor: "", level: "Beginner" as Course["level"] });

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesQuery =
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase()) ||
        c.instructor.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "All" || c.level === filter;
      return matchesQuery && matchesFilter;
    });
  }, [courses, query, filter]);

  const totalEnrolled = courses.reduce((s, c) => s + c.enrolled, 0);
  const totalLessons = courses.reduce((s, c) => s + c.lessons, 0);
  const avgProgress = Math.round(courses.reduce((s, c) => s + c.progress, 0) / courses.length);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newCourse: Course = {
      id: `CRS-${String(courses.length + 7).padStart(2, "0")}`,
      title: form.title,
      category: form.category || "General",
      instructor: form.instructor || "Staff",
      lessons: 0,
      duration: "TBD",
      level: form.level,
      enrolled: 0,
      progress: 0,
    };
    setCourses((prev) => [newCourse, ...prev]);
    setShowAdd(false);
    setForm({ title: "", category: "", instructor: "", level: "Beginner" });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Learning Portal · Courses & educational resources" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={<BookOpen size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Courses" value={String(courses.length)} delta="Active" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Enrolled Learners" value={String(totalEnrolled)} delta="All courses" deltaTone="up" />
        <StatCard icon={<PlayCircle size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Total Lessons" value={String(totalLessons)} delta="Available" deltaTone="neutral" />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Avg. Progress" value={`${avgProgress}%`} delta="Across courses" deltaTone="neutral" />
      </div>

      {/* Toolbar */}
      <div className="card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:w-auto">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses by title, category, or instructor..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={15} className="text-slate-400" />
          {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((f) => (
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
          <Plus size={15} />
          Add Course
        </button>
      </div>

      {/* Course grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full p-10 text-center text-sm text-slate-400">
            No courses match your search.
          </div>
        ) : (
          filtered.map((c) => (
            <div key={c.id} className="card p-5 flex flex-col hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-2">
                <div className="w-11 h-11 rounded-lg gold-gradient/10 flex items-center justify-center text-navy-950 dark:text-white shrink-0">
                  <GraduationCap size={20} />
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${levelColors[c.level]}`}>{c.level}</span>
              </div>
              <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mt-3">{c.title}</h3>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{c.category} · {c.instructor}</p>

              <div className="mt-3 space-y-1.5 text-[12px] text-slate-500 dark:text-slate-400">
                <p className="flex items-center gap-2"><FileText size={13} /> {c.lessons} lessons</p>
                <p className="flex items-center gap-2"><Clock size={13} /> {c.duration}</p>
                <p className="flex items-center gap-2"><Users size={13} /> {c.enrolled} enrolled</p>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="text-slate-500 dark:text-slate-400">Progress</span>
                  <span className="font-semibold text-gold-dark dark:text-gold">{c.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden">
                  <div className="h-full rounded-full gold-gradient" style={{ width: `${c.progress}%` }} />
                </div>
              </div>

              <button className="mt-4 flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-[12px] font-semibold text-gold-dark dark:text-gold border border-gold/40 hover:bg-gold/10 transition-colors">
                <Play size={13} />
                {c.progress > 0 ? "Continue Learning" : "Start Course"}
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Course Modal */}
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
              <Monitor size={16} className="text-gold" />
              Add New Course
            </h3>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 mb-5">
              Add a new course to the learning portal.
            </p>
            <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass}>Course Title</label>
                <input className={inputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. React for Beginners" required />
              </div>
              <div>
                <label className={labelClass}>Category</label>
                <input className={inputClass} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Development" />
              </div>
              <div>
                <label className={labelClass}>Instructor</label>
                <input className={inputClass} value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} placeholder="e.g. Dr. Smith" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Level</label>
                <select className={inputClass} value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as Course["level"] })}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div className="sm:col-span-2 flex items-center justify-end gap-3 mt-1">
                <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">
                  Add Course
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
        aria-label="Add course"
      >
        <Plus size={24} />
      </button>
    </main>
  );
}
