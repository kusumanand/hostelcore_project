"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { CalendarDays, Utensils, Clock, Sparkles, Pencil, Send, Plus, X } from "lucide-react";
import { WEEKLY_MENU, FESTIVAL_MENUS, NUTRITION_INFO, MEAL_TIMINGS } from "@/lib/data/mess-manager-data";

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface MenuDay {
  day: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

interface FestivalMenu {
  id: string;
  occasion: string;
  date: string;
  specialItems: string;
}

interface NutritionEntry {
  meal: string;
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

interface MealTiming {
  meal: string;
  time: string;
}

function MenuPlanningTab() {
  const [published, setPublished] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [menu, setMenu] = useState<MenuDay[]>(WEEKLY_MENU);
  const [festivalMenus, setFestivalMenus] = useState<FestivalMenu[]>(FESTIVAL_MENUS);
  const [day, setDay] = useState("Monday");
  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [snacks, setSnacks] = useState("");
  const [dinner, setDinner] = useState("");
  const [success, setSuccess] = useState(false);

  const [showFestivalForm, setShowFestivalForm] = useState(false);
  const [festivalOccasion, setFestivalOccasion] = useState("");
  const [festivalDate, setFestivalDate] = useState("");
  const [festivalItems, setFestivalItems] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!breakfast.trim() || !lunch.trim() || !dinner.trim()) return;
    const existing = menu.find((m) => m.day === day);
    if (existing) {
      setMenu((prev) => prev.map((m) => (m.day === day ? { ...m, breakfast, lunch, snacks, dinner } : m)));
    } else {
      setMenu((prev) => [...prev, { day, breakfast, lunch, snacks, dinner }]);
    }
    setBreakfast("");
    setLunch("");
    setSnacks("");
    setDinner("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  const handleFestivalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!festivalOccasion.trim() || !festivalDate || !festivalItems.trim()) return;
    const newFestival: FestivalMenu = {
      id: `FM-${festivalMenus.length + 1}`,
      occasion: festivalOccasion.trim(),
      date: new Date(festivalDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      specialItems: festivalItems.trim(),
    };
    setFestivalMenus((prev) => [...prev, newFestival]);
    setFestivalOccasion("");
    setFestivalDate("");
    setFestivalItems("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowFestivalForm(false);
  };

  return (
    <div className="space-y-4">
      <section className="card overflow-x-auto">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Weekly Menu</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => setPublished(true)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
              <Send size={14} /> Publish Menu
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
            >
              {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "Create Menu"}
            </button>
          </div>
        </div>
        {published && <div className="p-4"><InlineBanner tone="success" message="Menu published to all students" /></div>}

        {showForm && (
          <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Create / Edit Menu for a Day</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Day</label>
                <select className={inputClass} value={day} onChange={(e) => setDay(e.target.value)}>
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Breakfast</label>
                <input className={inputClass} value={breakfast} onChange={(e) => setBreakfast(e.target.value)} placeholder="e.g. Poha, Tea" required />
              </div>
              <div>
                <label className={labelClass}>Lunch</label>
                <input className={inputClass} value={lunch} onChange={(e) => setLunch(e.target.value)} placeholder="e.g. Dal, Rice, Roti" required />
              </div>
              <div>
                <label className={labelClass}>Snacks</label>
                <input className={inputClass} value={snacks} onChange={(e) => setSnacks(e.target.value)} placeholder="e.g. Samosa, Tea" />
              </div>
              <div>
                <label className={labelClass}>Dinner</label>
                <input className={inputClass} value={dinner} onChange={(e) => setDinner(e.target.value)} placeholder="e.g. Paneer Curry, Rice" required />
              </div>
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Menu saved successfully" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Save Menu</button>
            </div>
          </form>
        )}

        <table className="w-full text-[12px] min-w-[640px]">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
              <th className="p-3 font-medium">Day</th><th className="p-3 font-medium">Breakfast</th><th className="p-3 font-medium">Lunch</th><th className="p-3 font-medium">Snacks</th><th className="p-3 font-medium">Dinner</th><th className="p-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
            {menu.map((d) => (
              <tr key={d.day}>
                <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{d.day}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{d.breakfast}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{d.lunch}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{d.snacks}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{d.dinner}</td>
                <td className="p-3"><button className="text-slate-400 hover:text-gold"><Pencil size={13} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Sparkles size={14} /> Seasonal & Festival Menus</h3>
          <button
            onClick={() => setShowFestivalForm(!showFestivalForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showFestivalForm ? <X size={14} /> : <Plus size={14} />} {showFestivalForm ? "Close" : "Add Festival Menu"}
          </button>
        </div>

        {showFestivalForm && (
          <form onSubmit={handleFestivalSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add Festival / Seasonal Menu</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Occasion</label>
                <input className={inputClass} value={festivalOccasion} onChange={(e) => setFestivalOccasion(e.target.value)} placeholder="e.g. Diwali" required />
              </div>
              <div>
                <label className={labelClass}>Date</label>
                <input type="date" className={inputClass} value={festivalDate} onChange={(e) => setFestivalDate(e.target.value)} required />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Special Items</label>
                <input className={inputClass} value={festivalItems} onChange={(e) => setFestivalItems(e.target.value)} placeholder="e.g. Special Thali, Sweets Counter" required />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowFestivalForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Add Menu</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {festivalMenus.map((f) => (
            <div key={f.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{f.occasion}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{f.specialItems}</p>
              </div>
              <span className="text-[11px] text-slate-400">{f.date}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SchedulingTab() {
  const [showForm, setShowForm] = useState(false);
  const [timings, setTimings] = useState<MealTiming[]>(MEAL_TIMINGS);
  const [meal, setMeal] = useState("Breakfast");
  const [time, setTime] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!time) return;
    const existing = timings.find((t) => t.meal === meal);
    if (existing) {
      setTimings((prev) => prev.map((t) => (t.meal === meal ? { ...t, time } : t)));
    } else {
      setTimings((prev) => [...prev, { meal, time }]);
    }
    setTime("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Meal Scheduling</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "Edit Schedule"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Edit Meal Schedule</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Meal</label>
                <select className={inputClass} value={meal} onChange={(e) => setMeal(e.target.value)}>
                  {["Breakfast", "Lunch", "Snacks", "Dinner"].map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Time Slot</label>
                <input className={inputClass} value={time} onChange={(e) => setTime(e.target.value)} placeholder="e.g. 07:00 – 09:00 AM" required />
              </div>
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Meal schedule updated" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Save Schedule</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {timings.map((m) => (
            <div key={m.meal} className="p-4 flex items-center gap-3">
              <Clock size={16} className="text-slate-400" />
              <p className="text-[13px] text-slate-700 dark:text-slate-100">{m.meal} — {m.time}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function NutritionTab() {
  const [showForm, setShowForm] = useState(false);
  const [nutrition, setNutrition] = useState<NutritionEntry[]>(NUTRITION_INFO);
  const [meal, setMeal] = useState("Breakfast");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calories || !protein.trim() || !carbs.trim() || !fat.trim()) return;
    const existing = nutrition.find((n) => n.meal === meal);
    if (existing) {
      setNutrition((prev) => prev.map((n) => (n.meal === meal ? { ...n, calories: Number(calories), protein, carbs, fat } : n)));
    } else {
      setNutrition((prev) => [...prev, { meal, calories: Number(calories), protein, carbs, fat }]);
    }
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <section className="card overflow-x-auto">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Nutrition Information</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
          >
            {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "Add Nutrition Info"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
            <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Add / Edit Nutrition Information</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className={labelClass}>Meal</label>
                <select className={inputClass} value={meal} onChange={(e) => setMeal(e.target.value)}>
                  {["Breakfast", "Lunch", "Snacks", "Dinner"].map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Calories</label>
                <input type="number" className={inputClass} value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="e.g. 420" required />
              </div>
              <div>
                <label className={labelClass}>Protein</label>
                <input className={inputClass} value={protein} onChange={(e) => setProtein(e.target.value)} placeholder="e.g. 14g" required />
              </div>
              <div>
                <label className={labelClass}>Carbs</label>
                <input className={inputClass} value={carbs} onChange={(e) => setCarbs(e.target.value)} placeholder="e.g. 58g" required />
              </div>
              <div>
                <label className={labelClass}>Fat</label>
                <input className={inputClass} value={fat} onChange={(e) => setFat(e.target.value)} placeholder="e.g. 12g" required />
              </div>
            </div>
            {success && <div className="mt-3"><InlineBanner tone="success" message="Nutrition information saved" /></div>}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
              <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition">Save Nutrition</button>
            </div>
          </form>
        )}

        <table className="w-full text-[12px] min-w-[480px]">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
              <th className="p-3 font-medium">Meal</th><th className="p-3 font-medium">Calories</th><th className="p-3 font-medium">Protein</th><th className="p-3 font-medium">Carbs</th><th className="p-3 font-medium">Fat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
            {nutrition.map((n) => (
              <tr key={n.meal}>
                <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{n.meal}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{n.calories} kcal</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{n.protein}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{n.carbs}</td>
                <td className="p-3 text-slate-500 dark:text-slate-400">{n.fat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default function MealManagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Meal Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "planning", label: "Meal Planning", icon: <Utensils size={13} />, content: <MenuPlanningTab /> },
            { id: "scheduling", label: "Meal Scheduling", icon: <CalendarDays size={13} />, content: <SchedulingTab /> },
            { id: "nutrition", label: "Nutrition Information", icon: <Sparkles size={13} />, content: <NutritionTab /> },
          ]}
        />
      )}
    </main>
  );
}