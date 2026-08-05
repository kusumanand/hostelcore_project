"use client";

import { useState } from "react";
import {
  Bell,
  BellRing,
  Plus,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Send,
  MessageSquare,
  Mail,
  Smartphone,
  Clock,
  CheckCircle2,
  Zap,
  XCircle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type ReminderChannel = "WhatsApp" | "Email" | "SMS" | "Push";
type Frequency = "Daily" | "Weekly" | "Before Due" | "Overdue Only";

interface ReminderSchedule {
  id: string;
  name: string;
  frequency: Frequency;
  channel: ReminderChannel;
  timing: string;
  isActive: boolean;
  lastRun: string;
  nextRun: string;
  target: string;
}

const SCHEDULES: ReminderSchedule[] = [
  { id: "AR-01", name: "Daily Fee Reminder", frequency: "Daily", channel: "WhatsApp", timing: "9:00 AM", isActive: true, lastRun: "30 Jul 2026", nextRun: "31 Jul 2026", target: "All due residents" },
  { id: "AR-02", name: "Weekly Dues Summary", frequency: "Weekly", channel: "Email", timing: "Every Mon 10:00 AM", isActive: true, lastRun: "28 Jul 2026", nextRun: "04 Aug 2026", target: "Finance team" },
  { id: "AR-03", name: "Pre-Due Gentle Reminder", frequency: "Before Due", channel: "SMS", timing: "3 days before due", isActive: true, lastRun: "29 Jul 2026", nextRun: "01 Aug 2026", target: "Residents with upcoming dues" },
  { id: "AR-04", name: "Overdue Escalation", frequency: "Overdue Only", channel: "Push", timing: "Day after due date", isActive: false, lastRun: "25 Jul 2026", nextRun: "—", target: "Overdue residents" },
  { id: "AR-05", name: "Receipt Sharing", frequency: "Daily", channel: "WhatsApp", timing: "6:00 PM", isActive: true, lastRun: "30 Jul 2026", nextRun: "31 Jul 2026", target: "Recent payers" },
];

const TEMPLATES = [
  { id: "TPL-01", name: "Gentle Reminder", message: "Dear {student}, this is a friendly reminder that your hostel fee of {amount} is due on {dueDate}. Please clear your dues to avoid late fees. - Hostel Management" },
  { id: "TPL-02", name: "Overdue Notice", message: "Dear {student}, your hostel fee of {amount} is now overdue by {days} days. A late fine of {fine} has been applied. Please pay immediately. - Hostel Management" },
  { id: "TPL-03", name: "Receipt Confirmation", message: "Dear {student}, thank you for your payment of {amount} on {paidDate}. Your receipt ID is {receiptId}. - Hostel Management" },
];

export default function AutoReminderPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [schedules, setSchedules] = useState(SCHEDULES);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0].id);
  const [testNumber, setTestNumber] = useState("");
  const [toast, setToast] = useState(false);

  const activeCount = schedules.filter(s => s.isActive).length;
  const totalSent = 1542;

  const toggleSchedule = (id: string) => {
    setSchedules(prev => prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  };

  const deleteSchedule = (id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
  };

  const handleSendTest = () => {
    if (!testNumber) return;
    setTestNumber("");
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance · Auto Fee Reminders" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<BellRing size={18} />} iconColor="#9333EA" iconBg="#F3E8FF" label="Active Schedules" value={String(activeCount)} delta="Automations running" deltaTone="up" />
        <StatCard icon={<Send size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Messages Sent" value={String(totalSent)} delta="All time" deltaTone="up" />
        <StatCard icon={<MessageSquare size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Channels" value="4" delta="WhatsApp, Email, SMS, Push" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Delivery Rate" value="97.2%" delta="Last 30 days" deltaTone="up" />
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Reminder Schedules</h3>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">Automated fee payment reminders sent to residents</p>
          </div>
          <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
            <Plus size={16} /> Add Schedule
          </button>
        </div>
        <div className="space-y-2">
          {schedules.map(s => (
            <div key={s.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "#F3E8FF", color: "#9333EA" }}>
                  {s.channel === "WhatsApp" ? <MessageSquare size={16} /> : s.channel === "Email" ? <Mail size={16} /> : s.channel === "SMS" ? <Smartphone size={16} /> : <Bell size={16} />}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{s.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{s.channel} · {s.frequency} · {s.timing} · {s.target}</p>
                  <p className="text-[11px] text-slate-400">Last: {s.lastRun} · Next: {s.nextRun}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold " + (s.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500")}>
                  <Clock size={11} /> {s.isActive ? "Active" : "Paused"}
                </span>
                <button onClick={() => toggleSchedule(s.id)} className="p-1 hover:bg-slate-200 dark:hover:bg-navy-700 rounded transition">
                  {s.isActive ? <ToggleRight size={18} className="text-emerald-500" /> : <ToggleLeft size={18} className="text-slate-400" />}
                </button>
                <button onClick={() => deleteSchedule(s.id)} className="p-1 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded text-rose-400 transition">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          {!schedules.length && <p className="text-center text-[13px] text-slate-400 py-8">No reminder schedules configured.</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
            <Zap size={16} className="text-gold" /> Reminder Templates
          </h3>
          <div className="space-y-2">
            {TEMPLATES.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTemplate(t.id)}
                className={"w-full text-left p-3 rounded-lg border transition " + (selectedTemplate === t.id ? "border-gold bg-gold/5" : "border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800")}
              >
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{t.name}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{t.message}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
            <Send size={16} className="text-gold" /> Send Test Message
          </h3>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-3">Send a test reminder to verify the template and delivery.</p>
          <div className="flex gap-3">
            <input
              type="text"
              value={testNumber}
              onChange={e => setTestNumber(e.target.value)}
              placeholder="Enter phone number (e.g., +919XXXXXXXXX)"
              className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[12px] text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:border-gold"
            />
            <button onClick={handleSendTest} className="flex items-center gap-1 px-4 py-2 gold-gradient text-navy-950 text-[12px] font-semibold rounded-lg hover:brightness-105 transition">
              <Send size={14} /> Send Test
            </button>
          </div>
          <div className="mt-4 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
            <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold mb-2">Selected Template</p>
            <p className="text-[12px] text-slate-600 dark:text-slate-300 leading-relaxed">{TEMPLATES.find(t => t.id === selectedTemplate)?.message}</p>
          </div>
        </div>
      </div>

      {/* Add Schedule Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add Reminder Schedule</h3>
              <button onClick={() => setShowAdd(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-purple-50/50 dark:bg-purple-900/10 rounded-xl p-4 border border-purple-100 dark:border-purple-800/30 flex items-start gap-3">
                <BellRing size={16} className="text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                <p className="text-[12px] text-slate-600 dark:text-slate-300">Schedule automated reminders to reduce overdue fees and improve collection rate.</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Schedule Name</label>
                <input placeholder="e.g. Fortnightly Reminder" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Frequency</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Before Due</option>
                    <option>Overdue Only</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Channel</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option>WhatsApp</option>
                    <option>Email</option>
                    <option>SMS</option>
                    <option>Push</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Timing</label>
                <input placeholder="e.g. 9:00 AM / 3 days before due" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Target Audience</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>All due residents</option>
                  <option>Residents with upcoming dues</option>
                  <option>Overdue residents</option>
                  <option>Recent payers</option>
                  <option>Finance team</option>
                </select>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={() => { setShowAdd(false); }} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> Add Schedule
                </button>
                <button onClick={() => setShowAdd(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-4 py-3 text-[13px] font-medium shadow-xl animate-pulse">
          <CheckCircle2 size={16} /> Test reminder sent successfully
        </div>
      )}
    </main>
  );
}

