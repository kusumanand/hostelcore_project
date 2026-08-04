"use client";

import { useState, useEffect, useRef } from "react";
import {
  MessageSquareWarning,
  Plus,
  X,
  Search,
  Camera,
  Mic,
  MicOff,
  Trash2,
  AlertTriangle,
  AlertCircle,
  Info,
  ImageIcon,
  Clock,
  Send,
  Loader2,
  Filter,
  Eye,
  Edit3,
  RotateCcw,
  Lock,
  Unlock,
  GitMerge,
  UserCheck,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  Play,
  Wifi,
  Droplets,
  Zap,
  UtensilsCrossed,
  Sparkles,
  Shirt,
  Shield,
  Stethoscope,
  VolumeX,
  Bug,
  ArmchairIcon,
  Wrench,
  DollarSign,
  Users,
  EyeOff,
  Car,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────
type Priority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
type Status = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED" | "REOPENED";

interface Complaint {
  id: string;
  ticketId: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  status: Status;
  assignedDepartment: string;
  assignedStaff: string;
  photoData: string | null;
  voiceData: string | null;
  dueDate: string | null;
  resolutionDate: string | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Categories ──────────────────────────────────────────────────────
const CATEGORIES = [
  { label: "Room Maintenance", icon: "<Wrench/>" },
  { label: "Electrical Issues", icon: "<Zap/>" },
  { label: "Plumbing Issues", icon: "<Droplets/>" },
  { label: "Water Supply", icon: "<Droplets/>" },
  { label: "Wi-Fi & Internet", icon: "<Wifi/>" },
  { label: "Mess/Food", icon: "<UtensilsCrossed/>" },
  { label: "Housekeeping", icon: "<Sparkles/>" },
  { label: "Laundry", icon: "<Shirt/>" },
  { label: "Security", icon: "<Shield/>" },
  { label: "Medical", icon: "<Stethoscope/>" },
  { label: "Noise Complaint", icon: "<VolumeX/>" },
  { label: "Cleanliness", icon: "<Sparkles/>" },
  { label: "Pest Control", icon: "<Bug/>" },
  { label: "Furniture Damage", icon: "<ArmchairIcon/>" },
  { label: "Appliance Repair", icon: "<Wrench/>" },
  { label: "Fee & Billing", icon: "<DollarSign/>" },
  { label: "Staff Behavior", icon: "<Users/>" },
  { label: "Resident Behavior", icon: "<Users/>" },
  { label: "Visitor Issues", icon: "<EyeOff/>" },
  { label: "Parking", icon: "<Car/>" },
  { label: "General Complaint", icon: "<FileText/>" },
];

const DEPARTMENTS = [
  "Maintenance", "Electrical", "Plumbing", "IT Support", "Housekeeping",
  "Security", "Medical", "Mess/Food", "Administration", "Accounts",
];

const STAFF_NAMES = [
  "Rajesh Kumar", "Amit Sharma", "Priya Singh", "Vikram Patel",
  "Sneha Reddy", "Anil Verma", "Neha Gupta", "Sunil Joshi",
];

// ─── Priority Config ─────────────────────────────────────────────────
const priorityConfig: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  LOW: { label: "Low", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/20", icon: <Info size={14} /> },
  MEDIUM: { label: "Medium", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20", icon: <AlertCircle size={14} /> },
  HIGH: { label: "High", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20", icon: <AlertTriangle size={14} /> },
  CRITICAL: { label: "Critical", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20", icon: <AlertTriangle size={14} /> },
};

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  OPEN: { label: "Open", color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10" },
  IN_PROGRESS: { label: "In Progress", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  RESOLVED: { label: "Resolved", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
  CLOSED: { label: "Closed", color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-50 dark:bg-gray-500/10" },
  REOPENED: { label: "Reopened", color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-500/10" },
};

const priorityIcons: Record<Priority, React.ReactNode> = {
  LOW: <Info size={14} />,
  MEDIUM: <AlertCircle size={14} />,
  HIGH: <AlertTriangle size={14} />,
  CRITICAL: <AlertTriangle size={14} />,
};

// ─── LocalStorage ───────────────────────────────────────────────────
const STORAGE_KEY = "hostelcore-complaints";

function loadComplaints(): Complaint[] {
  if (typeof window === "undefined") return [];
  try { const d = localStorage.getItem(STORAGE_KEY); return d ? JSON.parse(d) : []; } catch { return []; }
}

function saveComplaints(c: Complaint[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
}

function generateTicketId(index: number): string {
  return `TKT-${String(index + 1).padStart(3, "0")}`;
}

function getCatIcon(label: string): React.ReactNode {
  const found = CATEGORIES.find((c) => c.label === label);
  if (!found) return <FileText size={14} />;
  const iconMap: Record<string, React.ReactNode> = {
    "<Wrench/>": <Wrench size={14} />,
    "<Zap/>": <Zap size={14} />,
    "<Droplets/>": <Droplets size={14} />,
    "<Wifi/>": <Wifi size={14} />,
    "<UtensilsCrossed/>": <UtensilsCrossed size={14} />,
    "<Sparkles/>": <Sparkles size={14} />,
    "<Shirt/>": <Shirt size={14} />,
    "<Shield/>": <Shield size={14} />,
    "<Stethoscope/>": <Stethoscope size={14} />,
    "<VolumeX/>": <VolumeX size={14} />,
    "<Bug/>": <Bug size={14} />,
    "<ArmchairIcon/>": <ArmchairIcon size={14} />,
    "<DollarSign/>": <DollarSign size={14} />,
    "<Users/>": <Users size={14} />,
    "<EyeOff/>": <EyeOff size={14} />,
    "<Car/>": <Car size={14} />,
    "<FileText/>": <FileText size={14} />,
  };
  return iconMap[found.icon] || <FileText size={14} />;
}

// ─── Main Page ───────────────────────────────────────────────────────
export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"list" | "create" | "view" | "edit">("list");
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "priority">("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [mergeMode, setMergeMode] = useState(false);
  const [mergeIds, setMergeIds] = useState<string[]>([]);

  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formCategory, setFormCategory] = useState("General Complaint");
  const [formPriority, setFormPriority] = useState<Priority>("MEDIUM");
  const [formDepartment, setFormDepartment] = useState("");
  const [formStaff, setFormStaff] = useState("");
  const [formDueDate, setFormDueDate] = useState("");
  const [formPhotoData, setFormPhotoData] = useState<string | null>(null);
  const [formPhotoName, setFormPhotoName] = useState("");
  const [formVoiceData, setFormVoiceData] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => { setComplaints(loadComplaints()); setLoading(false); }, []);
  useEffect(() => { if (!loading) saveComplaints(complaints); }, [complaints, loading]);

  const filteredComplaints = complaints
    .filter((c) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!c.title.toLowerCase().includes(q) && !c.ticketId.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q)) return false;
      }
      if (filterPriority !== "ALL" && c.priority !== filterPriority) return false;
      if (filterStatus !== "ALL" && c.status !== filterStatus) return false;
      if (filterCategory !== "ALL" && c.category !== filterCategory) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      const order = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
      return order[a.priority] - order[b.priority];
    });

  const openCount = complaints.filter((c) => c.status === "OPEN" || c.status === "REOPENED").length;
  const inProgressCount = complaints.filter((c) => c.status === "IN_PROGRESS").length;
  const resolvedCount = complaints.filter((c) => c.status === "RESOLVED").length;
  const criticalCount = complaints.filter((c) => c.priority === "CRITICAL" && c.status !== "CLOSED").length;

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setFormPhotoData(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream, { mimeType: "audio/webm" });
      mediaRecorderRef.current = mr;
      audioChunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) audioChunksRef.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onload = () => setFormVoiceData(reader.result as string);
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      setIsRecording(true);
      setRecordingDuration(0);
      recordingTimerRef.current = setInterval(() => setRecordingDuration((p) => p + 1), 1000);
    } catch { alert("Microphone access is required."); }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
    setIsRecording(false);
    if (recordingTimerRef.current) { clearInterval(recordingTimerRef.current); recordingTimerRef.current = null; }
  };

  useEffect(() => () => { if (recordingTimerRef.current) clearInterval(recordingTimerRef.current); }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) return;
    setSubmitting(true);
    const nc: Complaint = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      ticketId: generateTicketId(complaints.length),
      title: formTitle.trim(),
      description: formDescription.trim(),
      category: formCategory,
      priority: formPriority,
      status: "OPEN",
      assignedDepartment: formDepartment,
      assignedStaff: formStaff,
      photoData: formPhotoData,
      voiceData: formVoiceData,
      dueDate: formDueDate || null,
      resolutionDate: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setComplaints((prev) => [nc, ...prev]);
    resetForm();
    setView("list");
    setSubmitting(false);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;
    setSubmitting(true);
    setComplaints((prev) => prev.map((c) => c.id === selectedComplaint.id ? { ...c, title: formTitle.trim(), description: formDescription.trim(), category: formCategory, priority: formPriority, assignedDepartment: formDepartment, assignedStaff: formStaff, dueDate: formDueDate || null, photoData: formPhotoData, voiceData: formVoiceData, updatedAt: new Date().toISOString() } : c));
    resetForm();
    setView("list");
    setSubmitting(false);
  };

  const changeStatus = (id: string, status: Status) => {
    setComplaints((prev) => prev.map((c) => c.id === id ? { ...c, status, resolutionDate: status === "RESOLVED" ? new Date().toISOString() : status === "CLOSED" ? c.resolutionDate : null, updatedAt: new Date().toISOString() } : c));
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this ticket?")) return;
    setComplaints((prev) => prev.filter((c) => c.id !== id));
    if (selectedComplaint?.id === id) { setSelectedComplaint(null); setView("list"); }
  };

  const handleMerge = () => {
    if (mergeIds.length < 2) return;
    const toMerge = complaints.filter((c) => mergeIds.includes(c.id));
    const primary = toMerge[0];
    const mergedDesc = toMerge.map((c) => `[${c.ticketId}] ${c.title}: ${c.description}`).join("\n---\n");
    setComplaints((prev) => [{ ...primary, description: mergedDesc, title: `[Merged] ${primary.title}`, photoData: primary.photoData || toMerge.find((c) => c.photoData)?.photoData || null, voiceData: primary.voiceData || toMerge.find((c) => c.voiceData)?.voiceData || null, updatedAt: new Date().toISOString() }, ...prev.filter((c) => !mergeIds.includes(c.id))]);
    setMergeIds([]);
    setMergeMode(false);
  };

  const resetForm = () => {
    setFormTitle(""); setFormDescription(""); setFormCategory("General Complaint"); setFormPriority("MEDIUM");
    setFormDepartment(""); setFormStaff(""); setFormDueDate(""); setFormPhotoData(null); setFormPhotoName(""); setFormVoiceData(null); setSelectedComplaint(null);
  };

  const openView = (c: Complaint) => { setSelectedComplaint(c); setView("view"); };
  const openEdit = (c: Complaint) => {
    setSelectedComplaint(c);
    setFormTitle(c.title); setFormDescription(c.description); setFormCategory(c.category);
    setFormPriority(c.priority); setFormDepartment(c.assignedDepartment); setFormStaff(c.assignedStaff);
    setFormDueDate(c.dueDate ? c.dueDate.split("T")[0] : ""); setFormPhotoData(c.photoData); setFormPhotoName(""); setFormVoiceData(c.voiceData);
    setView("edit");
  };

  const formatDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const fmtDur = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  // ─── View Ticket ─────────────────────────────────────────────────
  if (view === "view" && selectedComplaint) {
    const sc = selectedComplaint;
    const pc = priorityConfig[sc.priority] || priorityConfig.MEDIUM;
    const stc = statusConfig[sc.status] || statusConfig.OPEN;
    const [showPhoto, setShowPhoto] = useState(false);
    return (
      <main className="flex-1 overflow-y-auto p-5 space-y-5">
        <button onClick={() => { setSelectedComplaint(null); setView("list"); }} className="flex items-center gap-1.5 text-slate-500 text-[13px] hover:text-gold transition-all">← Back to Tickets</button>
        <div className="card p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-500">{getCatIcon(sc.category)}</div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[12px] font-mono text-slate-400 bg-slate-50 dark:bg-navy-700 dark:text-slate-500 px-2 py-0.5 rounded">{sc.ticketId}</span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12px] font-medium border ${pc.bg} ${pc.color}`}>{pc.icon} {pc.label}</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium ${stc.bg} ${stc.color}`}>{stc.label}</span>
                </div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white mt-1">{sc.title}</h2>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={() => openEdit(sc)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-600 text-xs font-medium hover:bg-slate-50 dark:hover:bg-navy-700 transition-all"><Edit3 size={12} /> Edit</button>
              <button onClick={() => handleDelete(sc.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-500/20 text-red-600 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"><Trash2 size={12} /> Delete</button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {sc.status === "OPEN" && <button onClick={() => { changeStatus(sc.id, "IN_PROGRESS"); setSelectedComplaint({ ...sc, status: "IN_PROGRESS" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 text-xs font-medium border border-blue-200 dark:border-blue-500/20 hover:bg-blue-100 transition-all"><Play size={12} /> Start Progress</button>}
            {sc.status === "IN_PROGRESS" && <button onClick={() => { changeStatus(sc.id, "RESOLVED"); setSelectedComplaint({ ...sc, status: "RESOLVED" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-600 text-xs font-medium border border-green-200 dark:border-green-500/20 hover:bg-green-100 transition-all"><CheckCircle2 size={12} /> Resolve</button>}
            {sc.status === "RESOLVED" && <><button onClick={() => { changeStatus(sc.id, "CLOSED"); setSelectedComplaint({ ...sc, status: "CLOSED" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-500/10 text-gray-600 text-xs font-medium border border-gray-200 dark:border-gray-500/20 hover:bg-gray-100 transition-all"><Lock size={12} /> Close</button><button onClick={() => { changeStatus(sc.id, "REOPENED"); setSelectedComplaint({ ...sc, status: "REOPENED" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 text-xs font-medium border border-purple-200 dark:border-purple-500/20 hover:bg-purple-100 transition-all"><RotateCcw size={12} /> Reopen</button></>}
            {(sc.status === "CLOSED" || sc.status === "REOPENED") && <button onClick={() => { changeStatus(sc.id, "OPEN"); setSelectedComplaint({ ...sc, status: "OPEN" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-50 dark:bg-yellow-500/10 text-yellow-600 text-xs font-medium border border-yellow-200 dark:border-yellow-500/20 hover:bg-yellow-100 transition-all"><Unlock size={12} /> Reopen as Open</button>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <DetailField icon={<FileText size={14} />} label="Ticket ID" value={sc.ticketId} />
            <DetailField icon={<AlertCircle size={14} />} label="Category" value={sc.category} />
            <DetailField icon={<Building2 size={14} />} label="Department" value={sc.assignedDepartment || "Not assigned"} />
            <DetailField icon={<UserCheck size={14} />} label="Staff" value={sc.assignedStaff || "Not assigned"} />
            <DetailField icon={<Calendar size={14} />} label="Due Date" value={sc.dueDate ? formatDate(sc.dueDate) : "No due date"} />
            <DetailField icon={<Calendar size={14} />} label="Resolution Date" value={sc.resolutionDate ? formatDate(sc.resolutionDate) : "Not resolved yet"} />
            <DetailField icon={<Clock size={14} />} label="Created" value={formatDate(sc.createdAt)} />
            <DetailField icon={<Clock size={14} />} label="Updated" value={formatDate(sc.updatedAt)} />
          </div>
          <div>
            <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-2">Description</h4>
            <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{sc.description}</p>
          </div>
          {(sc.photoData || sc.voiceData) && (
            <div className="space-y-3">
              <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Attachments</h4>
              <div className="flex flex-wrap gap-3">
                {sc.photoData && <button onClick={() => setShowPhoto(!showPhoto)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-700 text-xs font-medium hover:bg-slate-100 transition-all"><ImageIcon size={14} /> {showPhoto ? "Hide Photo" : "View Photo"}</button>}
                {sc.voiceData && <audio src={sc.voiceData} controls className="h-9 max-w-[220px]" preload="none"><source src={sc.voiceData} type="audio/webm" /></audio>}
              </div>
              {showPhoto && sc.photoData && <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-navy-600"><img src={sc.photoData} alt="Complaint" className="w-full max-h-96 object-contain bg-slate-100 dark:bg-navy-900" /></div>}
            </div>
          )}
        </div>
      </main>
    );
  }

  // ─── Create/Edit Ticket ──────────────────────────────────────────
  if (view === "create" || view === "edit") {
    const isEdit = view === "edit";
    return (
      <main className="flex-1 overflow-y-auto p-5 space-y-5">
        <button onClick={() => { resetForm(); setView("list"); }} className="flex items-center gap-1.5 text-slate-500 text-[13px] hover:text-gold transition-all">← Back to Tickets</button>
        <div className="card p-6">
          <h2 className="text-[16px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
            {isEdit ? <Edit3 size={18} className="text-gold" /> : <Plus size={18} className="text-gold" />}
            {isEdit ? `Edit Ticket ${selectedComplaint?.ticketId}` : "Create New Ticket"}
          </h2>
          <form onSubmit={isEdit ? handleUpdate : handleCreate} className="mt-6 space-y-4">
            <div>
              <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Title <span className="text-red-500">*</span></label>
              <input type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="Brief title" required className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold" />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Description <span className="text-red-500">*</span></label>
              <textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} placeholder="Describe in detail" required rows={4} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold resize-none" />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5 max-h-40 overflow-y-auto p-2 rounded-lg border border-slate-200 dark:border-navy-600">
                {CATEGORIES.map((cat) => (
                  <button key={cat.label} type="button" onClick={() => setFormCategory(cat.label)} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-all ${formCategory === cat.label ? "bg-gold/10 border-gold text-gold" : "border-slate-200 dark:border-navy-600 text-slate-500 hover:border-slate-300"}`}>
                    {getCatIcon(cat.label)} {cat.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Priority</label>
              <div className="flex flex-wrap gap-2">
                {(["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const).map((p) => {
                  const cfg = priorityConfig[p];
                  return (
                    <button key={p} type="button" onClick={() => setFormPriority(p)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all ${formPriority === p ? cfg.bg + " ring-2 ring-offset-1" : "border-slate-200 dark:border-navy-600 text-slate-500 hover:border-slate-300"}`}>
                      {priorityIcons[p]} {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Department</label>
                <select value={formDepartment} onChange={(e) => setFormDepartment(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold">
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Staff</label>
                <select value={formStaff} onChange={(e) => setFormStaff(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold">
                  <option value="">Select staff</option>
                  {STAFF_NAMES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Due Date</label>
                <input type="date" value={formDueDate} onChange={(e) => setFormDueDate(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Photo</label>
                {formPhotoData ? (
                  <div className="relative rounded-lg overflow-hidden border border-slate-200 dark:border-navy-600">
                    <img src={formPhotoData} alt="Captured" className="w-full h-32 object-cover" />
                    <button type="button" onClick={() => { setFormPhotoData(null); setFormPhotoName(""); if (fileInputRef.current) fileInputRef.current.value = ""; }} className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/50 flex items-center justify-center text-white"><X size={12} /></button>
                  </div>
                ) : (
                  <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 dark:border-navy-500 text-slate-500 text-[12px] hover:border-gold hover:text-gold transition-all">
                    <Camera size={16} /> Take or Upload Photo
                  </button>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handlePhotoCapture} className="hidden" />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Voice</label>
                {formVoiceData ? (
                  <div className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 dark:border-navy-600">
                    <audio src={formVoiceData} controls className="flex-1 h-9" />
                    <button type="button" onClick={() => setFormVoiceData(null)} className="w-7 h-7 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-red-500"><Trash2 size={12} /></button>
                  </div>
                ) : (
                  <button type="button" onMouseDown={isRecording ? undefined : startRecording} onMouseUp={isRecording ? stopRecording : undefined} onMouseLeave={isRecording ? stopRecording : undefined} onTouchStart={isRecording ? undefined : startRecording} onTouchEnd={isRecording ? stopRecording : undefined} className={`w-full h-10 flex items-center justify-center gap-2 rounded-lg border text-[12px] font-medium transition-all ${isRecording ? "border-red-300 bg-red-50 text-red-600 animate-pulse" : "border-dashed border-slate-300 dark:border-navy-500 text-slate-500 hover:border-gold hover:text-gold"}`}>
                    {isRecording ? <><MicOff size={16} /> Recording {fmtDur(recordingDuration)} — Release</> : <><Mic size={16} /> Hold to Record</>}
                  </button>
                )}
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => { resetForm(); setView("list"); }} className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-navy-600 text-sm font-medium hover:bg-slate-50 dark:hover:bg-navy-700 transition-all">Cancel</button>
              <button type="submit" disabled={submitting || !formTitle.trim() || !formDescription.trim()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gold/20">
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {submitting ? "Saving..." : isEdit ? "Update Ticket" : "Submit Ticket"}
              </button>
            </div>
          </form>
        </div>
      </main>
    );
  }

  // ─── List View ────────────────────────────────────────────────────
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <MessageSquareWarning size={22} className="text-gold" />
            Complaints & Tickets
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Manage, track, and resolve resident complaints</p>
        </div>
        <div className="flex items-center gap-2">
          {mergeMode ? (
            <>
              <button onClick={handleMerge} disabled={mergeIds.length < 2} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 disabled:opacity-50 transition-all"><GitMerge size={14} /> Merge ({mergeIds.length})</button>
              <button onClick={() => { setMergeMode(false); setMergeIds([]); }} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-200 dark:bg-navy-700 text-xs font-semibold hover:bg-slate-300 transition-all"><X size={14} /> Cancel</button>
            </>
          ) : (
            <>
              <button onClick={() => setMergeMode(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-navy-700 transition-all"><GitMerge size={14} /> Merge</button>
              <button onClick={() => { resetForm(); setView("create"); }} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 shadow-lg shadow-gold/20 transition-all"><Plus size={16} /> Create Ticket</button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Open / Reopened" value={openCount} color="text-yellow-600" bg="bg-yellow-50 dark:bg-yellow-500/10" />
        <StatCard label="In Progress" value={inProgressCount} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-500/10" />
        <StatCard label="Resolved" value={resolvedCount} color="text-green-600" bg="bg-green-50 dark:bg-green-500/10" />
        <StatCard label="Critical" value={criticalCount} color="text-red-600" bg="bg-red-50 dark:bg-red-500/10" />
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search tickets..." className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold" />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1.5 px-3 h-9 rounded-lg border text-xs font-medium transition-all ${showFilters ? "bg-gold/10 border-gold text-gold" : "border-slate-200 dark:border-navy-600 text-slate-500 hover:bg-slate-50"}`}><Filter size={14} /> Filters</button>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-gold/50">
            <option value="newest">Newest</option><option value="oldest">Oldest</option><option value="priority">Priority</option>
          </select>
        </div>
        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50">
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical</option><option value="HIGH">High</option><option value="MEDIUM">Medium</option><option value="LOW">Low</option>
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50">
              <option value="ALL">All Statuses</option>
              <option value="OPEN">Open</option><option value="IN_PROGRESS">In Progress</option><option value="RESOLVED">Resolved</option><option value="CLOSED">Closed</option><option value="REOPENED">Reopened</option>
            </select>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50">
              <option value="ALL">All Categories</option>
              {CATEGORIES.map((c) => <option key={c.label} value={c.label}>{c.label}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="space-y-2">
        {loading ? (
          <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
        ) : filteredComplaints.length === 0 ? (
          <div className="card p-10 text-center">
            <MessageSquareWarning size={40} className="mx-auto text-slate-300 dark:text-navy-500 mb-3" />
            <p className="text-slate-500 text-[14px]">No tickets found.</p>
          </div>
        ) : (
          filteredComplaints.map((c) => {
            const pc = priorityConfig[c.priority] || priorityConfig.MEDIUM;
            const stc = statusConfig[c.status] || statusConfig.OPEN;
            return (
              <div key={c.id} className={`card p-4 hover:shadow-md transition-all cursor-pointer ${mergeIds.includes(c.id) ? "ring-2 ring-purple-400" : ""}`} onClick={mergeMode ? () => setMergeIds((prev) => prev.includes(c.id) ? prev.filter((x) => x !== c.id) : [...prev, c.id]) : () => openView(c)}>
                <div className="flex items-start gap-3">
                  {mergeMode && (
                    <div className={`w-5 h-5 rounded border-2 mt-0.5 flex items-center justify-center ${mergeIds.includes(c.id) ? "bg-purple-500 border-purple-500" : "border-slate-300 dark:border-navy-500"}`}>
                      {mergeIds.includes(c.id) && <CheckCircle2 size={14} className="text-white" />}
                    </div>
                  )}
                  <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0 text-slate-500">{getCatIcon(c.category)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-navy-700 px-1.5 py-0.5 rounded">{c.ticketId}</span>
                      <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white truncate">{c.title}</h3>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${pc.bg} ${pc.color}`}>{pc.icon} {pc.label}</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${stc.bg} ${stc.color}`}>{stc.label}</span>
                    </div>
                    <p className="text-[12px] text-slate-500 mt-1 line-clamp-1">{c.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400">
                      <span>{c.category}</span>
                      {c.assignedDepartment && <span>• {c.assignedDepartment}</span>}
                      {c.photoData && <span>• 📷</span>}
                      {c.voiceData && <span>• 🎤</span>}
                      <span>• {formatDate(c.createdAt)}</span>
                    </div>
                  </div>
                  {!mergeMode && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={(e) => { e.stopPropagation(); openView(c); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"><Eye size={14} /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleDelete(c.id); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"><Trash2 size={14} /></button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="text-center text-[12px] text-slate-400 pt-2 pb-1">{complaints.length} total ticket{complaints.length !== 1 ? "s" : ""} | Complaints Module</div>
    </main>
  );
}

function StatCard({ label, value, color, bg }: { label: string; value: number; color: string; bg: string }) {
  return (
    <div className={`card p-4 ${bg}`}>
      <p className="text-[12px] text-slate-500 dark:text-slate-400 font-medium">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}

function DetailField({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="mt-0.5 text-slate-400 dark:text-slate-500">{icon}</div>
      <div>
        <p className="text-[11px] text-slate-400 dark:text-slate-500">{label}</p>
        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{value}</p>
      </div>
    </div>
  );
}