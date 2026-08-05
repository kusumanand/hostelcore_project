"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { Bell, IndianRupee, CalendarCheck2, MessageSquareWarning, Megaphone, Contact, HeartPulse, ClipboardList } from "lucide-react";
import { NOTIFICATIONS as INITIAL, type PortalNotification } from "@/lib/data/student-portal-data";

const CATEGORY_ICON: Record<PortalNotification["category"], JSX.Element> = {
  Fee: <IndianRupee size={16} />,
  Attendance: <CalendarCheck2 size={16} />,
  Complaint: <MessageSquareWarning size={16} />,
  Notice: <Megaphone size={16} />,
  Visitor: <Contact size={16} />,
  Health: <HeartPulse size={16} />,
  Leave: <ClipboardList size={16} />,
};

const FILTERS = ["All", "Fee", "Attendance", "Complaint", "Notice", "Visitor", "Health", "Leave"] as const;

export default function NotificationsPage() {
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<PortalNotification[]>(INITIAL);
  const [filter, setFilter] = useState<typeof FILTERS[number]>("All");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? notifications : notifications.filter((n) => n.category === filter)),
    [notifications, filter]
  );

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Notifications" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-[11px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap transition ${filter === f ? "bg-gold text-navy-950" : "bg-slate-100 dark:bg-navy-700 text-slate-500 dark:text-slate-400"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <button onClick={markAllRead} className="text-[12px] font-medium text-gold-dark dark:text-gold hover:underline shrink-0">Mark all as read</button>
          </div>

          {filtered.length === 0 ? (
            <div className="p-6"><EmptyState icon={<Bell size={20} />} title="No notifications" description="Nothing here for this filter yet." /></div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {filtered.map((n) => (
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
