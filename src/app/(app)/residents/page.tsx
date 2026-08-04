"use client";

import { useMemo, useState, useCallback } from "react";
import { UserCheck, PenTool, Truck, AlertCircle, Award, Clock, Plus, Pencil, Eye, X, Download, Star } from "lucide-react";
import { RESIDENTS, PROFILE_EXTRAS, type Resident, type ResidentStatus } from "@/lib/data/residents-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { useAuth } from "@/lib/auth/auth-context";
import ProfileField from "@/components/ui/ProfileField";


const statusStyle: Record<ResidentStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "On Leave": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Pending Fee": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const feeStyle: Record<Resident["feeStatus"], string> = {
  Paid: "text-emerald-600 dark:text-emerald-400",
  Partial: "text-amber-600 dark:text-amber-400",
  Due: "text-rose-600 dark:text-rose-400",
};

const initialResidentForm = {
  name: "", phone: "", email: "", room: "", guardian: "", guardianPhone: "",
  course: "", feeStatus: "Paid" as Resident["feeStatus"], status: "Active" as ResidentStatus, admittedOn: "",
};

const initialExtrasForm = {
  emergency: "", medical: "", bloodGroup: "", wallet: "",
  vehicleNumber: "", vehicleModel: "", vehicleColor: "", parkingSlot: "",
};

