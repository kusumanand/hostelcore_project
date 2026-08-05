"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Phone,
  Mail,
  ShieldCheck,
  UserCheck,
  UserX,
  Clock3,
  ChevronLeft,
  ChevronRight,
  X,
  Save,
  Download,
  Upload,
  Plus,
  CheckCircle,
  AlertCircle,
  Ban,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

/* ======================================================
   TYPES
====================================================== */

interface Parent {
  id: number;
  parentId: string;
  name: string;
  student: string;
  relationship: "Father" | "Mother" | "Guardian";
  phone: string;
  email: string;
  hostel: string;
  room: string;
  status: "Active" | "Inactive";
  verified: boolean;
  lastLogin: string;
}

/* ======================================================
   DUMMY DATA
====================================================== */

const initialParents: Parent[] = [
  { id: 1, parentId: "PAR001", name: "Rajesh Sharma", student: "Aarav Sharma", relationship: "Father", phone: "9876543210", email: "rajesh@gmail.com", hostel: "Boys Hostel A", room: "A-101", status: "Active", verified: true, lastLogin: "Today" },
  { id: 2, parentId: "PAR002", name: "Priya Sharma", student: "Aarav Sharma", relationship: "Mother", phone: "9876543211", email: "priya@gmail.com", hostel: "Boys Hostel A", room: "A-101", status: "Active", verified: true, lastLogin: "Yesterday" },
  { id: 3, parentId: "PAR003", name: "Anil Gupta", student: "Ananya Gupta", relationship: "Father", phone: "9876543222", email: "anil@gmail.com", hostel: "Girls Hostel", room: "G-201", status: "Inactive", verified: false, lastLogin: "12 Jul" },
  { id: 4, parentId: "PAR004", name: "Sunita Gupta", student: "Ananya Gupta", relationship: "Mother", phone: "9876543233", email: "sunita@gmail.com", hostel: "Girls Hostel", room: "G-201", status: "Active", verified: true, lastLogin: "2 Days Ago" },
  { id: 5, parentId: "PAR005", name: "Rakesh Verma", student: "Neha Verma", relationship: "Guardian", phone: "9876543244", email: "rakesh@gmail.com", hostel: "Girls Hostel", room: "G-105", status: "Active", verified: true, lastLogin: "Today" },
  { id: 6, parentId: "PAR006", name: "Kavita Singh", student: "Rohan Singh", relationship: "Mother", phone: "9876543255", email: "kavita@gmail.com", hostel: "Boys Hostel B", room: "B-301", status: "Inactive", verified: false, lastLogin: "5 Days Ago" },
  { id: 7, parentId: "PAR007", name: "Amit Patel", student: "Priya Patel", relationship: "Father", phone: "9876543266", email: "amit@gmail.com", hostel: "Girls Hostel", room: "G-301", status: "Active", verified: true, lastLogin: "Today" },
  { id: 8, parentId: "PAR008", name: "Suresh Joshi", student: "Vikram Joshi", relationship: "Father", phone: "9876543277", email: "suresh@gmail.com", hostel: "Boys Hostel A", room: "A-205", status: "Active", verified: true, lastLogin: "Yesterday" },
];

/* ======================================================
   COMPONENT
====================================================== */

