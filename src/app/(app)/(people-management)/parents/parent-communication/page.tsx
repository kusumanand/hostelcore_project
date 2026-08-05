"use client";

import { useState, useMemo } from "react";
import {
  Send,
  MessageSquare,
  Phone,
  Mail,
  Search,
  Filter,
  X,
  CheckCircle,
  Clock,
  Users,
  User,
  Paperclip,
  Image,
  FileText,
  ChevronRight,
  Plus,
  Star,
  AlertCircle,
  CheckCheck,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface Message {
  id: string;
  parentId: string;
  parentName: string;
  student: string;
  subject: string;
  message: string;
  type: "Email" | "SMS" | "WhatsApp" | "In-App";
  status: "Sent" | "Delivered" | "Read" | "Failed";
  sentDate: string;
  sentTime: string;
  attachments: number;
  priority: "Normal" | "High" | "Urgent";
  readBy: string[];
}

interface CommunicationTemplate {
  id: string;
  title: string;
  category: string;
  content: string;
  usageCount: number;
}

const initialMessages: Message[] = [
  {
    id: "MSG-001",
    parentId: "PAR001",
    parentName: "Rajesh Sharma",
    student: "Aarav Sharma",
    subject: "Fee Payment Reminder - July 2026",
    message: "Dear Parent, this is a reminder that the hostel fee for July 2026 is due on 15th July. Please make the payment at the earliest to avoid late fees.",
    type: "WhatsApp",
    status: "Read",
    sentDate: "12 Jul 2026",
    sentTime: "09:30 AM",
    attachments: 1,
    priority: "High",
    readBy: ["Rajesh Sharma", "Priya Sharma"],
  },
  {
    id: "MSG-002",
    parentId: "PAR003",
    parentName: "Anil Gupta",
    student: "Ananya Gupta",
    subject: "Attendance Alert - 3 Days Absent",
    message: "Dear Mr. Gupta, your daughter Ananya has been absent from the hostel for the past 3 days without prior notice. Please contact the warden immediately.",
    type: "SMS",
    status: "Delivered",
    sentDate: "11 Jul 2026",
    sentTime: "02:15 PM",
    attachments: 0,
    priority: "Urgent",
    readBy: [],
  },
  {
    id: "MSG-003",
    parentId: "PAR005",
    parentName: "Rakesh Verma",
    student: "Neha Verma",
    subject: "Weekend Outing Permission Approved",
    message: "Dear Mr. Verma, the weekend outing request for Neha on 16-17 July has been approved. She will be allowed to leave the hostel from 9 AM Saturday to 6 PM Sunday.",
    type: "Email",
    status: "Sent",
    sentDate: "10 Jul 2026",
    sentTime: "11:00 AM",
    attachments: 2,
    priority: "Normal",
    readBy: [],
  },
  {
    id: "MSG-004",
    parentId: "PAR002",
    parentName: "Priya Sharma",
    student: "Aarav Sharma",
    subject: "Medical Check-up Scheduled",
    message: "Dear Mrs. Sharma, Aarav has been scheduled for a routine medical check-up on 18 July at 10 AM. Please ensure he is available.",
    type: "In-App",
    status: "Read",
    sentDate: "09 Jul 2026",
    sentTime: "04:45 PM",
    attachments: 0,
    priority: "Normal",
    readBy: ["Priya Sharma"],
  },
  {
    id: "MSG-005",
    parentId: "PAR004",
    parentName: "Sunita Gupta",
    student: "Ananya Gupta",
    subject: "Complaint Update - Room Maintenance",
    message: "Dear Mrs. Gupta, the complaint regarding the AC issue in room G-201 has been resolved. The maintenance team has completed the repairs.",
    type: "WhatsApp",
    status: "Read",
    sentDate: "08 Jul 2026",
    sentTime: "10:30 AM",
    attachments: 1,
    priority: "Normal",
    readBy: ["Sunita Gupta"],
  },
  {
    id: "MSG-006",
    parentId: "PAR006",
    parentName: "Kavita Singh",
    student: "Rohan Singh",
    subject: "Mess Feedback Request",
    message: "Dear Mrs. Singh, we value your feedback on the hostel mess facilities. Please take a moment to fill out the feedback form sent to your email.",
    type: "Email",
    status: "Failed",
    sentDate: "07 Jul 2026",
    sentTime: "03:00 PM",
    attachments: 0,
    priority: "Normal",
    readBy: [],
  },
];

const templates: CommunicationTemplate[] = [
  { id: "TMP-001", title: "Fee Reminder", category: "Finance", content: "Dear {parent}, this is a reminder that the hostel fee for {month} is due on {date}.", usageCount: 45 },
  { id: "TMP-002", title: "Attendance Alert", category: "Security", content: "Dear {parent}, your ward {student} has been absent for {days} days. Please contact the warden.", usageCount: 32 },
  { id: "TMP-003", title: "Permission Approval", category: "General", content: "Dear {parent}, the request for {activity} on {date} has been approved.", usageCount: 28 },
  { id: "TMP-004", title: "Medical Update", category: "Health", content: "Dear {parent}, {student} has been scheduled for a medical check-up on {date}.", usageCount: 18 },
  { id: "TMP-005", title: "Complaint Resolution", category: "Operations", content: "Dear {parent}, the complaint regarding {issue} has been resolved.", usageCount: 22 },
];

const typeStyle: Record<string, string> = {
  Email: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  SMS: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300",
  WhatsApp: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "In-App": "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
};

const statusStyle: Record<string, string> = {
  Sent: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Delivered: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Read: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Failed: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const priorityStyle: Record<string, string> = {
  Normal: "bg-slate-50 text-slate-600",
  High: "bg-amber-50 text-amber-700",
  Urgent: "bg-rose-50 text-rose-700",
};

export default function ParentCommunicationPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showCompose, setShowCompose] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [activeTab, setActiveTab] = useState<"sent" | "templates">("sent");

  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || m.parentName.toLowerCase().includes(q) || m.student.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q) || m.id.toLowerCase().includes(q);
      const matchesType = typeFilter === "All" || m.type === typeFilter;
      const matchesStatus = statusFilter === "All" || m.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [messages, search, typeFilter, statusFilter]);

  const stats = [
    { label: "Total Messages", value: messages.length, icon: MessageSquare, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Delivered", value: messages.filter(m => m.status === "Delivered" || m.status === "Read").length, icon: CheckCircle, color: "#059669", bg: "#E6F7EF" },
    { label: "Failed", value: messages.filter(m => m.status === "Failed").length, icon: AlertCircle, color: "#E11D48", bg: "#FDE9ED" },
    { label: "Templates", value: templates.length, icon: FileText, color: "#B6852A", bg: "#FBF1DD" },
  ];

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Parent Communication" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      <div className="card border-gold/50 bg-white/95 p-2 flex items-center gap-2 overflow-x-auto dark:bg-navy-800">
        <button onClick={() => setActiveTab("sent")} className={`shrink-0 flex items-center gap-1.5 text-[12.5px] px-3 py-2 rounded-lg border-2 transition-all ${activeTab === "sent" ? "gold-gradient border-gold-dark text-navy-950 font-semibold" : "border-slate-300 bg-slate-50 text-slate-700 hover:border-gold/60"}`}>
          <Send size={14} /> Sent Messages
        </button>
        <button onClick={() => setActiveTab("templates")} className={`shrink-0 flex items-center gap-1.5 text-[12.5px] px-3 py-2 rounded-lg border-2 transition-all ${activeTab === "templates" ? "gold-gradient border-gold-dark text-navy-950 font-semibold" : "border-slate-300 bg-slate-50 text-slate-700 hover:border-gold/60"}`}>
          <FileText size={14} /> Templates
        </button>
      </div>

      {activeTab === "sent" && (
        <div className="space-y-4">
          <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by parent, student, or subject..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <Filter size={14} className="text-slate-400 shrink-0" />
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
                <option>All Types</option>
                <option>Email</option>
                <option>SMS</option>
                <option>WhatsApp</option>
                <option>In-App</option>
              </select>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
                <option>All Status</option>
                <option>Sent</option>
                <option>Delivered</option>
                <option>Read</option>
                <option>Failed</option>
              </select>
            </div>
            <button onClick={() => setShowCompose(true)} className="shrink-0 flex items-center gap-1.5 text-[12.5px] font-medium px-3 py-2 rounded-lg gold-gradient text-navy-950">
              <Plus size={14} /> Compose
            </button>
          </div>

          <div className="card overflow-hidden">
            <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredMessages.map((msg) => (
                <div key={msg.id} onClick={() => { setSelectedMessage(msg); setShowDetail(true); }} className="p-4 cursor-pointer hover:bg-gold/5 dark:hover:bg-navy-700/30 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950 shrink-0">
                          {msg.parentName.split(" ").map(n => n[0]).slice(0, 2).join("")}
                        </span>
                        <div>
                          <h3 className="font-semibold text-[14px] text-slate-800 dark:text-white">{msg.parentName}</h3>
                          <p className="text-[11px] text-slate-400">{msg.student} · {msg.id}</p>
                        </div>
                      </div>
                      <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 mt-2">{msg.subject}</p>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{msg.message}</p>
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeStyle[msg.type]}`}>{msg.type}</span>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusStyle[msg.status]}`}>{msg.status}</span>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${priorityStyle[msg.priority]}`}>{msg.priority}</span>
                        <span className="text-[11px] text-slate-400">{msg.sentDate} at {msg.sentTime}</span>
                        {msg.attachments > 0 && <span className="text-[11px] text-slate-400 flex items-center gap-1"><Paperclip size={12} />{msg.attachments}</span>}
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 shrink-0 ml-2" />
                  </div>
                </div>
              ))}
              {filteredMessages.length === 0 && (
                <div className="p-8 text-center text-sm text-slate-400">No messages found.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === "templates" && (
        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Communication Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {templates.map((tpl) => (
                <div key={tpl.id} className="border border-slate-200 dark:border-navy-700 rounded-lg p-3 hover:border-gold/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">{tpl.category}</span>
                    <span className="text-[11px] text-slate-400">Used {tpl.usageCount}x</span>
                  </div>
                  <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{tpl.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{tpl.content}</p>
                  <button className="mt-2 text-[11px] font-medium text-gold-dark hover:text-gold transition-colors">Use Template →</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Compose Message</h3>
              <button onClick={() => setShowCompose(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Recipient</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>Select Parent</option>
                  <option>Rajesh Sharma (Aarav Sharma)</option>
                  <option>Priya Sharma (Aarav Sharma)</option>
                  <option>Anil Gupta (Ananya Gupta)</option>
                  <option>Sunita Gupta (Ananya Gupta)</option>
                  <option>Rakesh Verma (Neha Verma)</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Communication Type</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>WhatsApp</option>
                  <option>Email</option>
                  <option>SMS</option>
                  <option>In-App Notification</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Subject</label>
                <input type="text" placeholder="Message subject" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Message</label>
                <textarea rows={4} placeholder="Type your message here..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="flex items-center gap-2 text-[12px] text-slate-500">
                <Paperclip size={14} /> Attach File
              </div>
            </div>
            <div className="p-5 pt-0 flex gap-3">
              <button className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                <Send size={16} className="inline mr-1" /> Send Message
              </button>
              <button onClick={() => setShowCompose(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 transition">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      {showDetail && selectedMessage && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetail(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedMessage.parentName}</p>
                <p className="text-[12px] text-slate-400">{selectedMessage.id}</p>
              </div>
              <button onClick={() => setShowDetail(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${typeStyle[selectedMessage.type]}`}>{selectedMessage.type}</span>
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyle[selectedMessage.status]}`}>{selectedMessage.status}</span>
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${priorityStyle[selectedMessage.priority]}`}>{selectedMessage.priority}</span>
              </div>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Recipient</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium mt-1">{selectedMessage.parentName}</p>
                <p className="text-[12px] text-slate-400">Student: {selectedMessage.student}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Subject</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium mt-1">{selectedMessage.subject}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Message</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/60 rounded-lg p-3 border border-slate-100 dark:border-navy-700/60 mt-1">{selectedMessage.message}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Timeline</h4>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2 text-[12px] text-slate-500"><Send size={14} /> Sent on {selectedMessage.sentDate} at {selectedMessage.sentTime}</div>
                  {selectedMessage.status === "Delivered" && <div className="flex items-center gap-2 text-[12px] text-blue-500"><CheckCircle size={14} /> Delivered</div>}
                  {selectedMessage.status === "Read" && <div className="flex items-center gap-2 text-[12px] text-emerald-500"><CheckCheck size={14} /> Read by {selectedMessage.readBy.join(", ")}</div>}
                  {selectedMessage.status === "Failed" && <div className="flex items-center gap-2 text-[12px] text-rose-500"><AlertCircle size={14} /> Delivery Failed</div>}
                </div>
              </section>
              {selectedMessage.attachments > 0 && (
                <section>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Attachments ({selectedMessage.attachments})</h4>
                  <div className="mt-2 flex items-center gap-2 text-[12px] text-slate-500"><Paperclip size={14} /> Fee_Reminder_Jul2026.pdf</div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}