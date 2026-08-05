"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { UserCircle2, Clock, KeyRound } from "lucide-react";
import { SECURITY_GUARD, PATROL_SCHEDULE } from "@/lib/data/security-guard-data";

function ProfileTab() {
  return (
    <section className="card p-6">
      <div className="flex items-center gap-4 border-b border-slate-100 dark:border-navy-700 pb-5">
        <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-bold text-lg">{SECURITY_GUARD.photoInitials}</div>
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">{SECURITY_GUARD.name}</h2>
          <p className="text-[13px] text-slate-500 dark:text-slate-400">{SECURITY_GUARD.designation}</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ProfileField label="Email" value={SECURITY_GUARD.email} />
        <ProfileField label="Phone" value={SECURITY_GUARD.phone} />
        <ProfileField label="Shift" value={SECURITY_GUARD.shift} />
      </div>
    </section>
  );
}

function ShiftTab() {
  return (
    <section className="card">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700">
        <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Shift Information & Checkpoints</h3>
        <p className="text-[11px] text-slate-400">Shift: {SECURITY_GUARD.shift}</p>
      </div>
      <div className="divide-y divide-slate-100 dark:divide-navy-700">
        {PATROL_SCHEDULE.map((p, i) => (
          <div key={i} className="p-4 flex items-center gap-3">
            <Clock size={16} className="text-slate-400" />
            <p className="text-[13px] text-slate-700 dark:text-slate-100">{p.time} — {p.checkpoint}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PasswordTab() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const submit = () => {
    setSuccess(false);
    if (!pw.current || !pw.next || !pw.confirm) return setError("All fields are required.");
    if (pw.next.length < 8) return setError("New password must be at least 8 characters.");
    if (pw.next !== pw.confirm) return setError("Passwords do not match.");
    setError("");
    setSuccess(true);
  };
  return (
    <div className="card p-5 max-w-lg space-y-4">
      {(["current", "next", "confirm"] as const).map((field) => (
        <div key={field}>
          <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300 capitalize">
            {field === "current" ? "Current Password" : field === "next" ? "New Password" : "Confirm New Password"}
          </label>
          <input type="password" value={pw[field]} onChange={(e) => setPw((p) => ({ ...p, [field]: e.target.value }))} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      ))}
      {error && <InlineBanner tone="error" message={error} />}
      {success && <InlineBanner tone="success" message="Password changed successfully (demo only)" />}
      <button onClick={submit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <KeyRound size={14} /> Update Password
      </button>
    </div>
  );
}

export default function SecurityGuardProfilePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Profile" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "profile", label: "Security Guard Profile", icon: <UserCircle2 size={13} />, content: <ProfileTab /> },
            { id: "shift", label: "Shift Information", icon: <Clock size={13} />, content: <ShiftTab /> },
            { id: "password", label: "Change Password", icon: <KeyRound size={13} />, content: <PasswordTab /> },
          ]}
        />
      )}
    </main>
  );
}
