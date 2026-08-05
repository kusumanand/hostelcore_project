"use client";

import { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  Calendar,
  User,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  Target,
  BarChart3,
  FileText,
  Eye,
  Plus,
  ChevronRight,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type TrainingStatus = "Scheduled" | "In Progress" | "Completed" | "Cancelled";
type EnrollmentStatus = "Enrolled" | "In Progress" | "Completed" | "Dropped";

interface TrainingProgram {
  id: string;
  title: string;
  description: string;
  trainer: string;
  mode: "Online" | "In-Person" | "Hybrid";
  startDate: string;
  endDate: string;
  duration: string;
  totalSeats: number;
  enrolledCount: number;
  status: TrainingStatus;
  department: string;
  skills: string[];
}

interface TrainingEnrollment {
  id: string;
  trainingId: string;
  staffId: string;
  staffName: string;
  role: string;
  department: string;
  enrolledOn: string;
  status: EnrollmentStatus;
  completionDate?: string;
  score?: number;
  feedback?: string;
}

const INITIAL_PROGRAMS: TrainingProgram[] = [
  { id: "TR-001", title: "Leadership & Management Skills", description: "Comprehensive training on leadership principles, team management, conflict resolution, and effective communication for managerial staff.", trainer: "Dr. Amit Khurana", mode: "In-Person", startDate: "10 Aug 2026", endDate: "14 Aug 2026", duration: "5 Days", totalSeats: 20, enrolledCount: 8, status: "Scheduled", department: "Administration", skills: ["Leadership", "Communication", "Team Management", "Conflict Resolution"] },
  { id: "TR-002", title: "Fire Safety & Emergency Response", description: "Hands-on training on fire safety protocols, emergency evacuation procedures, and first aid response for all staff members.", trainer: "Fire Safety Dept.", mode: "In-Person", startDate: "20 Jul 2026", endDate: "21 Jul 2026", duration: "2 Days", totalSeats: 30, enrolledCount: 30, status: "Completed", department: "All Departments", skills: ["Fire Safety", "First Aid", "Emergency Response"] },
  { id: "TR-003", title: "Hospitality & Guest Service Excellence", description: "Training on hospitality standards, guest handling, complaint management, and service excellence for front-line staff.", trainer: "Ms. Priya Mehta", mode: "In-Person", startDate: "05 Sep 2026", endDate: "06 Sep 2026", duration: "2 Days", totalSeats: 15, enrolledCount: 5, status: "Scheduled", department: "Operations", skills: ["Hospitality", "Guest Service", "Communication"] },
  { id: "TR-004", title: "Digital Tools & Hostel Management Software", description: "Training on using HostelCore software, digital attendance systems, complaint management tools, and reporting dashboards.", trainer: "IT Team", mode: "Online", startDate: "01 Aug 2026", endDate: "02 Aug 2026", duration: "2 Days", totalSeats: 50, enrolledCount: 12, status: "Scheduled", department: "All Departments", skills: ["Software Usage", "Digital Literacy", "Reporting"] },
  { id: "TR-005", title: "Food Safety & Hygiene Standards", description: "Mandatory training on food handling, hygiene standards, HACCP principles, and kitchen safety for mess and kitchen staff.", trainer: "Health Inspector", mode: "In-Person", startDate: "15 Jun 2026", endDate: "16 Jun 2026", duration: "2 Days", totalSeats: 10, enrolledCount: 10, status: "Completed", department: "Mess Operations", skills: ["Food Safety", "Hygiene", "HACCP"] },
  { id: "TR-006", title: "Customer Service & Complaint Handling", description: "Effective complaint handling, de-escalation techniques, and customer service best practices for support staff.", trainer: "Ms. Ananya Gupta", mode: "Online", startDate: "10 Sep 2026", endDate: "10 Sep 2026", duration: "1 Day", totalSeats: 25, enrolledCount: 3, status: "Scheduled", department: "Administration", skills: ["Customer Service", "Complaint Handling", "Communication"] },
];

const ENROLLMENTS: TrainingEnrollment[] = [
  { id: "EN-001", trainingId: "TR-001", staffId: "STF-2001", staffName: "Vikram Sharma", role: "Warden", department: "Administration", enrolledOn: "25 Jul 2026", status: "Enrolled" },
  { id: "EN-002", trainingId: "TR-001", staffId: "STF-2004", staffName: "Mohit Patel", role: "Maintenance", department: "Maintenance", enrolledOn: "26 Jul 2026", status: "Enrolled" },
  { id: "EN-003", trainingId: "TR-002", staffId: "STF-2002", staffName: "Rajesh Kumar", role: "Security Guard", department: "Security", enrolledOn: "15 Jul 2026", status: "Completed", completionDate: "21 Jul 2026", score: 92, feedback: "Excellent training, very practical" },
  { id: "EN-004", trainingId: "TR-002", staffId: "STF-2003", staffName: "Anjali Singh", role: "Housekeeping", department: "Operations", enrolledOn: "15 Jul 2026", status: "Completed", completionDate: "21 Jul 2026", score: 88, feedback: "Learned important safety skills" },
  { id: "EN-005", trainingId: "TR-002", staffId: "STF-2001", staffName: "Vikram Sharma", role: "Warden", department: "Administration", enrolledOn: "16 Jul 2026", status: "Completed", completionDate: "21 Jul 2026", score: 95, feedback: "Well organized training" },
  { id: "EN-006", trainingId: "TR-005", staffId: "STF-2006", staffName: "Deepak Singh", role: "Cook", department: "Mess Operations", enrolledOn: "10 Jun 2026", status: "Completed", completionDate: "16 Jun 2026", score: 90, feedback: "Very useful for kitchen work" },
  { id: "EN-007", trainingId: "TR-004", staffId: "STF-2005", staffName: "Priya Verma", role: "Support Staff", department: "Administration", enrolledOn: "28 Jul 2026", status: "Enrolled" },
  { id: "EN-008", trainingId: "TR-003", staffId: "STF-2003", staffName: "Anjali Singh", role: "Housekeeping", department: "Operations", enrolledOn: "28 Jul 2026", status: "Enrolled" },
];

const statusColors: Record<TrainingStatus, string> = {
  Scheduled: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Cancelled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const enrollmentColors: Record<EnrollmentStatus, string> = {
  Enrolled: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Dropped: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const modeColors: Record<string, string> = {
  Online: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  "In-Person": "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  Hybrid: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

export default function TrainingManagementPage() {
  const [activeTab, setActiveTab] = useState<"programs" | "enrollments">("programs");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TrainingStatus | "All">("All");
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [programs, setPrograms] = useState<TrainingProgram[]>(INITIAL_PROGRAMS);
  const [newProgram, setNewProgram] = useState({
    title: "", description: "", trainer: "", mode: "In-Person" as "Online" | "In-Person" | "Hybrid",
    startDate: "", endDate: "", duration: "", totalSeats: 30, department: "", skills: "",
  });

  const scheduledCount = programs.filter((t) => t.status === "Scheduled").length;
  const completedCount = programs.filter((t) => t.status === "Completed").length;
  const totalEnrolled = ENROLLMENTS.length;
  const completedTraining = ENROLLMENTS.filter((e) => e.status === "Completed").length;

  const filteredPrograms = useMemo(() => {
    return programs.filter((p) => {
      const matchesQuery = `${p.title} ${p.trainer} ${p.department} ${p.description}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || p.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter, programs]);

  const openDetail = (program: TrainingProgram) => {
    setSelectedProgram(program);
    setShowDetailModal(true);
  };

  const handleCreateProgram = () => {
    if (!newProgram.title || !newProgram.trainer || !newProgram.startDate) return;
    const newId = `TR-${String(programs.length + 1).padStart(3, "0")}`;
    const skillsArray = newProgram.skills.split(",").map(s => s.trim()).filter(Boolean);
    const program: TrainingProgram = {
      id: newId,
      title: newProgram.title,
      description: newProgram.description,
      trainer: newProgram.trainer,
      mode: newProgram.mode,
      startDate: newProgram.startDate,
      endDate: newProgram.endDate || newProgram.startDate,
      duration: newProgram.duration || "TBD",
      totalSeats: newProgram.totalSeats,
      enrolledCount: 0,
      status: "Scheduled",
      department: newProgram.department,
      skills: skillsArray.length > 0 ? skillsArray : ["General"],
    };
    setPrograms(prev => [...prev, program]);
    setShowCreateModal(false);
    setNewProgram({ title: "", description: "", trainer: "", mode: "In-Person", startDate: "", endDate: "", duration: "", totalSeats: 30, department: "", skills: "" });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore &middot; HR &middot; Training Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<BookOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Programs" value={String(programs.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<Calendar size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Scheduled" value={String(scheduledCount)} delta="Upcoming" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completedCount)} delta="Programs done" deltaTone="up" />
        <StatCard icon={<Award size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Staff Trained" value={String(completedTraining)} delta={`Of ${totalEnrolled} enrolled`} deltaTone="up" />
      </div>

      {/* Create Program Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create New Training Program</h3>
              <button onClick={() => setShowCreateModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Program Title</label>
                <input value={newProgram.title} onChange={e => setNewProgram({...newProgram, title: e.target.value})} placeholder="e.g. Advanced Leadership Training" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Trainer</label>
                  <input value={newProgram.trainer} onChange={e => setNewProgram({...newProgram, trainer: e.target.value})} placeholder="Trainer name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Mode</label>
                  <select value={newProgram.mode} onChange={e => setNewProgram({...newProgram, mode: e.target.value as any})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="In-Person">In-Person</option>
                    <option value="Online">Online</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Start Date</label>
                  <input type="date" value={newProgram.startDate} onChange={e => setNewProgram({...newProgram, startDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">End Date</label>
                  <input type="date" value={newProgram.endDate} onChange={e => setNewProgram({...newProgram, endDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Duration</label>
                  <input value={newProgram.duration} onChange={e => setNewProgram({...newProgram, duration: e.target.value})} placeholder="e.g. 3 Days" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Total Seats</label>
                  <input type="number" value={newProgram.totalSeats} onChange={e => setNewProgram({...newProgram, totalSeats: parseInt(e.target.value) || 30})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Department</label>
                  <input value={newProgram.department} onChange={e => setNewProgram({...newProgram, department: e.target.value})} placeholder="e.g. Administration" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Skills (comma separated)</label>
                  <input value={newProgram.skills} onChange={e => setNewProgram({...newProgram, skills: e.target.value})} placeholder="e.g. Leadership, Communication, Teamwork" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Description</label>
                  <textarea value={newProgram.description} onChange={e => setNewProgram({...newProgram, description: e.target.value})} placeholder="Program description..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" rows={3} />
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreateProgram} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> Create Program
                </button>
                <button onClick={() => setShowCreateModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-slate-100 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button onClick={() => setActiveTab("programs")} className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${activeTab === "programs" ? "border-gold text-gold dark:text-gold" : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"}`}>Training Programs</button>
          <button onClick={() => setActiveTab("enrollments")} className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${activeTab === "enrollments" ? "border-gold text-gold dark:text-gold" : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"}`}>Enrollments</button>
        </div>
      </div>

      {activeTab === "programs" && (
        <>
          <section className="card p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-gold" />
                <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Programs</span>
              </div>
              <label className="relative">
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search programs..." className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              </label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as TrainingStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                <option value="All">All Status</option>
                <option value="Scheduled">Scheduled</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <button onClick={() => setShowCreateModal(true)} className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
                <Plus size={16} /> New Program
              </button>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPrograms.map((program) => (
              <div key={program.id} className="card p-5 flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center text-navy-950"><BookOpen size={20} /></div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusColors[program.status]}`}>
                    {program.status === "Completed" ? <CheckCircle2 size={12} /> : program.status === "Scheduled" ? <Calendar size={12} /> : <Clock size={12} />}
                    {program.status}
                  </span>
                </div>
                <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-1">{program.title}</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">{program.description}</p>
                <div className="space-y-2 mb-4 flex-1">
                  <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><User size={14} className="text-slate-400" /><span>{program.trainer}</span></div>
                  <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><Calendar size={14} className="text-slate-400" /><span>{program.startDate} - {program.endDate}</span></div>
                  <div className="flex items-center gap-2 text-[12px] text-slate-600 dark:text-slate-300"><Award size={14} className="text-slate-400" /><span>{program.enrolledCount}/{program.totalSeats} enrolled</span></div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {program.skills.map((skill) => (
                    <span key={skill} className="inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300">{skill}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${modeColors[program.mode]}`}>{program.mode}</span>
                  <button onClick={() => openDetail(program)} className="ml-auto flex items-center gap-1 text-[12px] font-semibold text-gold-dark dark:text-gold hover:underline">View Details<ChevronRight size={14} /></button>
                </div>
              </div>
            ))}
            {!filteredPrograms.length && (
              <div className="col-span-full flex items-center justify-center py-10 text-slate-400"><span className="text-[13px]">No training programs match the selected filters.</span></div>
            )}
          </div>
        </>
      )}

      {activeTab === "enrollments" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Enrollments</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{ENROLLMENTS.length} enrollments across {programs.length} programs</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Employee</th>
                  <th className="px-4 py-3 font-semibold">Program</th>
                  <th className="px-4 py-3 font-semibold">Enrolled On</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {ENROLLMENTS.map((enrollment) => {
                  const program = programs.find((p) => p.id === enrollment.trainingId);
                  return (
                    <tr key={enrollment.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                            {enrollment.staffName.split(" ").map((p) => p[0]).join("")}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-700 dark:text-slate-100">{enrollment.staffName}</p>
                            <p className="text-[11px] text-slate-400">{enrollment.staffId} &middot; {enrollment.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-700 dark:text-slate-200">{program?.title ?? enrollment.trainingId}</p>
                        <p className="text-[11px] text-slate-400">{program?.department}</p>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{enrollment.enrolledOn}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${enrollmentColors[enrollment.status]}`}>
                          {enrollment.status === "Completed" ? <CheckCircle2 size={12} /> : enrollment.status === "Enrolled" ? <Clock size={12} /> : <XCircle size={12} />}
                          {enrollment.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {enrollment.score ? (
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-700 dark:text-slate-200">{enrollment.score}%</span>
                            <div className="w-12 h-1.5 bg-slate-200 dark:bg-navy-700 rounded-full overflow-hidden">
                              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${enrollment.score}%` }} />
                            </div>
                          </div>
                        ) : <span className="text-slate-400">&mdash;</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {showDetailModal && selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Training Program Details</h3>
              <button onClick={() => setShowDetailModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center text-navy-950"><BookOpen size={20} /></div>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedProgram.title}</h4>
                  <p className="text-[12px] text-slate-500">{selectedProgram.id}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedProgram.status]}`}>{selectedProgram.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Trainer" value={selectedProgram.trainer} />
                <ProfileField label="Mode" value={selectedProgram.mode} />
                <ProfileField label="Start Date" value={selectedProgram.startDate} />
                <ProfileField label="End Date" value={selectedProgram.endDate} />
                <ProfileField label="Duration" value={selectedProgram.duration} />
                <ProfileField label="Department" value={selectedProgram.department} />
                <ProfileField label="Capacity" value={`${selectedProgram.enrolledCount} / ${selectedProgram.totalSeats} enrolled`} />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Description</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{selectedProgram.description}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Skills Covered</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProgram.skills.map((skill) => (
                    <span key={skill} className="inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300">{skill}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Enrolled Staff</p>
                <div className="space-y-2">
                  {ENROLLMENTS.filter((e) => e.trainingId === selectedProgram.id).map((enrollment) => (
                    <div key={enrollment.id} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                        {enrollment.staffName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <span className="text-[12px] font-medium text-slate-700 dark:text-slate-200">{enrollment.staffName}</span>
                      <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${enrollmentColors[enrollment.status]}`}>{enrollment.status}</span>
                      {enrollment.score && <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">{enrollment.score}%</span>}
                    </div>
                  ))}
                  {ENROLLMENTS.filter((e) => e.trainingId === selectedProgram.id).length === 0 && <p className="text-[12px] text-slate-400 italic">No staff enrolled yet</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}