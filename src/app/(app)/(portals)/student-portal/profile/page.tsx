"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { QrCode, Pencil, KeyRound } from "lucide-react";
import { STUDENT, PARENT_INFO, HOSTEL_INFO, EMERGENCY_CONTACTS } from "@/lib/data/student-portal-data";

function OverviewTab() {
  return (
    <div className="space-y-4">
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Personal Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <ProfileField label="Full Name" value={STUDENT.name} />
          <ProfileField label="Date of Birth" value={STUDENT.dob} />
          <ProfileField label="Email" value={STUDENT.email} />
          <ProfileField label="Phone" value={STUDENT.phone} />
          <ProfileField label="Roll No." value={STUDENT.rollNo} />
          <ProfileField label="Admitted On" value={STUDENT.admittedOn} />
        </div>
      </section>
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Academic Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ProfileField label="Course" value={STUDENT.course} />
          <ProfileField label="Roll No." value={STUDENT.rollNo} />
        </div>
      </section>
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Parent Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ProfileField label="Father's Name" value={PARENT_INFO.fatherName} />
          <ProfileField label="Father's Phone" value={PARENT_INFO.fatherPhone} />
          <ProfileField label="Mother's Name" value={PARENT_INFO.motherName} />
          <ProfileField label="Mother's Phone" value={PARENT_INFO.motherPhone} />
          <ProfileField label="Address" value={PARENT_INFO.address} />
        </div>
      </section>
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Hostel Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <ProfileField label="Hostel" value={HOSTEL_INFO.hostel} />
          <ProfileField label="Room" value={`${HOSTEL_INFO.room} · ${HOSTEL_INFO.bed}`} />
          <ProfileField label="Warden" value={HOSTEL_INFO.warden} />
        </div>
      </section>
      <section className="card p-5">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Emergency Contacts</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EMERGENCY_CONTACTS.map((c) => (
            <ProfileField key={c.label} label={c.label} value={`${c.name} · ${c.phone}`} />
          ))}
        </div>
      </section>
    </div>
  );
}

function EditProfileTab() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="card p-5 max-w-lg space-y-4">
      <div>
        <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Phone</label>
        <input defaultValue={STUDENT.phone} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      <div>
        <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Email</label>
        <input defaultValue={STUDENT.email} className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      {saved && <InlineBanner tone="success" message="Profile updated successfully (demo only)" />}
      <button onClick={() => setSaved(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">
        Save Changes
      </button>
    </div>
  );
}

function PasswordTab() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });

  const handleSubmit = () => {
    setSuccess(false);
    if (!pw.current || !pw.next || !pw.confirm) return setError("All fields are required.");
    if (pw.next.length < 8) return setError("New password must be at least 8 characters.");
    if (pw.next !== pw.confirm) return setError("New password and confirmation do not match.");
    setError("");
    setSuccess(true);
  };

  return (
    <div className="card p-5 max-w-lg space-y-4">
      {["current", "next", "confirm"].map((field) => (
        <div key={field}>
          <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300 capitalize">
            {field === "current" ? "Current Password" : field === "next" ? "New Password" : "Confirm New Password"}
          </label>
          <input
            type="password"
            value={pw[field as keyof typeof pw]}
            onChange={(e) => setPw((p) => ({ ...p, [field]: e.target.value }))}
            className="w-full mt-1 text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>
      ))}
      {error && <InlineBanner tone="error" message={error} />}
      {success && <InlineBanner tone="success" message="Password changed successfully (demo only)" />}
      <button onClick={handleSubmit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <KeyRound size={14} /> Update Password
      </button>
    </div>
  );
}

function DigitalIdTab() {
  return (
    <div className="card p-6 max-w-sm mx-auto text-center space-y-4">
      <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-bold text-xl mx-auto">
        {STUDENT.photoInitials}
      </div>
      <div>
        <p className="font-bold text-slate-800 dark:text-white">{STUDENT.name}</p>
        <p className="text-[12px] text-slate-500 dark:text-slate-400">{STUDENT.rollNo} · {HOSTEL_INFO.room}</p>
      </div>
      <div className="flex items-center justify-center py-4">
        <div className="w-28 h-28 rounded-lg border-2 border-dashed border-slate-300 dark:border-navy-700 flex items-center justify-center text-slate-400">
          <QrCode size={44} />
        </div>
      </div>
      <p className="text-[11px] text-slate-400">Scan at gate / library / mess counter for verification</p>
    </div>
  );
}

export default function StudentProfilePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · My Profile" />
      {loading ? (
        <PageSkeleton rows={6} />
      ) : (
        <Tabs
          tabs={[
            { id: "overview", label: "Overview", content: <OverviewTab /> },
            { id: "edit", label: "Edit Profile", icon: <Pencil size={13} />, content: <EditProfileTab /> },
            { id: "password", label: "Change Password", icon: <KeyRound size={13} />, content: <PasswordTab /> },
            { id: "id", label: "Digital ID Card", icon: <QrCode size={13} />, content: <DigitalIdTab /> },
          ]}
        />
      )}
    </main>
  );
}
