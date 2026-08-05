"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { Bell, Briefcase, ClipboardList, Wallet, Award, GraduationCap, ShieldCheck } from "lucide-react";
import { HR_NOTIFICATIONS as INITIAL, type HRPortalNotification } from "@/lib/data/hr-manager-data";

const CATEGORY_ICON: Record<HRPortalNotification["category"], JSX.Element> = {
  Recruitment: <Briefcase size={16} />,
  Leave: <ClipboardList size={16} />,
  Payroll: <Wallet size={16} />,
  Performance: <Award size={16} />,
  Training: <GraduationCap size={16} />,
  Compliance: <ShieldCheck size={16} />,
};

export default function HrNotificationsPage() {
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<HRPortalNotification[]>(INITIAL);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Notifications" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">All Notifications</h3>
            <button onClick={markAllRead} className="text-[12px] font-medium text-gold-dark dark:text-gold hover:underline">Mark all as read</button>
          </div>
          {notifications.length === 0 ? (
            <div className="p-6"><EmptyState icon={<Bell size={20} />} title="You're all caught up" description="Recruitment, leave, and payroll alerts will appear here." /></div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {notifications.map((n) => (
                <div key={n.id} className={`p-4 flex gap-3 ${!n.read ? "bg-gold/5" : ""}`}>
                  <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0 text-slate-500">{CATEGORY_ICON[n.category]}</div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{n.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{n.body}</p>
                    <p className="text-[11px] text-slate-400 mt-1">{n.time}</p>
                  </div>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-1.5" />}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
