"use client";

import { useState, useMemo } from "react";
import {
  Users,
  Search,
  Filter,
  Eye,
  X,
  ChevronRight,
  Calendar,
  User,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  Activity,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Award,
  GraduationCap,
  HeartPulse,
  Utensils,
  Fingerprint,
  Star,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface Student {
  id: string;
  name: string;
  parentId: string;
  parentName: string;
  relationship: string;
  hostel: string;
  room: string;
  course: string;
  year: string;
  phone: string;
  email: string;
  attendance: number;
  attendanceTrend: "up" | "down" | "stable";
  feeStatus: "Paid" | "Partial" | "Overdue" | "Pending";
  feePaid: number;
  feeTotal: number;
  gpa: number;
  conduct: "Excellent" | "Good" | "Satisfactory" | "Needs Improvement";
  lastActive: string;
  medicalConditions: string;
  messPreference: string;
  checkInTime: string;
  checkOutTime: string;
}

const initialStudents: Student[] = [
  {
    id: "STU-001", name: "Aarav Sharma", parentId: "PAR001", parentName: "Rajesh Sharma", relationship: "Father",
    hostel: "Boys Hostel A", room: "A-101", course: "B.Tech Computer Science", year: "2nd Year",
    phone: "+91 98765 11111", email: "aarav.sharma@example.com",
    attendance: 94, attendanceTrend: "up", feeStatus: "Paid", feePaid: 30000, feeTotal: 30000,
    gpa: 3.8, conduct: "Excellent", lastActive: "Today 08:15 AM",
    medicalConditions: "None", messPreference: "Vegetarian", checkInTime: "07:45 AM", checkOutTime: "06:30 PM",
  },
  {
    id: "STU-002", name: "Ananya Gupta", parentId: "PAR003", parentName: "Anil Gupta", relationship: "Father",
    hostel: "Girls Hostel", room: "G-201", course: "B.Sc. Mathematics", year: "1st Year",
    phone: "+91 98765 22222", email: "ananya.gupta@example.com",
    attendance: 88, attendanceTrend: "down", feeStatus: "Partial", feePaid: 10000, feeTotal: 30000,
    gpa: 3.5, conduct: "Good", lastActive: "Today 08:00 AM",
    medicalConditions: "Asthma", messPreference: "Vegetarian", checkInTime: "08:00 AM", checkOutTime: "—",
  },
  {
    id: "STU-003", name: "Neha Verma", parentId: "PAR005", parentName: "Rakesh Verma", relationship: "Guardian",
    hostel: "Girls Hostel", room: "G-105", course: "BA English Literature", year: "3rd Year",
    phone: "+91 98765 33333", email: "neha.verma@example.com",
    attendance: 92, attendanceTrend: "up", feeStatus: "Overdue", feePaid: 0, feeTotal: 30000,
    gpa: 3.9, conduct: "Excellent", lastActive: "Today 08:15 AM",
    medicalConditions: "None", messPreference: "Non-Vegetarian", checkInTime: "08:15 AM", checkOutTime: "05:45 PM",
  },
  {
    id: "STU-004", name: "Rohan Singh", parentId: "PAR006", parentName: "Kavita Singh", relationship: "Mother",
    hostel: "Boys Hostel B", room: "B-301", course: "BBA", year: "2nd Year",
    phone: "+91 98765 44444", email: "rohan.singh@example.com",
    attendance: 78, attendanceTrend: "down", feeStatus: "Pending", feePaid: 0, feeTotal: 30000,
    gpa: 3.1, conduct: "Satisfactory", lastActive: "Today 09:30 AM",
    medicalConditions: "Allergies", messPreference: "Vegetarian", checkInTime: "09:30 AM", checkOutTime: "—",
  },
  {
    id: "STU-005", name: "Priya Patel", parentId: "PAR007", parentName: "Amit Patel", relationship: "Father",
    hostel: "Girls Hostel", room: "G-301", course: "B.Tech Electronics", year: "1st Year",
    phone: "+91 98765 55555", email: "priya.patel@example.com",
    attendance: 96, attendanceTrend: "up", feeStatus: "Paid", feePaid: 30000, feeTotal: 30000,
    gpa: 4.0, conduct: "Excellent", lastActive: "Today 07:30 AM",
    medicalConditions: "None", messPreference: "Vegetarian", checkInTime: "07:30 AM", checkOutTime: "08:00 PM",
  },
  {
    id: "STU-006", name: "Vikram Joshi", parentId: "PAR008", parentName: "Suresh Joshi", relationship: "Father",
    hostel: "Boys Hostel A", room: "A-205", course: "B.Sc. Physics", year: "3rd Year",
    phone: "+91 98765 66666", email: "vikram.joshi@example.com",
    attendance: 85, attendanceTrend: "stable", feeStatus: "Paid", feePaid: 30000, feeTotal: 30000,
    gpa: 3.4, conduct: "Good", lastActive: "Yesterday 08:00 AM",
    medicalConditions: "None", messPreference: "Non-Vegetarian", checkInTime: "08:00 AM", checkOutTime: "06:00 PM",
  },
];

const feeStatusStyle: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Partial: "bg-amber-50 text-amber-700",
  Overdue: "bg-rose-50 text-rose-700",
  Pending: "bg-blue-50 text-blue-700",
};

