"use client";

import { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Coffee,
  Sun,
  Moon,
  Users,
  AlertTriangle,
  Edit3,
  Save,
  X,
  User,
  ShieldAlert,
  Apple,
  Ban,
  HeartPulse,
  UtensilsCrossed,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { RESIDENT_MEAL_PLANS, getAllResidents, type ResidentMealPlan, type DietPreference } from "@/lib/data/meal-management-data";

const DIET_BADGES: Record<string, string> = {
  Veg: "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Non-Veg": "bg-red-100 text-red-700 border-red-200",
  Jain: "bg-amber-100 text-amber-700 border-amber-200",
  Vegan: "bg-green-100 text-green-700 border-green-200",
  Eggetarian: "bg-orange-100 text-orange-700 border-orange-200",
};

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "On Hold": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Exempted: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

export default function ResidentMealPlanPage() {
  const [search, setSearch] = useState("");
  const [dietFilter, setDietFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [plans, setPlans] = useState(RESIDENT_MEAL_PLANS);

  const [editPref, setEditPref] = useState<DietPreference>("Veg");
  const [editAllergies, setEditAllergies] = useState("");
  const [editRestrictions, setEditRestrictions] = useState("");

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const filtered = useMemo(() =>
    plans.filter(p =>
      (p.residentName.toLowerCase().includes(search.toLowerCase()) || p.roomNo.toLowerCase().includes(search.toLowerCase())) &&
      (dietFilter === "All" || p.dietPreference === dietFilter) &&
      (statusFilter === "All" || p.mealStatus === statusFilter)
    ), [search, dietFilter, statusFilter, plans]);

  const stats = useMemo(() => ({
    total: plans.length,
    active: plans.filter(p => p.mealStatus === "Active").length,
    onHold: plans.filter(p => p.mealStatus === "On Hold").length,
    exempted: plans.filter(p => p.mealStatus === "Exempted").length,
  }), [plans]);

  const handleEdit = (plan: ResidentMealPlan) => {
    setEditingId(plan.id);
    setEditPref(plan.dietPreference);
    setEditAllergies(plan.allergies.join(", "));
    setEditRestrictions(plan.dietRestrictions.join(", "));
  };

  const handleSave = (id: string) => {
    setPlans(plans.map(p =>
      p.id === id ? {
        ...p,
        dietPreference: editPref,
        allergies: editAllergies.split(",").map(s => s.trim()).filter(Boolean),
        dietRestrictions: editRestrictions.split(",").map(s => s.trim()).filter(Boolean),
      } : p
    ));
    setEditingId(null);
    showToast("Meal plan updated successfully", true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Resident Meal Plan" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Residents" value={String(stats.total)} delta="Meal plans" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Active" value={String(stats.active)} delta="Regular meals" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="On Hold" value={String(stats.onHold)} delta="Temporarily paused" deltaTone="neutral" />
        <StatCard icon={<ShieldAlert size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Exempted" value={String(stats.exempted)} delta="Special cases" deltaTone="neutral" />
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <label className="relative">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or room..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </label>
        <select value={dietFilter} onChange={e => setDietFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
          <option value="All">All Diet</option>
          <option value="Veg">Veg</option><option value="Non-Veg">Non-Veg</option>
          <option value="Jain">Jain</option><option value="Vegan">Vegan</option><option value="Eggetarian">Eggetarian</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
          <option value="All">All Status</option>
          <option value="Active">Active</option><option value="On Hold">On Hold</option><option value="Exempted">Exempted</option>
        </select>
      </div>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Diet Preference</th>
                <th className="px-4 py-3 font-semibold">Meals</th>
                <th className="px-4 py-3 font-semibold">Allergies</th>
                <th className="px-4 py-3 font-semibold">Restrictions</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(p => (
                <tr key={p.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {p.residentName.split(" ").map(p => p[0]).join("")}
                      </span>
                      <div><p className="font-semibold text-slate-700 dark:text-slate-100">{p.residentName}</p><p className="text-[11px] text-slate-400">{p.roomNo}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {editingId === p.id ? (
                      <select value={editPref} onChange={e => setEditPref(e.target.value as DietPreference)} className="rounded-lg border border-slate-200 px-2 py-1 text-[12px] outline-none focus:border-gold">
                        <option value="Veg">Veg</option><option value="Non-Veg">Non-Veg</option>
                        <option value="Jain">Jain</option><option value="Vegan">Vegan</option><option value="Eggetarian">Eggetarian</option>
                      </select>
                    ) : (
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${DIET_BADGES[p.dietPreference]}`}>
                        <UtensilsCrossed size={12} />{p.dietPreference}
                      </span>
                    )}
                  </td>
<td className="px-4 py-3">
                    <div className="flex gap-1">
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-semibold ${p.breakfast ? "bg-gold/20 text-gold-dark" : "bg-slate-100 text-slate-400 dark:bg-navy-800"}`}>B</span>
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-semibold ${p.lunch ? "bg-gold/20 text-gold-dark" : "bg-slate-100 text-slate-400 dark:bg-navy-800"}`}>L</span>
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-semibold ${p.snacks ? "bg-gold/20 text-gold-dark" : "bg-slate-100 text-slate-400 dark:bg-navy-800"}`}>S</span>
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-semibold ${p.dinner ? "bg-gold/20 text-gold-dark" : "bg-slate-100 text-slate-400 dark:bg-navy-800"}`}>D</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 max-w-[150px]">
                    {editingId === p.id ? (
                      <input type="text" value={editAllergies} onChange={e => setEditAllergies(e.target.value)} placeholder="Comma separated" className="w-full rounded-lg border border-slate-200 px-2 py-1 text-[12px] outline-none" />
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {p.allergies.length > 0 ? p.allergies.map((a, i) => (
                          <span key={i} className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-medium bg-rose-50 text-rose-600 border border-rose-200"><AlertTriangle size={10} />{a}</span>
                        )) : <span className="text-slate-400 italic">None</span>}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 max-w-[150px]">
                    {editingId === p.id ? (
                      <input type="text" value={editRestrictions} onChange={e => setEditRestrictions(e.target.value)} placeholder="Comma separated" className="w-full rounded-lg border border-slate-200 px-2 py-1 text-[12px] outline-none" />
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {p.dietRestrictions.length > 0 ? p.dietRestrictions.map((r, i) => (
                          <span key={i} className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-medium bg-amber-50 text-amber-600 border border-amber-200"><Ban size={10} />{r}</span>
                        )) : <span className="text-slate-400 italic">None</span>}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${STATUS_STYLES[p.mealStatus]}`}>
                      {p.mealStatus === "Active" ? <CheckCircle2 size={12} /> : p.mealStatus === "On Hold" ? <AlertTriangle size={12} /> : <ShieldAlert size={12} />}
                      {p.mealStatus}
                    </span>
                    {p.mealHold && (
                      <p className="text-[10px] text-slate-400 mt-1">Hold: {p.mealHold.startDate} - {p.mealHold.endDate}</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === p.id ? (
                      <button onClick={() => handleSave(p.id)} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50"><Save size={14} className="text-emerald-600" /></button>
                    ) : (
                      <button onClick={() => handleEdit(p)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100"><Edit3 size={14} className="text-slate-500" /></button>
                    )}
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No meal plans found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
