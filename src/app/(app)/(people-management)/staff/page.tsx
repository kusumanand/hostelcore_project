"use client";

import { useMemo, useState, useCallback } from "react";
import { Users, User, Clock, DollarSign, FileText, Award, AlertCircle, CheckCircle2, XCircle, Moon, Sun, AlertTriangle, Calendar, ChevronLeft, ChevronRight, Search, Plus, Pencil, X } from "lucide-react";
import { STAFF, STAFF_EXTRAS, type Staff, type EmploymentStatus } from "@/lib/data/staff-data";
import { ATTENDANCE_RECORDS, type AttendanceStatus } from "@/lib/data/attendance-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

const statusStyle: Record<EmploymentStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "On Leave": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Suspended: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Resigned: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const statusColors: Record<AttendanceStatus, string> = {
  Present: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Absent: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Half Day": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Leave: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Late: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
};

const statusIcons: Record<AttendanceStatus, React.ReactNode> = {
  Present: <CheckCircle2 size={14} />,
  Absent: <XCircle size={14} />,
  "Half Day": <Moon size={14} />,
  Leave: <Sun size={14} />,
  Late: <AlertTriangle size={14} />,
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

function formatDate(date: number, month: number, year: number) {
  const mmm = MONTHS[month - 1].slice(0, 3);
  const dd = String(date).padStart(2, "0");
  return `${dd} ${mmm} ${year}`;
}

const initialStaffForm = {
  name: "", email: "", phone: "", role: "Warden" as Staff["role"], department: "",
  joinDate: "", salary: "", shift: "", status: "Active" as EmploymentStatus,
  reportingTo: "", address: "", emergencyContact: "", emergencyPhone: "",
};

const initialStaffExtrasForm = {
  qualification: "", experience: "", bankAccount: "", aadhar: "",
  pfNumber: "", attendance: "", performance: "", lastReview: "",
};

export default function StaffPage() {
  const now = new Date();
  const [staffList, setStaffList] = useState(STAFF);
  const [staffExtras, setStaffExtras] = useState(STAFF_EXTRAS);
  const [query, setQuery] = useState("");
  const [filterRole, setFilterRole] = useState<string | "All">("All");
  const [selectedId, setSelectedId] = useState(STAFF[0].id);
  const [activeTab, setActiveTab] = useState<"profile" | "attendance" | "salary" | "documents" | "performance">("profile");
  const [attMonth, setAttMonth] = useState(now.getMonth() + 1);
  const [attYear, setAttYear] = useState(now.getFullYear());
  const [attQuery, setAttQuery] = useState("");
  const [attStatusFilter, setAttStatusFilter] = useState<AttendanceStatus | "All">("All");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({ ...initialStaffForm });
  const [editExtras, setEditExtras] = useState({ ...initialStaffExtrasForm });
  const [createForm, setCreateForm] = useState({ ...initialStaffForm });
  const [createExtras, setCreateExtras] = useState({ ...initialStaffExtrasForm });

  const filteredStaff = useMemo(() => {
    return staffList.filter((staff) => {
      const matchesQuery = `${staff.name} ${staff.id} ${staff.role} ${staff.email}`.toLowerCase().includes(query.toLowerCase());
      return matchesQuery && (filterRole === "All" || staff.role === filterRole);
    });
  }, [filterRole, query, staffList]);

  const handleEdit = useCallback((staff: Staff) => {
    setEditForm({
      name: staff.name, email: staff.email, phone: staff.phone, role: staff.role,
      department: staff.department, joinDate: staff.joinDate, salary: staff.salary,
      shift: staff.shift, status: staff.status, reportingTo: staff.reportingTo,
      address: staff.address, emergencyContact: staff.emergencyContact, emergencyPhone: staff.emergencyPhone,
    });
    const extras = staffExtras[staff.id] || initialStaffExtrasForm;
    setEditExtras({ ...extras });
    setEditModalOpen(true);
  }, [staffExtras]);

  const handleSaveEdit = useCallback(() => {
    setStaffList(prev => prev.map(s =>
      s.id === selectedId ? { ...s, ...editForm } : s
    ));
    setStaffExtras(prev => ({
      ...prev,
      [selectedId]: { ...editExtras },
    }));
    setEditModalOpen(false);
  }, [selectedId, editForm, editExtras]);

  const handleCreate = useCallback(() => {
    const newId = `STF-${String(staffList.length + 2001)}`;
    const newStaff: Staff = {
      id: newId, ...createForm,
    };
    setStaffList(prev => [...prev, newStaff]);
    setStaffExtras(prev => ({
      ...prev,
      [newId]: { ...createExtras },
    }));
    setCreateForm({ ...initialStaffForm });
    setCreateExtras({ ...initialStaffExtrasForm });
    setCreateModalOpen(false);
    setSelectedId(newId);
  }, [createForm, createExtras, staffList.length]);

  const activeStaff = staffList.filter((s) => s.status === "Active").length;
  const onLeave = staffList.filter((s) => s.status === "On Leave").length;
  const selectedStaff = staffList.find((s) => s.id === selectedId) ?? staffList[0];
  const staffExtra = staffExtras[selectedStaff.id] || initialStaffExtrasForm;

  const roles = Array.from(new Set(staffList.map((s) => s.role))) as string[];

  const tabs = [
    { id: "profile", label: "Profile", icon: <User size={16} /> },
    { id: "attendance", label: "Attendance", icon: <Clock size={16} /> },
    { id: "salary", label: "Salary", icon: <DollarSign size={16} /> },
    { id: "documents", label: "Documents", icon: <FileText size={16} /> },
    { id: "performance", label: "Performance", icon: <Award size={16} /> },
  ] as const;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Staff Directory" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Staff" value={String(staffList.length)} delta="All employees" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Staff" value={String(activeStaff)} delta="Currently working" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="On Leave" value={String(onLeave)} delta="Temporary absence" deltaTone="down" />
      </div>

      {/* Selected Staff Profile Card - Top */}
      <section className="card p-5">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-navy-700/60">
          <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{selectedStaff.name.split(" ").map((part) => part[0]).join("")}</span>
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedStaff.name} ({selectedStaff.id})</h2>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{selectedStaff.role} · {selectedStaff.department}</p>
          </div>
          <button
            onClick={() => handleEdit(selectedStaff)}
            className="ml-auto flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-gold/10 hover:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-300 dark:hover:bg-navy-700"
          >
            <Pencil size={13} />
            Edit
          </button>
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle[selectedStaff.status]}`}>{selectedStaff.status}</span>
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
              <ProfileField label="Email" value={selectedStaff.email} />
              <ProfileField label="Phone" value={selectedStaff.phone} />
              <ProfileField label="Role" value={selectedStaff.role} />
              <ProfileField label="Department" value={selectedStaff.department} />
              <ProfileField label="Join Date" value={selectedStaff.joinDate} />
              <ProfileField label="Reporting To" value={selectedStaff.reportingTo} />
              <ProfileField label="Address" value={selectedStaff.address} />
              <ProfileField label="Emergency Contact" value={`${selectedStaff.emergencyContact} · ${selectedStaff.emergencyPhone}`} />
              <ProfileField label="Current Shift" value={selectedStaff.shift} />
            </div>
          )}

          {activeTab === "attendance" && (
            <div className="space-y-4">
              {/* Attendance Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-navy-700/60 dark:bg-navy-800/50">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Present</p>
                  <p className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    {ATTENDANCE_RECORDS.filter(r => r.staffId === selectedStaff.id && r.status === "Present").length}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-navy-700/60 dark:bg-navy-800/50">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Half Days</p>
                  <p className="mt-1 text-lg font-bold text-amber-600 dark:text-amber-400">
                    {ATTENDANCE_RECORDS.filter(r => r.staffId === selectedStaff.id && r.status === "Half Day").length}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-navy-700/60 dark:bg-navy-800/50">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Leaves</p>
                  <p className="mt-1 text-lg font-bold text-blue-600 dark:text-blue-400">
                    {ATTENDANCE_RECORDS.filter(r => r.staffId === selectedStaff.id && r.status === "Leave").length}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-navy-700/60 dark:bg-navy-800/50">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Late</p>
                  <p className="mt-1 text-lg font-bold text-orange-600 dark:text-orange-400">
                    {ATTENDANCE_RECORDS.filter(r => r.staffId === selectedStaff.id && r.status === "Late").length}
                  </p>
                </div>
              </div>

              {/* Monthly Record Filter */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-gold" />
                  <span className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">Monthly Records</span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={attYear}
                    onChange={(e) => setAttYear(Number(e.target.value))}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  >
                    {Array.from({ length: 5 }, (_, i) => {
                      const y = now.getFullYear() - 2 + i;
                      return <option key={y} value={y}>{y}</option>;
                    })}
                  </select>
                  <select
                    value={attMonth}
                    onChange={(e) => setAttMonth(Number(e.target.value))}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  >
                    {MONTHS.map((name, idx) => (
                      <option key={idx + 1} value={idx + 1}>{name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2 sm:ml-auto">
                  <label className="relative">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      value={attQuery}
                      onChange={(e) => setAttQuery(e.target.value)}
                      placeholder="Search records..."
                      className="w-40 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 pl-7 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                    />
                  </label>
                  <select
                    value={attStatusFilter}
                    onChange={(e) => setAttStatusFilter(e.target.value as AttendanceStatus | "All")}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  >
                    <option value="All">All</option>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Half Day">Half Day</option>
                    <option value="Leave">Leave</option>
                    <option value="Late">Late</option>
                  </select>
                </div>
              </div>

              {/* Attendance Records Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-navy-700/60">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="bg-slate-50 dark:bg-navy-800/70">
                    <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      <th className="px-3 py-2.5 font-semibold">Date</th>
                      <th className="px-3 py-2.5 font-semibold">Check In</th>
                      <th className="px-3 py-2.5 font-semibold">Check Out</th>
                      <th className="px-3 py-2.5 font-semibold">Hours</th>
                      <th className="px-3 py-2.5 font-semibold">Status</th>
                      <th className="px-3 py-2.5 font-semibold">Remarks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                    {ATTENDANCE_RECORDS.filter(r => r.staffId === selectedStaff.id).filter(r => {
                      const matchesQuery = `${r.date} ${r.status} ${r.remarks}`.toLowerCase().includes(attQuery.toLowerCase());
                      return matchesQuery && (attStatusFilter === "All" || r.status === attStatusFilter);
                    }).map((record) => (
                      <tr key={record.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                        <td className="px-3 py-2.5 font-medium text-slate-700 dark:text-slate-200">{record.date}</td>
                        <td className="px-3 py-2.5">{record.checkIn === "-" ? <span className="text-slate-400">--:--</span> : record.checkIn}</td>
                        <td className="px-3 py-2.5">{record.checkOut === "-" ? <span className="text-slate-400">--:--</span> : record.checkOut}</td>
                        <td className="px-3 py-2.5">{record.hours}</td>
                        <td className="px-3 py-2.5">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[record.status]}`}>
                            {statusIcons[record.status]}
                            {record.status}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 text-slate-500 dark:text-slate-400 max-w-[180px] truncate">{record.remarks}</td>
                      </tr>
                    ))}
                    {ATTENDANCE_RECORDS.filter(r => r.staffId === selectedStaff.id).length === 0 && (
                      <tr><td colSpan={6} className="px-3 py-8 text-center text-sm text-slate-400">No attendance records found for this staff member.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Absence Summary - Half Days & Leaves */}
              {(() => {
                const absences = ATTENDANCE_RECORDS.filter(r => r.staffId === selectedStaff.id && (r.status === "Half Day" || r.status === "Leave"));
                if (!absences.length) return null;
                return (
                  <div>
                    <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-2">Half Days & Leaves Summary</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {absences.map((record) => (
                        <div key={record.id} className={`rounded-lg border p-3 ${
                          record.status === "Half Day"
                            ? "border-amber-200 bg-amber-50/50 dark:border-amber-700/30 dark:bg-amber-900/10"
                            : "border-blue-200 bg-blue-50/50 dark:border-blue-700/30 dark:bg-blue-900/10"
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[record.status]}`}>
                                {statusIcons[record.status]}
                                {record.status}
                              </span>
                              <span className="text-[12px] text-slate-500">{record.date}</span>
                            </div>
                          </div>
                          <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{record.remarks}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {activeTab === "salary" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ProfileField label="Monthly Salary" value={selectedStaff.salary} />
              <ProfileField label="Bank Account" value={staffExtra.bankAccount} />
              <ProfileField label="PF Number" value={staffExtra.pfNumber} />
              <ProfileField label="Last Salary Date" value="01 Jul 2026" />
              <ProfileField label="Salary Status" value="Paid" />
              <ProfileField label="Pending Advances" value="₹0" />
            </div>
          )}

          {activeTab === "documents" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ProfileField label="Qualification" value={staffExtra.qualification} />
              <ProfileField label="Experience" value={staffExtra.experience} />
              <ProfileField label="Aadhar Number" value={staffExtra.aadhar} />
              <ProfileField label="ID Proof" value="Aadhar" />
              <ProfileField label="Address Proof" value="Utility Bill" />
              <ProfileField label="Documents Verified" value="Yes · 18 Jul 2026" />
            </div>
          )}

          {activeTab === "performance" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ProfileField label="Performance Rating" value={staffExtra.performance} />
              <ProfileField label="Attendance Rate" value={staffExtra.attendance} />
              <ProfileField label="Last Review Date" value={staffExtra.lastReview} />
              <ProfileField label="Next Review Due" value="10 Oct 2026" />
              <ProfileField label="Disciplinary Actions" value="None" />
              <ProfileField label="Skills" value={`${selectedStaff.role} Management, Communication`} />
            </div>
          )}
        </div>
      </section>

      {/* Staff List */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Staff Members</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Click on a staff member to view their complete profile above.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search staff..."
                className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              />
            </label>
            <select
              value={filterRole}
              onChange={(event) => setFilterRole(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[12px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-700/30 dark:bg-emerald-900/20 dark:text-emerald-300"
            >
              <Plus size={14} />
              Create Employee
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Staff</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Contact</th>
                <th className="px-4 py-3 font-semibold">Shift</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Join Date</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredStaff.map((staff) => (
                <tr
                  key={staff.id}
                  onClick={() => setSelectedId(staff.id)}
                  className={`cursor-pointer text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 ${selectedStaff.id === staff.id ? "bg-gold/10" : ""}`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {staff.name.split(" ").map((part) => part[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{staff.name}</p>
                        <p className="text-[11px] text-slate-400">{staff.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                      {staff.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p>{staff.phone}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{staff.email}</p>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{staff.shift}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{staff.department}</td>
                  <td className="px-4 py-3">{staff.joinDate}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle[staff.status]}`}>{staff.status}</span>
                  </td>
                </tr>
              ))}
              {!filteredStaff.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No staff members match the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Edit Employee Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-navy-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
              <h3 className="text-[16px] font-semibold text-slate-800 dark:text-white">Edit Employee</h3>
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
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Email</label>
                <input value={editForm.email} onChange={e => setEditForm(f => ({ ...f, email: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Phone</label>
                <input value={editForm.phone} onChange={e => setEditForm(f => ({ ...f, phone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Role</label>
                <select value={editForm.role} onChange={e => setEditForm(f => ({ ...f, role: e.target.value as Staff["role"] }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Warden">Warden</option>
                  <option value="Security Guard">Security Guard</option>
                  <option value="Housekeeping">Housekeeping</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Support Staff">Support Staff</option>
                  <option value="Cook">Cook</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Department</label>
                <input value={editForm.department} onChange={e => setEditForm(f => ({ ...f, department: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Join Date</label>
                <input value={editForm.joinDate} onChange={e => setEditForm(f => ({ ...f, joinDate: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Salary</label>
                <input value={editForm.salary} onChange={e => setEditForm(f => ({ ...f, salary: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Shift</label>
                <input value={editForm.shift} onChange={e => setEditForm(f => ({ ...f, shift: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Status</label>
                <select value={editForm.status} onChange={e => setEditForm(f => ({ ...f, status: e.target.value as EmploymentStatus }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Suspended">Suspended</option>
                  <option value="Resigned">Resigned</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Reporting To</label>
                <input value={editForm.reportingTo} onChange={e => setEditForm(f => ({ ...f, reportingTo: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Address</label>
                <input value={editForm.address} onChange={e => setEditForm(f => ({ ...f, address: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Contact</label>
                <input value={editForm.emergencyContact} onChange={e => setEditForm(f => ({ ...f, emergencyContact: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Phone</label>
                <input value={editForm.emergencyPhone} onChange={e => setEditForm(f => ({ ...f, emergencyPhone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
            </div>
            <h4 className="mt-5 text-[13px] font-semibold text-slate-700 dark:text-slate-200">Additional Details</h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Qualification</label>
                <input value={editExtras.qualification} onChange={e => setEditExtras(f => ({ ...f, qualification: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Experience</label>
                <input value={editExtras.experience} onChange={e => setEditExtras(f => ({ ...f, experience: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Bank Account</label>
                <input value={editExtras.bankAccount} onChange={e => setEditExtras(f => ({ ...f, bankAccount: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Aadhar</label>
                <input value={editExtras.aadhar} onChange={e => setEditExtras(f => ({ ...f, aadhar: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">PF Number</label>
                <input value={editExtras.pfNumber} onChange={e => setEditExtras(f => ({ ...f, pfNumber: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Attendance %</label>
                <input value={editExtras.attendance} onChange={e => setEditExtras(f => ({ ...f, attendance: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Performance</label>
                <input value={editExtras.performance} onChange={e => setEditExtras(f => ({ ...f, performance: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Last Review</label>
                <input value={editExtras.lastReview} onChange={e => setEditExtras(f => ({ ...f, lastReview: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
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

      {/* Create Employee Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-navy-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
              <h3 className="text-[16px] font-semibold text-slate-800 dark:text-white">Create New Employee</h3>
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
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Email</label>
                <input value={createForm.email} onChange={e => setCreateForm(f => ({ ...f, email: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Phone</label>
                <input value={createForm.phone} onChange={e => setCreateForm(f => ({ ...f, phone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Role</label>
                <select value={createForm.role} onChange={e => setCreateForm(f => ({ ...f, role: e.target.value as Staff["role"] }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Warden">Warden</option>
                  <option value="Security Guard">Security Guard</option>
                  <option value="Housekeeping">Housekeeping</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Support Staff">Support Staff</option>
                  <option value="Cook">Cook</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Department</label>
                <input value={createForm.department} onChange={e => setCreateForm(f => ({ ...f, department: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Join Date</label>
                <input value={createForm.joinDate} onChange={e => setCreateForm(f => ({ ...f, joinDate: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Salary</label>
                <input value={createForm.salary} onChange={e => setCreateForm(f => ({ ...f, salary: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Shift</label>
                <input value={createForm.shift} onChange={e => setCreateForm(f => ({ ...f, shift: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Status</label>
                <select value={createForm.status} onChange={e => setCreateForm(f => ({ ...f, status: e.target.value as EmploymentStatus }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Suspended">Suspended</option>
                  <option value="Resigned">Resigned</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Reporting To</label>
                <input value={createForm.reportingTo} onChange={e => setCreateForm(f => ({ ...f, reportingTo: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Address</label>
                <input value={createForm.address} onChange={e => setCreateForm(f => ({ ...f, address: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Contact</label>
                <input value={createForm.emergencyContact} onChange={e => setCreateForm(f => ({ ...f, emergencyContact: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Emergency Phone</label>
                <input value={createForm.emergencyPhone} onChange={e => setCreateForm(f => ({ ...f, emergencyPhone: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
            </div>
            <h4 className="mt-5 text-[13px] font-semibold text-slate-700 dark:text-slate-200">Additional Details</h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Qualification</label>
                <input value={createExtras.qualification} onChange={e => setCreateExtras(f => ({ ...f, qualification: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Experience</label>
                <input value={createExtras.experience} onChange={e => setCreateExtras(f => ({ ...f, experience: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Bank Account</label>
                <input value={createExtras.bankAccount} onChange={e => setCreateExtras(f => ({ ...f, bankAccount: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Aadhar</label>
                <input value={createExtras.aadhar} onChange={e => setCreateExtras(f => ({ ...f, aadhar: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">PF Number</label>
                <input value={createExtras.pfNumber} onChange={e => setCreateExtras(f => ({ ...f, pfNumber: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Attendance %</label>
                <input value={createExtras.attendance} onChange={e => setCreateExtras(f => ({ ...f, attendance: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Performance</label>
                <input value={createExtras.performance} onChange={e => setCreateExtras(f => ({ ...f, performance: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Last Review</label>
                <input value={createExtras.lastReview} onChange={e => setCreateExtras(f => ({ ...f, lastReview: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setCreateModalOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700">
                Cancel
              </button>
              <button onClick={handleCreate} className="rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark">
                Create Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
