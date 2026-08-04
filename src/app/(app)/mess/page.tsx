"use client";

import { useState } from "react";
import {
  UtensilsCrossed, CalendarDays, ChefHat, Clock, Star, Users,
  Search, CheckCircle2, XCircle, Filter, QrCode, Package, RefreshCw,
  Calendar, TrendingUp, Salad, Plus,
} from "lucide-react";
import { TODAY_PLAN, MEAL_ICONS, MEAL_TIMINGS, getTodayInfo, type MealCategory } from "@/lib/data/menu-data";
import { getAllResidents } from "@/lib/data/meal-management-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type TabId = "menu-planning" | "meal-booking" | "meal-operations";

interface Booking {
  id: string; resident: string; room: string; meal: MealCategory; date: string;
  status: "Confirmed" | "Pending" | "Cancelled";
}

const initialBookings: Booking[] = [
  { id: "B-001", resident: "Amit Sharma", room: "A-101", meal: "Lunch", date: "2026-08-04", status: "Confirmed" },
  { id: "B-002", resident: "Priya Singh", room: "B-204", meal: "Dinner", date: "2026-08-04", status: "Pending" },
  { id: "B-003", resident: "Rahul Verma", room: "C-302", meal: "Breakfast", date: "2026-08-04", status: "Confirmed" },
  { id: "B-004", resident: "Sneha Patel", room: "B-206", meal: "Snacks", date: "2026-08-05", status: "Confirmed" },
];

const MEAL_HOURS: Record<MealCategory, string> = {
  Breakfast: "07:00 - 09:00", Lunch: "12:00 - 14:00", Snacks: "16:00 - 17:00", Dinner: "19:00 - 21:00",
};

