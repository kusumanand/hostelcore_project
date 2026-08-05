"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { UserCircle2, KeyRound } from "lucide-react";
import { MEDICAL_OFFICER } from "@/lib/data/medical-officer-data";

function ProfileTab() {
  return (
    <section className="card p-6">
      <div className="flex items-center gap-4 border-b border-slate-100 dark:border-navy-700 pb-5">
        <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-bold text-lg">{MEDICAL_OFFICER.photoInitials}</div>
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">{MEDICAL_OFFICER.name}</h2>
          <p className="text-[13px] text-slate-500 dark:text-slate-400">{MEDICAL_OFFICER.designation}</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ProfileField label="Qualification" value={MEDICAL_OFFICER.qualification} />
        <ProfileField label="Email" value={MEDICAL_OFFICER.email} />
        <ProfileField label="Phone" value={MEDICAL_OFFICER.phone} />
        <ProfileField label="Shift" value={MEDICAL_OFFICER.shift} />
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

export default function MedicalOfficerProfilePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Profile" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "profile", label: "Medical Officer Profile", icon: <UserCircle2 size={13} />, content: <ProfileTab /> },
            { id: "password", label: "Change Password", icon: <KeyRound size={13} />, content: <PasswordTab /> },
          ]}
        />
      )}
    </main>
  );
}