const conductStyle: Record<string, string> = {
  Excellent: "bg-emerald-50 text-emerald-700",
  Good: "bg-blue-50 text-blue-700",
  Satisfactory: "bg-amber-50 text-amber-700",
  "Needs Improvement": "bg-rose-50 text-rose-700",
};

export default function StudentMonitoringPage() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || s.name.toLowerCase().includes(q) || s.parentName.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.course.toLowerCase().includes(q);
      const matchesHostel = hostelFilter === "All" || s.hostel === hostelFilter;
      const matchesYear = yearFilter === "All" || s.year === yearFilter;
      return matchesSearch && matchesHostel && matchesYear;
    });
  }, [students, search, hostelFilter, yearFilter]);

  const stats = [
    { label: "Total Students", value: students.length, icon: Users, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Avg Attendance", value: `${Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / students.length)}%`, icon: TrendingUp, color: "#059669", bg: "#E6F7EF" },
    { label: "Fee Paid", value: students.filter(s => s.feeStatus === "Paid").length, icon: CheckCircle, color: "#B6852A", bg: "#FBF1DD" },
    { label: "Overdue", value: students.filter(s => s.feeStatus === "Overdue").length, icon: AlertTriangle, color: "#E11D48", bg: "#FDE9ED" },
  ];

  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 90) return "text-emerald-600";
    if (attendance >= 75) return "text-amber-600";
    return "text-rose-600";
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Student Monitoring" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by student name, parent, ID, or course..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select value={hostelFilter} onChange={(e) => setHostelFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Hostels</option>
            <option>Boys Hostel A</option>
            <option>Boys Hostel B</option>
            <option>Girls Hostel</option>
          </select>
          <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Years</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Parent / Guardian</th>
                <th className="px-4 py-3 font-medium">Hostel / Room</th>
                <th className="px-4 py-3 font-medium">Course</th>
                <th className="px-4 py-3 font-medium">Attendance</th>
                <th className="px-4 py-3 font-medium">Fee Status</th>
                <th className="px-4 py-3 font-medium">GPA</th>
                <th className="px-4 py-3 font-medium">Conduct</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b last:border-0 border-slate-50 dark:border-navy-800 hover:bg-slate-50/70 dark:hover:bg-navy-800/40 cursor-pointer transition-colors" onClick={() => { setSelectedStudent(student); setShowDetail(true); }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                        {student.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{student.name}</p>
                        <p className="text-[11px] text-slate-400">{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{student.parentName}<br /><span className="text-[11px] text-slate-400">{student.relationship}</span></td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{student.hostel}<br /><span className="text-[11px] text-slate-400">Room {student.room}</span></td>
                  <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{student.course}<br /><span className="text-[11px] text-slate-400">{student.year}</span></td>
                  <td className="px-4 py-3">
                    <span className={`text-[13px] font-semibold ${getAttendanceColor(student.attendance)}`}>{student.attendance}%</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${feeStatusStyle[student.feeStatus]}`}>{student.feeStatus}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{student.gpa.toFixed(1)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${conductStyle[student.conduct]}`}>{student.conduct}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); setShowDetail(true); }} className="p-1.5 hover:bg-slate-100 rounded dark:hover:bg-navy-700" title="View Details">
                      <Eye size={14} className="text-slate-500" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-10 text-center text-[13px] text-slate-400">No students found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Drawer */}
      {showDetail && selectedStudent && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetail(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedStudent.name}</p>
                <p className="text-[12px] text-slate-400">{selectedStudent.id}</p>
              </div>
              <button onClick={() => setShowDetail(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${conductStyle[selectedStudent.conduct]}`}>{selectedStudent.conduct}</span>
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${feeStatusStyle[selectedStudent.feeStatus]}`}>{selectedStudent.feeStatus}</span>
              </div>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Personal Info</h4>
                <div className="mt-2 space-y-2 text-[13px] text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2"><GraduationCap size={14} className="text-slate-400" /> {selectedStudent.course} · {selectedStudent.year}</div>
                  <div className="flex items-center gap-2"><MapPin size={14} className="text-slate-400" /> {selectedStudent.hostel} · Room {selectedStudent.room}</div>
                  <div className="flex items-center gap-2"><Phone size={14} className="text-slate-400" /> {selectedStudent.phone}</div>
                  <div className="flex items-center gap-2"><Mail size={14} className="text-slate-400" /> {selectedStudent.email}</div>
                </div>
              </section>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parent / Guardian</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium mt-1">{selectedStudent.parentName}</p>
                <p className="text-[12px] text-slate-400">{selectedStudent.relationship}</p>
              </section>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Academic Performance</h4>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 dark:bg-navy-800/60 rounded-lg p-3 text-center">
                    <p className="text-[20px] font-bold text-gold-dark">{selectedStudent.attendance}%</p>
                    <p className="text-[11px] text-slate-500">Attendance</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-navy-800/60 rounded-lg p-3 text-center">
                    <p className="text-[20px] font-bold text-gold-dark">{selectedStudent.gpa.toFixed(1)}</p>
                    <p className="text-[11px] text-slate-500">GPA</p>
                  </div>
                </div>
              </section>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Fee Status</h4>
                <div className="mt-2 space-y-2 text-[13px] text-slate-600 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span>Total Fee:</span>
                    <span className="font-semibold">₹{selectedStudent.feeTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paid:</span>
                    <span className="font-semibold text-emerald-600">₹{selectedStudent.feePaid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Due:</span>
                    <span className="font-semibold text-rose-600">₹{(selectedStudent.feeTotal - selectedStudent.feePaid).toLocaleString()}</span>
                  </div>
                </div>
              </section>

              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Additional Info</h4>
                <div className="mt-2 space-y-2 text-[13px] text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2"><HeartPulse size={14} className="text-slate-400" /> Medical: {selectedStudent.medicalConditions}</div>
                  <div className="flex items-center gap-2"><Utensils size={14} className="text-slate-400" /> Mess: {selectedStudent.messPreference}</div>
                  <div className="flex items-center gap-2"><Clock size={14} className="text-slate-400" /> Last Active: {selectedStudent.lastActive}</div>
                  <div className="flex items-center gap-2"><Fingerprint size={14} className="text-slate-400" /> Check In: {selectedStudent.checkInTime}</div>
                  <div className="flex items-center gap-2"><Fingerprint size={14} className="text-slate-400" /> Check Out: {selectedStudent.checkOutTime}</div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}