export default function ParentDirectoryPage() {
  const [parents, setParents] = useState(initialParents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [relationshipFilter, setRelationshipFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [selectedParent, setSelectedParent] = useState<Parent | null>(null);
  const [showView, setShowView] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  /* ======================================================
     FILTERS
  ====================================================== */

  const filteredParents = useMemo(() => {
    return parents.filter((parent) => {
      const matchesSearch = parent.name.toLowerCase().includes(search.toLowerCase()) || parent.student.toLowerCase().includes(search.toLowerCase()) || parent.parentId.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || parent.status === statusFilter;
      const matchesRelationship = relationshipFilter === "All" || parent.relationship === relationshipFilter;
      const matchesHostel = hostelFilter === "All" || parent.hostel === hostelFilter;
      return matchesSearch && matchesStatus && matchesRelationship && matchesHostel;
    });
  }, [parents, search, statusFilter, relationshipFilter, hostelFilter]);

  /* ======================================================
     PAGINATION
  ====================================================== */

  const totalPages = Math.ceil(filteredParents.length / rowsPerPage);
  const paginatedParents = filteredParents.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  /* ======================================================
     STATISTICS
  ====================================================== */

  const stats = [
    { label: "Total Parents", value: parents.length, icon: Users, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Verified", value: parents.filter((p) => p.verified).length, icon: ShieldCheck, color: "#059669", bg: "#E6F7EF" },
    { label: "Active", value: parents.filter((p) => p.status === "Active").length, icon: UserCheck, color: "#B6852A", bg: "#FBF1DD" },
    { label: "Inactive", value: parents.filter((p) => p.status === "Inactive").length, icon: Ban, color: "#E11D48", bg: "#FDE9ED" },
  ];

  /* ======================================================
     HANDLERS
  ====================================================== */

  const [addForm, setAddForm] = useState({ name: "", student: "", phone: "", email: "", relationship: "Father", status: "Active" });
  const [editForm, setEditForm] = useState<Parent | null>(null);

  const handleAddParent = () => {
    if (!addForm.name || !addForm.student) return;
    const newId = Math.max(...parents.map(p => p.id)) + 1;
    const newParent: Parent = {
      id: newId,
      parentId: `PAR${String(newId).padStart(3, "0")}`,
      name: addForm.name,
      student: addForm.student,
      relationship: addForm.relationship as "Father" | "Mother" | "Guardian",
      phone: addForm.phone,
      email: addForm.email,
      hostel: "—",
      room: "—",
      status: addForm.status as "Active" | "Inactive",
      verified: false,
      lastLogin: "Never",
    };
    setParents(prev => [newParent, ...prev]);
    setShowAdd(false);
    setAddForm({ name: "", student: "", phone: "", email: "", relationship: "Father", status: "Active" });
  };

  const handleEditParent = () => {
    if (!editForm) return;
    setParents(prev => prev.map(p => p.id === editForm.id ? editForm : p));
    setShowEdit(false);
    setEditForm(null);
  };

  const handleDeleteParent = () => {
    if (!selectedParent) return;
    setParents(prev => prev.filter(p => p.id !== selectedParent.id));
    setShowDelete(false);
    setSelectedParent(null);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Parent Directory" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      {/* Search & Filters */}
      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search parent, student or parent ID..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <select value={relationshipFilter} onChange={(e) => { setRelationshipFilter(e.target.value); setCurrentPage(1); }} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All</option>
            <option>Father</option>
            <option>Mother</option>
            <option>Guardian</option>
          </select>
          <select value={hostelFilter} onChange={(e) => { setHostelFilter(e.target.value); setCurrentPage(1); }} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All</option>
            <option>Boys Hostel A</option>
            <option>Boys Hostel B</option>
            <option>Girls Hostel</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button className="shrink-0 flex items-center gap-1.5 text-[12.5px] font-medium px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800">
            <Download size={14} /> Export
          </button>
          <button onClick={() => setShowAdd(true)} className="shrink-0 flex items-center gap-1.5 text-[12.5px] font-medium px-3 py-2 rounded-lg gold-gradient text-navy-950">
            <Plus size={14} /> Add Parent
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3 font-medium">Parent</th>
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Relationship</th>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Hostel</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Verified</th>
                <th className="px-4 py-3 font-medium">Last Login</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedParents.map((parent) => (
                <tr key={parent.id} className="border-b last:border-0 border-slate-50 dark:border-navy-800 hover:bg-slate-50/70 dark:hover:bg-navy-800/40 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                        {parent.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{parent.name}</p>
                        <p className="text-[11px] text-slate-400">{parent.parentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{parent.student}<br /><span className="text-[11px] text-slate-400">{parent.room}</span></td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{parent.relationship}</td>
                  <td className="px-4 py-3">
                    <div className="space-y-1 text-[13px] text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5"><Phone size={12} />{parent.phone}</div>
                      <div className="flex items-center gap-1.5"><Mail size={12} />{parent.email}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{parent.hostel}<br /><span className="text-[11px] text-slate-400">{parent.room}</span></td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${parent.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>{parent.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    {parent.verified ? (
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 whitespace-nowrap">Verified</span>
                    ) : (
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 whitespace-nowrap">Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{parent.lastLogin}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => { setSelectedParent(parent); setShowView(true); }} className="p-1.5 hover:bg-slate-100 rounded dark:hover:bg-navy-700" title="View">
                        <Eye size={14} className="text-slate-500" />
                      </button>
                      <button onClick={() => { setSelectedParent(parent); setEditForm({ ...parent }); setShowEdit(true); }} className="p-1.5 hover:bg-blue-50 rounded dark:hover:bg-blue-900/20" title="Edit">
                        <Edit size={14} className="text-blue-500" />
                      </button>
                      <button onClick={() => { setSelectedParent(parent); setShowDelete(true); }} className="p-1.5 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20" title="Delete">
                        <Trash2 size={14} className="text-rose-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedParents.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-10 text-center text-[13px] text-slate-400">No parents found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-[13px] text-slate-500">
          Showing <span className="font-semibold text-slate-700">{filteredParents.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1}</span> to{" "}
          <span className="font-semibold text-slate-700">{Math.min(currentPage * rowsPerPage, filteredParents.length)}</span> of{" "}
          <span className="font-semibold text-slate-700">{filteredParents.length}</span> parents
        </p>
        <div className="flex items-center gap-2">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} className="rounded-lg border border-slate-200 dark:border-navy-700 p-2 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-navy-800">
            <ChevronLeft size={16} className="text-slate-500" />
          </button>
          {Array.from({ length: totalPages }).map((_, index) => (
            <button key={index} onClick={() => setCurrentPage(index + 1)} className={`h-9 w-9 rounded-lg text-[13px] font-medium ${currentPage === index + 1 ? "gold-gradient text-navy-950" : "border border-slate-200 dark:border-navy-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-navy-800"}`}>
              {index + 1}
            </button>
          ))}
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} className="rounded-lg border border-slate-200 dark:border-navy-700 p-2 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-navy-800">
            <ChevronRight size={16} className="text-slate-500" />
          </button>
        </div>
      </div>

      {/* View Drawer */}
      {showView && selectedParent && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowView(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedParent.name}</p>
                <p className="text-[12px] text-slate-400">{selectedParent.parentId}</p>
              </div>
              <button onClick={() => setShowView(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center text-3xl font-bold text-navy-950">
                  {selectedParent.name.charAt(0)}
                </div>
              </div>
              <div className="space-y-3">
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parent Name</p><p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mt-1">{selectedParent.name}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Student</p><p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedParent.student}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Relationship</p><p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedParent.relationship}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Phone</p><p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedParent.phone}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Email</p><p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedParent.email}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Hostel</p><p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedParent.hostel}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Room</p><p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedParent.room}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Last Login</p><p className="text-[13px] text-slate-600 dark:text-slate-300 mt-1">{selectedParent.lastLogin}</p></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Parent Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add Parent</h3>
              <button onClick={() => setShowAdd(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Parent Name *" value={addForm.name} onChange={(e) => setAddForm({ ...addForm, name: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <input placeholder="Student Name *" value={addForm.student} onChange={(e) => setAddForm({ ...addForm, student: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <input placeholder="Phone" value={addForm.phone} onChange={(e) => setAddForm({ ...addForm, phone: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <input placeholder="Email" value={addForm.email} onChange={(e) => setAddForm({ ...addForm, email: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <select value={addForm.relationship} onChange={(e) => setAddForm({ ...addForm, relationship: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>Father</option>
                  <option>Mother</option>
                  <option>Guardian</option>
                </select>
                <select value={addForm.status} onChange={(e) => setAddForm({ ...addForm, status: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="mt-4 flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleAddParent} disabled={!addForm.name || !addForm.student} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-40">
                  <Save size={16} className="inline mr-1" /> Save Parent
                </button>
                <button onClick={() => setShowAdd(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Parent Modal */}
      {showEdit && editForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Edit Parent</h3>
              <button onClick={() => setShowEdit(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 gap-3">
                <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <input value={editForm.student} onChange={(e) => setEditForm({ ...editForm, student: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                <select value={editForm.relationship} onChange={(e) => setEditForm({ ...editForm, relationship: e.target.value as "Father" | "Mother" | "Guardian" })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>Father</option>
                  <option>Mother</option>
                  <option>Guardian</option>
                </select>
                <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value as "Active" | "Inactive" })} className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="mt-4 flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleEditParent} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Save size={16} className="inline mr-1" /> Update Parent
                </button>
                <button onClick={() => setShowEdit(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDelete && selectedParent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100">
                <Trash2 className="text-rose-600" size={28} />
              </div>
              <h3 className="mt-4 text-[16px] font-semibold text-slate-800 dark:text-white">Delete Parent</h3>
              <p className="mt-2 text-[13px] text-slate-500">Are you sure you want to delete <span className="font-semibold text-slate-700">{selectedParent.name}</span>?</p>
              <div className="mt-6 flex gap-3">
                <button onClick={handleDeleteParent} className="flex-1 bg-rose-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-700 transition">Delete</button>
                <button onClick={() => setShowDelete(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}