export default function MessManagementPage() {
  const [tab, setTab] = useState<TabId>("menu-planning");
  const [search, setSearch] = useState("");
  const [bookings, setBookings] = useState(initialBookings);
  const [diet, setDiet] = useState("All");
  const [toast, setToast] = useState("");
  const today = getTodayInfo();
  const residents = getAllResidents();

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const filtered = bookings.filter((b) => {
    const q = search.toLowerCase();
    return b.resident.toLowerCase().includes(q) || b.room.toLowerCase().includes(q);
  });

  const confirmed = bookings.filter((b) => b.status === "Confirmed").length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Unified Management" />
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium bg-emerald-50 border-emerald-200 text-emerald-700">
          <CheckCircle2 size={18} /> {toast}
        </div>
      )}

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <UtensilsCrossed size={22} className="text-gold" /> Mess Management
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Menu planning, meal booking & operations in one page</p>
        </div>
        <span className="text-[12px] font-medium text-slate-500">{today.dayName}, {today.date}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<UtensilsCrossed size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Meals Today" value={String(TODAY_PLAN.slots.reduce((s, sl) => s + sl.items.length, 0))} delta="Items" deltaTone="neutral" />
        <StatCard icon={<CalendarDays size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Bookings" value={String(bookings.length)} delta={`${confirmed} confirmed`} deltaTone="up" />
        <StatCard icon={<Star size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Avg Rating" value="4.2/5" delta="This week" deltaTone="up" />
        <StatCard icon={<ChefHat size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Chef Specials" value={String(TODAY_PLAN.slots.filter((s) => s.chefSpecial).length)} delta="Today" deltaTone="neutral" />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-navy-800 w-fit">
        <TabBtn active={tab === "menu-planning"} onClick={() => setTab("menu-planning")} icon={<CalendarDays size={14} />} label="Menu Planning" />
        <TabBtn active={tab === "meal-booking"} onClick={() => setTab("meal-booking")} icon={<Calendar size={14} />} label="Meal Booking" />
        <TabBtn active={tab === "meal-operations"} onClick={() => setTab("meal-operations")} icon={<Users size={14} />} label="Meal Operations" />
      </div>

      {/* Menu Planning */}
      {tab === "menu-planning" && (
        <div className="space-y-5">
          <div className="card p-4 flex items-center gap-3 flex-wrap">
            <Filter size={14} className="text-slate-400" />
            <select value={diet} onChange={(e) => setDiet(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              {["All", "Veg", "Non-Veg", "Jain", "Vegan", "Diabetic", "High-Protein"].map((f) => <option key={f}>{f}</option>)}
            </select>
            <button onClick={() => showToast("Menu published")} className="sm:ml-auto flex items-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark">
              <Plus size={14} /> Create Menu
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TODAY_PLAN.slots.map((slot) => (
              <div key={slot.category} className="card p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">{MEAL_ICONS[slot.category]}</span>
                  <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{slot.category}</h3>
                  <span className="ml-auto text-[10px] text-slate-400">{MEAL_HOURS[slot.category]}</span>
                </div>
                {slot.chefSpecial && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-medium text-gold-dark mb-2">
                    <Star size={10} /> Chef Special
                  </span>
                )}
                <ul className="space-y-2">
                  {slot.items.filter((i) => diet === "All" || i.dietTags.includes(diet as any)).map((item) => (
                    <li key={item.id} className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                      <div className="flex items-start justify-between">
                        <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200">{item.name}</p>
                        {item.nutrition && <span className="text-[10px] text-slate-400 ml-2">{item.nutrition.calories} cal</span>}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {item.dietTags.map((tag) => (
                          <span key={tag} className="inline-flex rounded-full px-1.5 py-0.5 text-[9px] font-medium bg-navy-50 text-navy-600 dark:bg-navy-700 dark:text-navy-300">{tag}</span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
                {slot.notes && <p className="mt-2 text-[11px] text-slate-400 italic">{slot.notes}</p>}
              </div>
            ))}
          </div>

          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock size={16} className="text-gold" />
              <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">Meal Timing</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {MEAL_TIMINGS.map((t) => (
                <div key={t.category} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                  <span className="text-lg">{MEAL_ICONS[t.category]}</span>
                  <div>
                    <p className="text-[12px] font-medium text-slate-600 dark:text-slate-300">{t.category}</p>
                    <p className="text-[10px] text-slate-400">{t.startTime} - {t.endTime}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Meal Booking */}
      {tab === "meal-booking" && (
        <div className="space-y-5">
          <div className="card p-4 flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or room..." className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50" />
            </div>
            <button onClick={() => showToast("New booking created")} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 shadow-lg shadow-gold/20">
              <Plus size={16} /> New Booking
            </button>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                    <th className="px-4 py-3 font-semibold">ID</th>
                    <th className="px-4 py-3 font-semibold">Resident</th>
                    <th className="px-4 py-3 font-semibold">Meal</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {filtered.map((b) => (
                    <tr key={b.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{b.id}</td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{b.resident}</p>
                        <p className="text-[11px] text-slate-400">{b.room}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-amber-100 text-amber-700 border-amber-200">{MEAL_ICONS[b.meal]} {b.meal}</span>
                      </td>
                      <td className="px-4 py-3">{b.date}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${b.status === "Confirmed" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : b.status === "Pending" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-slate-50 text-slate-500 border-slate-200"}`}>
                          {b.status === "Confirmed" ? <CheckCircle2 size={12} /> : <Clock size={12} />}{b.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          {b.status === "Pending" && (
                            <button onClick={() => { setBookings((p) => p.map((x) => x.id === b.id ? { ...x, status: "Confirmed" } : x)); showToast("Confirmed"); }} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50"><CheckCircle2 size={14} className="text-emerald-600" /></button>
                          )}
                          <button onClick={() => { setBookings((p) => p.map((x) => x.id === b.id ? { ...x, status: "Cancelled" } : x)); showToast("Cancelled"); }} className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50"><XCircle size={14} className="text-red-500" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Meal Operations */}
      {tab === "meal-operations" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <OpCard icon={<Users size={24} className="text-purple-600 dark:text-purple-400" />} bg="bg-purple-50 dark:bg-purple-500/10" title="Meal Attendance" desc="Track who has eaten each meal" stat="1,240 served today" statColor="text-emerald-600" />
            <OpCard icon={<QrCode size={24} className="text-gold" />} bg="bg-gold/10" title="QR Meal Scan" desc="Quick meal check-in via QR codes" stat="98% scan success" statColor="text-blue-600" />
            <OpCard icon={<Package size={24} className="text-emerald-600 dark:text-emerald-400" />} bg="bg-emerald-50 dark:bg-emerald-500/10" title="Food Inventory" desc="Current stock levels & alerts" stat="4 items low in stock" statColor="text-amber-600" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card p-5">
              <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-gold" /> Attendance Overview
              </h3>
              {(["Breakfast", "Lunch", "Snacks", "Dinner"] as MealCategory[]).map((meal) => {
                const pct = meal === "Breakfast" ? 85 : meal === "Lunch" ? 92 : meal === "Snacks" ? 70 : 88;
                return (
                  <div key={meal} className="mb-3">
                    <div className="flex items-center justify-between text-[12px] mb-1">
                      <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">{MEAL_ICONS[meal]} {meal}</span>
                      <span className="text-slate-400">{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-gold to-gold-dark" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="card p-5">
              <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
                <Salad size={16} className="text-gold" /> Resident Meal Plans
              </h3>
              <div className="space-y-2">
                {residents.slice(0, 5).map((r) => (
                  <div key={r.id} className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                      {r.name.split(" ").map((p) => p[0]).join("")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 truncate">{r.name}</p>
                      <p className="text-[10px] text-slate-400">{r.room}</p>
                    </div>
                    <span className="inline-flex rounded-full px-2 py-0.5 text-[9px] font-medium bg-emerald-50 text-emerald-700">Regular</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-center text-[12px] text-slate-400 pt-2 pb-1">Mess Management | Unified Hub</div>
    </main>
  );
}

function TabBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button onClick={onClick} className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${active ? "bg-white dark:bg-navy-700 text-slate-800 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
      <span className="inline-flex items-center gap-1">{icon} {label}</span>
    </button>
  );
}

function OpCard({ icon, bg, title, desc, stat, statColor }: { icon: React.ReactNode; bg: string; title: string; desc: string; stat: string; statColor: string }) {
  return (
    <div className="card p-5">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>{icon}</div>
        <div className="flex-1">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{title}</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">{desc}</p>
          <div className={`mt-2 text-[11px] font-semibold ${statColor}`}>{stat}</div>
        </div>
      </div>
    </div>
  );
}