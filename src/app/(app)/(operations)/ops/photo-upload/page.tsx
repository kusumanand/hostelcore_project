"use client";

import { useState, useEffect, useRef } from "react";
import {
  Camera, ImageIcon, Search, Plus, X, Trash2,
  Eye, Clock, FileText, Loader2,
  Download, Upload, Building2,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";

interface PhotoRecord {
  id: string;
  ticketId: string;
  title: string;
  category: string;
  uploadedOn: string;
  photoData: string;
  notes: string;
}

const CATEGORIES = [
  "Room Maintenance", "Electrical Issues", "Plumbing Issues", "Water Supply",
  "Wi-Fi & Internet", "Mess/Food", "Housekeeping", "Laundry", "Security",
  "Medical", "Noise Complaint", "Pest Control", "General Complaint",
];
const STORAGE_KEY = "hostelcore-photo-uploads";

function loadPhotos(): PhotoRecord[] {
  if (typeof window === "undefined") return [];
  try { const d = localStorage.getItem(STORAGE_KEY); return d ? JSON.parse(d) : []; } catch { return []; }
}
function savePhotos(p: PhotoRecord[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

function generateId(): string {
  return "PH-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
}

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export default function PhotoUploadPage() {
  const [photos, setPhotos] = useState<PhotoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showUpload, setShowUpload] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoRecord | null>(null);
  const [formTicketId, setFormTicketId] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState("General");
  const [formNotes, setFormNotes] = useState("");
  const [formPhotoData, setFormPhotoData] = useState<string | null>(null);
  const [formPhotoName, setFormPhotoName] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setPhotos(loadPhotos()); setLoading(false); }, []);
  useEffect(() => { if (!loading) savePhotos(photos); }, [photos, loading]);

  const filtered = photos.filter((p) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!p.title.toLowerCase().includes(q) && !p.ticketId.toLowerCase().includes(q) && !p.notes.toLowerCase().includes(q)) return false;
    }
    if (filterCategory !== "ALL" && p.category !== filterCategory) return false;
    return true;
  }).sort((a, b) => new Date(b.uploadedOn).getTime() - new Date(a.uploadedOn).getTime());

  const handleFileCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setFormPhotoData(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formPhotoData || !formTitle.trim()) return;
    setUploading(true);
    const newPhoto: PhotoRecord = {
      id: generateId(), ticketId: formTicketId.trim() || "N/A", title: formTitle.trim(),
      category: formCategory, uploadedOn: new Date().toISOString(), photoData: formPhotoData, notes: formNotes.trim(),
    };
    setPhotos((prev) => [newPhoto, ...prev]);
    resetForm(); setShowUpload(false); setUploading(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this photo?")) return;
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    if (selectedPhoto?.id === id) setSelectedPhoto(null);
  };

  const handleDownload = (photo: PhotoRecord) => {
    const a = document.createElement("a");
    a.href = photo.photoData;
    a.download = `${photo.title.replace(/\s+/g, "-")}.jpg`;
    a.click();
  };

  const resetForm = () => {
    setFormTicketId(""); setFormTitle(""); setFormCategory("General"); setFormNotes("");
    setFormPhotoData(null); setFormPhotoName("");
  };

  const totalPhotos = photos.length;
  const todayPhotos = photos.filter((p) => new Date(p.uploadedOn).toDateString() === new Date().toDateString()).length;
  const categoriesUsed = new Set(photos.map((p) => p.category)).size;

  if (selectedPhoto) {
    return (
      <main className="flex-1 overflow-y-auto p-5 space-y-5">
        <button onClick={() => setSelectedPhoto(null)} className="flex items-center gap-1.5 text-slate-500 text-[13px] hover:text-gold transition-all">{"\u2190"} Back to Gallery</button>
        <div className="card p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-[11px] font-mono text-slate-400 bg-slate-50 dark:bg-navy-700 px-2 py-0.5 rounded">{selectedPhoto.id}</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-300">{selectedPhoto.category}</span>
                {selectedPhoto.ticketId !== "N/A" && <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600">Ticket: {selectedPhoto.ticketId}</span>}
              </div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">{selectedPhoto.title}</h2>
              <p className="text-[12px] text-slate-400 mt-0.5">{fmtDate(selectedPhoto.uploadedOn)}</p>
            </div>
<div className="flex items-center gap-1.5">
              <button onClick={() => handleDownload(selectedPhoto)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-600 text-xs font-medium hover:bg-slate-50 dark:hover:bg-navy-700"><Download size={12} /> Download</button>
              <button onClick={() => handleDelete(selectedPhoto.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-500/20 text-red-600 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-500/10"><Trash2 size={12} /> Delete</button>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-navy-600">
            <img src={selectedPhoto.photoData} alt={selectedPhoto.title} className="w-full max-h-[500px] object-contain bg-slate-100 dark:bg-navy-900" />
          </div>
          {selectedPhoto.notes && (
            <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-navy-800/50">
              <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400 mb-1">Notes</p>
              <p className="text-[13px] text-slate-700 dark:text-slate-200">{selectedPhoto.notes}</p>
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore \u00b7 Operations \u00b7 Photo Upload" />

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2"><Camera size={22} className="text-gold" /> Photo Upload</h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Upload, view, and manage photo evidence for complaint tickets</p>
        </div>
        <button onClick={() => { resetForm(); setShowUpload(true); }} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 shadow-lg shadow-gold/20"><Plus size={16} /> Upload Photo</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ImageIcon size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Photos" value={String(totalPhotos)} delta="Evidence archive" deltaTone="neutral" />
        <StatCard icon={<Camera size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Uploaded Today" value={String(todayPhotos)} delta="New uploads" deltaTone={todayPhotos > 0 ? "up" : "neutral"} />
        <StatCard icon={<Building2 size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Categories" value={String(categoriesUsed)} delta="Unique types" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Latest Upload" value={photos.length > 0 ? new Date(photos[0]?.uploadedOn || "").toLocaleDateString() : "N/A"} delta="Recent activity" deltaTone="neutral" />
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search photos..." className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold" />
          </div>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50">
            <option value="ALL">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-navy-600 p-0.5">
            <button onClick={() => setViewMode("grid")} className={`px-2.5 py-1.5 rounded-md text-xs font-medium ${viewMode === "grid" ? "bg-gold/10 text-gold" : "text-slate-400 hover:text-slate-600"}`}><ImageIcon size={14} /></button>
            <button onClick={() => setViewMode("list")} className={`px-2.5 py-1.5 rounded-md text-xs font-medium ${viewMode === "list" ? "bg-gold/10 text-gold" : "text-slate-400 hover:text-slate-600"}`}><FileText size={14} /></button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Camera size={22} />}
          title="No photos found"
          description="No photos match the current filters. Upload a new photo to add visual evidence."
          action={<button onClick={() => { resetForm(); setShowUpload(true); }} className="mt-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 transition-all"><Plus size={14} className="inline mr-1" /> Upload Photo</button>}
        />
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((photo) => (
            <div key={photo.id} className="card overflow-hidden group cursor-pointer hover:shadow-md transition-all" onClick={() => setSelectedPhoto(photo)}>
              <div className="aspect-square bg-slate-100 dark:bg-navy-800 relative overflow-hidden">
                <img src={photo.photoData} alt={photo.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center">
                  <Eye size={24} className="text-white opacity-0 group-hover:opacity-100" />
                </div>
              </div>
              <div className="p-2.5">
                <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200 truncate">{photo.title}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{photo.category} | {fmtDate(photo.uploadedOn)}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((photo) => (
            <div key={photo.id} className="card p-3 flex items-center gap-3 hover:shadow-md transition-all cursor-pointer" onClick={() => setSelectedPhoto(photo)}>
              <div className="w-16 h-12 rounded-lg bg-slate-100 dark:bg-navy-800 overflow-hidden shrink-0">
                <img src={photo.photoData} alt={photo.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate">{photo.title}</p>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                  <span>{photo.category}</span>
                  {photo.ticketId !== "N/A" && <span>\u00b7 Ticket: {photo.ticketId}</span>}
                  <span>\u00b7 {fmtDate(photo.uploadedOn)}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={(e) => { e.stopPropagation(); handleDownload(photo); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-500 hover:bg-blue-50"><Download size={14} /></button>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(photo.id); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showUpload && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setShowUpload(false)}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white">Upload Photo</h3>
              <button onClick={() => setShowUpload(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700"><X size={16} /></button>
            </div>
            <form onSubmit={handleUpload} className="p-5 space-y-4">
              {formPhotoData ? (
                <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-navy-600">
                  <img src={formPhotoData} alt="Preview" className="w-full h-48 object-cover" />
                  <button type="button" onClick={() => { setFormPhotoData(null); setFormPhotoName(""); }} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-white"><X size={14} /></button>
                </div>
              ) : (
                <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full h-40 flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 dark:border-navy-500 text-slate-400 hover:border-gold hover:text-gold">
                  <Upload size={28} />
                  <span className="text-[13px] font-medium">Click to upload or capture photo</span>
                  <span className="text-[11px]">JPG, PNG, WEBP supported</span>
                </button>
              )}
              <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileCapture} className="hidden" />
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Title <span className="text-red-500">*</span></label>
                <input type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="e.g. AC control board" required className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Ticket ID (optional)</label>
                <input type="text" value={formTicketId} onChange={(e) => setFormTicketId(e.target.value)} placeholder="e.g. TKT-101" className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Category</label>
                <select value={formCategory} onChange={(e) => setFormCategory(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Notes</label>
                <textarea value={formNotes} onChange={(e) => setFormNotes(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none" placeholder="Optional notes..." />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowUpload(false)} className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-navy-600 text-sm font-medium hover:bg-slate-50 dark:hover:bg-navy-700">Cancel</button>
                <button type="submit" disabled={uploading || !formPhotoData || !formTitle.trim()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 disabled:opacity-50 shadow-lg shadow-gold/20">
                  {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </div>
</form>
          </div>
        </div>
      )}

<div className="text-center text-[12px] text-slate-400 pt-2 pb-1">{photos.length} total photos | Photo Upload Module</div>
    </main>
  );
}
