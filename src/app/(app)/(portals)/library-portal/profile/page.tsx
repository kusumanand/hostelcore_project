"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { UserCircle2, KeyRound, Pencil, Save, X } from "lucide-react";
import { LIBRARIAN } from "@/lib/data/librarian-data";

function ProfileTab() {
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [profile, setProfile] = useState({ ...LIBRARIAN });

  const save = () => {
    setEditing(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <section className="card p-6">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-navy-700 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-bold text-lg">{profile.photoInitials}</div>
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">{profile.name}</h2>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">{profile.designation}</p>
          </div>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="text-[12px] font-semibold px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1.5">
            <Pencil size={13} /> Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={save} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition flex items-center gap-1.5">
              <Save size={13} /> Save
            </button>
            <button onClick={() => { setEditing(false); setProfile({ ...LIBRARIAN }); }} className="text-[12px] font-semibold px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-rose-300 transition flex items-center gap-1.5">
              <X size={13} /> Cancel
            </button>
          </div>
        )}
      </div>

      {success && <div className="mt-4"><InlineBanner tone="success" message="Profile updated successfully" /></div>}

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {editing ? (
          <>
            <div>
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Full Name</label>
              <input value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div>
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Designation</label>
              <input value={profile.designation} onChange={(e) => setProfile((p) => ({ ...p, designation: e.target.value }))} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div>
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Email</label>
              <input value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div>
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Phone</label>
              <input value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            <div>
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Shift</label>
              <input value={profile.shift} onChange={(e) => setProfile((p) => ({ ...p, shift: e.target.value }))} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
          </>
        ) : (
          <>
            <ProfileField label="Email" value={profile.email} />
            <ProfileField label="Phone" value={profile.phone} />
            <ProfileField label="Shift" value={profile.shift} />
          </>
        )}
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

export default function LibrarianProfilePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Profile" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "profile", label: "Librarian Profile", icon: <UserCircle2 size={13} />, content: <ProfileTab /> },
            { id: "password", label: "Change Password", icon: <KeyRound size={13} />, content: <PasswordTab /> },
          ]}
        />
      )}
    </main>
  );
}