export default function ResidentsPage() {
  const { user } = useAuth();
  const [residentsList, setResidentsList] = useState(RESIDENTS);
  const [profileExtras, setProfileExtras] = useState(PROFILE_EXTRAS);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ResidentStatus | "All">("All");
  const [selectedId, setSelectedId] = useState(RESIDENTS[0].id);
  const [activeTab, setActiveTab] = useState<"profile" | "vehicle" | "signature" | "disciplinary" | "achievement" | "history">("profile");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [viewAgreementOpen, setViewAgreementOpen] = useState(false);
  const [editForm, setEditForm] = useState({ ...initialResidentForm });
  const [editExtras, setEditExtras] = useState({ ...initialExtrasForm });
  const [createForm, setCreateForm] = useState({ ...initialResidentForm });
  const [createExtras, setCreateExtras] = useState({ ...initialExtrasForm });
  const [achievements, setAchievements] = useState<{ award: string; year: string; category: string; notes: string }[]>([
    { award: "Intercollege Debate Winner", year: "2026", category: "Debate", notes: "Represented hostel team" },
  ]);
  const [newAchievement, setNewAchievement] = useState({ award: "", year: "", category: "", notes: "" });
  const [addAchievementOpen, setAddAchievementOpen] = useState(false);
  const canViewDirectory = user?.role === "super_admin" || user?.role === "hostel_admin";

  const residents = useMemo(() => residentsList.filter((resident) => {
    const matchesQuery = `${resident.name} ${resident.id} ${resident.room} ${resident.phone}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "All" || resident.status === filter);
  }), [filter, query, residentsList]);

  const handleEdit = useCallback((resident: Resident) => {
    setEditForm({
      name: resident.name, phone: resident.phone, email: resident.email, room: resident.room,
      guardian: resident.guardian, guardianPhone: resident.guardianPhone, course: resident.course,
      feeStatus: resident.feeStatus, status: resident.status, admittedOn: resident.admittedOn,
    });
    const extras = profileExtras[resident.id] || initialExtrasForm;
    setEditExtras({ ...extras });
    setEditModalOpen(true);
  }, [profileExtras]);

  const handleSaveEdit = useCallback(() => {
    setResidentsList(prev => prev.map(r =>
      r.id === selectedId ? { ...r, ...editForm } : r
    ));
    setProfileExtras(prev => ({
      ...prev,
      [selectedId]: { ...editExtras },
    }));
    setEditModalOpen(false);
  }, [selectedId, editForm, editExtras]);

  const handleCreate = useCallback(() => {
    const newId = `RST-${String(residentsList.length + 1001)}`;
    const newResident: Resident = {
      id: newId, ...createForm,
    };
    setResidentsList(prev => [...prev, newResident]);
    setProfileExtras(prev => ({
      ...prev,
      [newId]: { ...createExtras },
    }));
    setCreateForm({ ...initialResidentForm });
    setCreateExtras({ ...initialExtrasForm });
    setCreateModalOpen(false);
    setSelectedId(newId);
  }, [createForm, createExtras, residentsList.length]);

  if (!canViewDirectory) {
    return (
      <main className="flex-1 overflow-y-auto p-5">
        <WelcomeHeader subtitle="HostelCore · Residents" />
        <div className="card mt-5 p-8 text-center">
          <UserCheck size={24} className="mx-auto text-gold-dark" />
          <h2 className="mt-3 text-lg font-semibold text-slate-800 dark:text-white">Resident directory restricted</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">The complete resident directory is available to Super Admin and Admin users.</p>
        </div>
      </main>
    );
  }

  const activeResidents = residentsList.filter((resident) => resident.status === "Active").length;
  const feeDue = residentsList.filter((resident) => resident.feeStatus !== "Paid").length;
  const selectedResident = residentsList.find((resident) => resident.id === selectedId) ?? residentsList[0];
  const profileExtra = profileExtras[selectedResident.id] || initialExtrasForm;

  const tabs = [
    { id: "profile", label: "Profile", icon: <UserCheck size={16} /> },
    { id: "vehicle", label: "Vehicle Details", icon: <Truck size={16} /> },
    { id: "signature", label: "Digital Signature", icon: <PenTool size={16} /> },
    { id: "disciplinary", label: "Disciplinary", icon: <AlertCircle size={16} /> },
    { id: "achievement", label: "Achievements", icon: <Award size={16} /> },
    { id: "history", label: "History", icon: <Clock size={16} /> },
  ] as const;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Residents · Resident Directory" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<UserCheck size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Residents" value={String(residentsList.length)} delta="Directory" deltaTone="neutral" />
        <StatCard icon={<UserCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Residents" value={String(activeResidents)} delta="Currently staying" deltaTone="up" />
        <StatCard icon={<UserCheck size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Fee Follow-ups" value={String(feeDue)} delta="Needs review" deltaTone="down" />
      </div>

      {/* Selected Resident Profile Card - Top */}
      <section className="card p-5">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-navy-700/60">
          <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{selectedResident.name.split(" ").map((part) => part[0]).join("")}</span>
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedResident.name} ({selectedResident.id})</h2>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{selectedResident.course}</p>
          </div>
          <button
            onClick={() => handleEdit(selectedResident)}
            className="ml-auto flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-gold/10 hover:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-300 dark:hover:bg-navy-700"
          >
            <Pencil size={13} />
            Edit
          </button>
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle[selectedResident.status]}`}>{selectedResident.status}</span>
        </div>

        {/* Tabs Navigation */}
        <div className="mt-4 border-b border-slate-100 dark:border-navy-700/60">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 text-[12px] font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-gold text-gold dark:text-gold"
                    : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
          </div>

        {/* Tab Content */}
        <div className="mt-4">
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <ProfileField label="Academic details" value={selectedResident.course} />
              <ProfileField label="Room allocation" value={selectedResident.room} />
              <ProfileField label="Guardian record" value={`${selectedResident.guardian} · ${selectedResident.guardianPhone}`} />
              <ProfileField label="Emergency contact" value={profileExtra.emergency} />
              <ProfileField label="Medical record" value={`${profileExtra.medical} · Blood group ${profileExtra.bloodGroup}`} />
              <ProfileField label="Student wallet" value={profileExtra.wallet} />
              <ProfileField label="Admitted on" value={selectedResident.admittedOn} />
              <ProfileField label="Fee Status" value={selectedResident.feeStatus} />
              <ProfileField label="Contact" value={`${selectedResident.phone} · ${selectedResident.email}`} />
            </div>
          )}

          {activeTab === "vehicle" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ProfileField label="Vehicle number" value={profileExtra?.vehicleNumber ?? "Not registered"} />
              <ProfileField label="Model" value={profileExtra?.vehicleModel ?? "N/A"} />
              <ProfileField label="Color" value={profileExtra?.vehicleColor ?? "N/A"} />
              <ProfileField label="Parking slot" value={profileExtra?.parkingSlot ?? "Not assigned"} />
            </div>
          )}

          {activeTab === "signature" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ProfileField label="Signature status" value={"Uploaded"} />
                <ProfileField label="Signed on" value={"12 Jul 2026"} />
                <ProfileField label="Document" value={"Agreement.pdf"} />
                <ProfileField label="Verified by" value={"Admin"} />
              </div>
              <button
                onClick={() => setViewAgreementOpen(true)}
                className="flex items-center gap-2 rounded-lg border border-gold bg-gold/10 px-4 py-2 text-[12px] font-semibold text-gold-dark transition-colors hover:bg-gold/20 dark:text-gold"
              >
                <Eye size={15} />
                View Hostel Agreement
              </button>
            </div>
          )}

          {activeTab === "disciplinary" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ProfileField label="Incidents" value={"2"} />
              <ProfileField label="Last incident" value={"02 Jul 2026"} />
              <ProfileField label="Status" value={"Resolved"} />
              <ProfileField label="Notes" value={"Late return — warning issued"} />
            </div>
          )}

          {activeTab === "achievement" && (
            <div className="space-y-4">
              {achievements.length === 0 ? (
                <div className="rounded-lg border-2 border-dashed border-slate-200 p-6 text-center dark:border-navy-600">
                  <Award size={28} className="mx-auto text-slate-300" />
                  <p className="mt-2 text-[12px] text-slate-400">No achievements recorded yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {achievements.map((ach, idx) => (
                    <div key={idx} className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-navy-600 dark:bg-navy-800/60">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Star size={14} className="text-gold" />
                          <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{ach.award}</p>
                        </div>
                        <span className="inline-flex rounded-full bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold text-gold-dark dark:text-gold">{ach.year}</span>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                        <p className="text-slate-500"><span className="font-medium text-slate-600 dark:text-slate-300">Category:</span> {ach.category}</p>
                        <p className="text-slate-500"><span className="font-medium text-slate-600 dark:text-slate-300">Notes:</span> {ach.notes}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <button
                onClick={() => {
                  setNewAchievement({ award: "", year: "", category: "", notes: "" });
                  setAddAchievementOpen(true);
                }}
                className="flex items-center gap-1.5 rounded-lg border border-dashed border-gold bg-gold/5 px-3 py-2 text-[12px] font-semibold text-gold-dark transition-colors hover:bg-gold/10 dark:text-gold"
              >
                <Plus size={14} />
                Add Another Achievement
              </button>
            </div>
          )}

          {activeTab === "history" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ProfileField label="Admitted on" value={selectedResident.admittedOn} />
              <ProfileField label="Room history" value={"A-101 → B-204 → C-302"} />
              <ProfileField label="Fee status" value={selectedResident.feeStatus} />
              <ProfileField label="Medical record" value={profileExtra.medical} />
            </div>
          )}
        </div>
      </section>

      {/* Residents List */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Residents</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Click on a resident to view their complete profile above.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search residents" className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            </label>
            <select value={filter} onChange={(event) => setFilter(event.target.value as ResidentStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Pending Fee">Pending Fee</option>
            </select>
            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[12px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-700/30 dark:bg-emerald-900/20 dark:text-emerald-300"
            >
              <Plus size={14} />
              Create Resident
            </button>
          </div>
          </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Resident</th><th className="px-4 py-3 font-semibold">Contact</th><th className="px-4 py-3 font-semibold">Room</th><th className="px-4 py-3 font-semibold">Guardian</th><th className="px-4 py-3 font-semibold">Admitted</th><th className="px-4 py-3 font-semibold">Fees</th><th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {residents.map((resident) => (
                <tr key={resident.id} onClick={() => setSelectedId(resident.id)} className={`cursor-pointer text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 ${selectedResident.id === resident.id ? "bg-gold/10" : ""}`}>
                  <td className="px-4 py-3"><div className="flex items-center gap-2.5"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">{resident.name.split(" ").map((part) => part[0]).join("")}</span><div><p className="font-semibold text-slate-700 dark:text-slate-100">{resident.name}</p><p className="text-[11px] text-slate-400">{resident.id} · {resident.course}</p></div></div></td>
                  <td className="px-4 py-3"><p>{resident.phone}</p><p className="mt-0.5 text-[11px] text-slate-400">{resident.email}</p></td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{resident.room}</td>
                  <td className="px-4 py-3"><p>{resident.guardian}</p><p className="mt-0.5 text-[11px] text-slate-400">{resident.guardianPhone}</p></td>
                  <td className="px-4 py-3">{resident.admittedOn}</td>
                  <td className={`px-4 py-3 font-semibold ${feeStyle[resident.feeStatus]}`}>{resident.feeStatus}</td>
                  <td className="px-4 py-3"><span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle[resident.status]}`}>{resident.status}</span></td>
                </tr>
              ))}
              {!residents.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No residents match the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Edit Resident Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-navy-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
              <h3 className="text-[16px] font-semibold text-slate-800 dark:text-white">Edit Resident</h3>
              <button onClick={() => setEditModalOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Full Name</label>
                <input value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Phone</label>
                <input value={editForm.phone} onChange={e => setEditForm(f => ({ ...f, phone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Email</label>
                <input value={editForm.email} onChange={e => setEditForm(f => ({ ...f, email: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Room</label>
                <input value={editForm.room} onChange={e => setEditForm(f => ({ ...f, room: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Guardian</label>
                <input value={editForm.guardian} onChange={e => setEditForm(f => ({ ...f, guardian: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Guardian Phone</label>
                <input value={editForm.guardianPhone} onChange={e => setEditForm(f => ({ ...f, guardianPhone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Course</label>
                <input value={editForm.course} onChange={e => setEditForm(f => ({ ...f, course: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Admitted On</label>
                <input value={editForm.admittedOn} onChange={e => setEditForm(f => ({ ...f, admittedOn: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Fee Status</label>
                <select value={editForm.feeStatus} onChange={e => setEditForm(f => ({ ...f, feeStatus: e.target.value as Resident["feeStatus"] }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Paid">Paid</option>
                  <option value="Partial">Partial</option>
                  <option value="Due">Due</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Status</label>
                <select value={editForm.status} onChange={e => setEditForm(f => ({ ...f, status: e.target.value as ResidentStatus }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Pending Fee">Pending Fee</option>
                </select>
              </div>
            </div>
            {/* Extras Section */}
            <h4 className="mt-5 text-[13px] font-semibold text-slate-700 dark:text-slate-200">Additional Details</h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Contact</label>
                <input value={editExtras.emergency} onChange={e => setEditExtras(f => ({ ...f, emergency: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Medical</label>
                <input value={editExtras.medical} onChange={e => setEditExtras(f => ({ ...f, medical: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Blood Group</label>
                <input value={editExtras.bloodGroup} onChange={e => setEditExtras(f => ({ ...f, bloodGroup: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Wallet</label>
                <input value={editExtras.wallet} onChange={e => setEditExtras(f => ({ ...f, wallet: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Vehicle Number</label>
                <input value={editExtras.vehicleNumber} onChange={e => setEditExtras(f => ({ ...f, vehicleNumber: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Vehicle Model</label>
                <input value={editExtras.vehicleModel} onChange={e => setEditExtras(f => ({ ...f, vehicleModel: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Vehicle Color</label>
                <input value={editExtras.vehicleColor} onChange={e => setEditExtras(f => ({ ...f, vehicleColor: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parking Slot</label>
                <input value={editExtras.parkingSlot} onChange={e => setEditExtras(f => ({ ...f, parkingSlot: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setEditModalOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700">
                Cancel
              </button>
              <button onClick={handleSaveEdit} className="rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Resident Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-navy-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
              <h3 className="text-[16px] font-semibold text-slate-800 dark:text-white">Create New Resident</h3>
              <button onClick={() => setCreateModalOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Full Name</label>
                <input value={createForm.name} onChange={e => setCreateForm(f => ({ ...f, name: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Phone</label>
                <input value={createForm.phone} onChange={e => setCreateForm(f => ({ ...f, phone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Email</label>
                <input value={createForm.email} onChange={e => setCreateForm(f => ({ ...f, email: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Room</label>
                <input value={createForm.room} onChange={e => setCreateForm(f => ({ ...f, room: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Guardian</label>
                <input value={createForm.guardian} onChange={e => setCreateForm(f => ({ ...f, guardian: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Guardian Phone</label>
                <input value={createForm.guardianPhone} onChange={e => setCreateForm(f => ({ ...f, guardianPhone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Course</label>
                <input value={createForm.course} onChange={e => setCreateForm(f => ({ ...f, course: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Admitted On</label>
                <input value={createForm.admittedOn} onChange={e => setCreateForm(f => ({ ...f, admittedOn: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Fee Status</label>
                <select value={createForm.feeStatus} onChange={e => setCreateForm(f => ({ ...f, feeStatus: e.target.value as Resident["feeStatus"] }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Paid">Paid</option>
                  <option value="Partial">Partial</option>
                  <option value="Due">Due</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Status</label>
                <select value={createForm.status} onChange={e => setCreateForm(f => ({ ...f, status: e.target.value as ResidentStatus }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Pending Fee">Pending Fee</option>
                </select>
              </div>
            </div>
            {/* Extras Section */}
            <h4 className="mt-5 text-[13px] font-semibold text-slate-700 dark:text-slate-200">Additional Details</h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Contact</label>
                <input value={createExtras.emergency} onChange={e => setCreateExtras(f => ({ ...f, emergency: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Medical</label>
                <input value={createExtras.medical} onChange={e => setCreateExtras(f => ({ ...f, medical: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Blood Group</label>
                <input value={createExtras.bloodGroup} onChange={e => setCreateExtras(f => ({ ...f, bloodGroup: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Wallet</label>
                <input value={createExtras.wallet} onChange={e => setCreateExtras(f => ({ ...f, wallet: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Vehicle Number</label>
                <input value={createExtras.vehicleNumber} onChange={e => setCreateExtras(f => ({ ...f, vehicleNumber: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Vehicle Model</label>
                <input value={createExtras.vehicleModel} onChange={e => setCreateExtras(f => ({ ...f, vehicleModel: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Vehicle Color</label>
                <input value={createExtras.vehicleColor} onChange={e => setCreateExtras(f => ({ ...f, vehicleColor: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parking Slot</label>
                <input value={createExtras.parkingSlot} onChange={e => setCreateExtras(f => ({ ...f, parkingSlot: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setCreateModalOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700">
                Cancel
              </button>
              <button onClick={handleCreate} className="rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark">
                Create Resident
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Achievement Modal */}
      {addAchievementOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-navy-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
              <h3 className="text-[16px] font-semibold text-slate-800 dark:text-white">Add New Achievement</h3>
              <button onClick={() => setAddAchievementOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Award Title</label>
                <input value={newAchievement.award} onChange={e => setNewAchievement(a => ({ ...a, award: e.target.value }))} placeholder="e.g. Sports Championship" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Year</label>
                <input value={newAchievement.year} onChange={e => setNewAchievement(a => ({ ...a, year: e.target.value }))} placeholder="e.g. 2026" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Category</label>
                <input value={newAchievement.category} onChange={e => setNewAchievement(a => ({ ...a, category: e.target.value }))} placeholder="e.g. Sports, Academics, Debate" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Notes</label>
                <textarea value={newAchievement.notes} onChange={e => setNewAchievement(a => ({ ...a, notes: e.target.value }))} placeholder="Any additional details" rows={3} className="mt-1 w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setAddAchievementOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700">
                Cancel
              </button>
              <button
                onClick={() => {
                  if (newAchievement.award && newAchievement.year) {
                    setAchievements(prev => [...prev, newAchievement]);
                    setAddAchievementOpen(false);
                    setNewAchievement({ award: "", year: "", category: "", notes: "" });
                  }
                }}
                className="rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark"
              >
                Add Achievement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Agreement Modal */}
      {viewAgreementOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-navy-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
              <h3 className="text-[16px] font-semibold text-slate-800 dark:text-white">Hostel Agreement</h3>
              <button onClick={() => setViewAgreementOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-navy-600 dark:bg-navy-800/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Hostel Agreement Document</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Signed by {selectedResident.name}</p>
                  </div>
                  <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    Verified
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Document Name" value="Hostel_Agreement_2026.pdf" />
                <ProfileField label="Signed On" value="12 Jul 2026" />
                <ProfileField label="Verified By" value="Admin" />
                <ProfileField label="Status" value="Active" />
              </div>
              <div className="rounded-lg border-2 border-dashed border-slate-200 p-8 text-center dark:border-navy-600">
                <Eye size={32} className="mx-auto text-gold" />
                <p className="mt-2 text-[12px] font-medium text-slate-600 dark:text-slate-300">Agreement Preview</p>
                <p className="mt-1 text-[11px] text-slate-400">PDF document preview would appear here</p>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-navy-600 dark:bg-navy-800/60">
                <div className="flex items-center gap-3">
                  <Eye size={18} className="text-gold" />
                  <div>
                    <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">Hostel_Agreement_2026.pdf</p>
                    <p className="text-[10px] text-slate-400">1.2 MB · Uploaded 12 Jul 2026</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => window.open("/sample-agreement.pdf", "_blank")}
                    className="flex items-center gap-1 rounded-lg border border-gold bg-gold/10 px-3 py-1.5 text-[11px] font-semibold text-gold-dark transition-colors hover:bg-gold/20 dark:text-gold"
                  >
                    <Eye size={13} />
                    View
                  </button>
                  <button
                    onClick={() => {
                      const link = document.createElement("a");
                      link.href = "#";
                      link.download = `Hostel_Agreement_${selectedResident.id}.pdf`;
                      link.click();
                    }}
                    className="flex items-center gap-1 rounded-lg bg-gold px-3 py-1.5 text-[11px] font-semibold text-navy-950 transition-colors hover:bg-gold-dark"
                  >
                    <Download size={13} />
                    Download
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setViewAgreementOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
