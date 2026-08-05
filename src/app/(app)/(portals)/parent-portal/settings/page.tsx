"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { useAuth } from "@/lib/auth/auth-context";
import { NOTIFICATION_PREFERENCES } from "@/lib/data/parent-portal-data";

export default function ParentSettingsPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [prefs, setPrefs] = useState(NOTIFICATION_PREFERENCES);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const toggle = (id: string) =>
    setPrefs((prev) => prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)));

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Settings" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <section className="card p-5">
            <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Account</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ProfileField label="Name" value={user?.name ?? "—"} />
              <ProfileField label="Email" value={user?.email ?? "—"} />
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-semibold text-slate-800 dark:text-white mb-1">Notification Preferences</h2>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-4">Choose what you'd like to be notified about</p>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {prefs.map((p) => (
                <div key={p.id} className="py-3 flex items-center justify-between">
                  <span className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.label}</span>
                  <button
                    onClick={() => toggle(p.id)}
                    className={`w-11 h-6 rounded-full relative transition-colors ${p.enabled ? "bg-gold" : "bg-slate-200 dark:bg-navy-700"}`}
                  >
                    <span
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        p.enabled ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
