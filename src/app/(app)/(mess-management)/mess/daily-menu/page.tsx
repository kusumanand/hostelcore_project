"use client";

import { useState, useMemo } from "react";
import {
  CalendarDays,
  Sun,
  Moon,
  Cloud,
  Star,
  ChefHat,
  ArrowLeft,
  ArrowRight,
  UtensilsCrossed,
  Clock,
  Salad,
  Sparkles,
  Filter,
  Plus,
  X,
  Search,
} from "lucide-react";
import {
  TODAY_PLAN,
  MEAL_ICONS,
  MEAL_TIMINGS,
  getTodayInfo,
  MENU_ITEMS,
  type MealCategory,
  type DietTag,
} from "@/lib/data/menu-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

const categories: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

const DIET_FILTERS: { label: string; value: DietTag | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Veg", value: "Veg" },
  { label: "Non-Veg", value: "Non-Veg" },
  { label: "Vegan", value: "Vegan" },
  { label: "Jain", value: "Jain" },
  { label: "Diabetic", value: "Diabetic" },
  { label: "High-Protein", value: "High-Protein" },
  { label: "Low-Fat", value: "Low-Fat" },
];

export default function DailyMenuPage() {
  const [selectedDate, setSelectedDate] = useState(getTodayInfo().date);
  const [dietFilter, setDietFilter] = useState<DietTag | "All">("All");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const todayInfo = getTodayInfo();

  // Use TODAY_PLAN as demo data - in real app fetch from API
  const plan = TODAY_PLAN;

  const filteredSlots = useMemo(() => {
    return plan.slots.map((slot) => ({
      ...slot,
      items:
        dietFilter === "All"
          ? slot.items
          : slot.items.filter((item) => item.dietTags.includes(dietFilter as DietTag)),
    }));
  }, [dietFilter, plan]);

  const totalCalories = plan.slots.reduce(
    (sum, s) => sum + s.items.reduce((c, i) => c + (i.nutrition?.calories ?? 0), 0),
    0
  );

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Daily Menu" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<UtensilsCrossed size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Total Items"
          value={String(plan.slots.reduce((s, sl) => s + sl.items.length, 0))}
          delta="Today"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Calories"
          value={String(totalCalories)}
          delta="Approx."
          deltaTone="neutral"
        />
        <StatCard
          icon={<ChefHat size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Chef Specials"
          value={String(plan.slots.filter((s) => s.chefSpecial).length)}
          delta="Today"
          deltaTone="up"
        />
        <StatCard
          icon={<CalendarDays size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Date"
          value={todayInfo.date}
          delta={todayInfo.dayName}
          deltaTone="neutral"
        />
      </div>

      {/* Controls */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            <select
              value={dietFilter}
              onChange={(e) => setDietFilter(e.target.value as DietTag | "All")}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              {DIET_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:ml-auto flex items-center gap-2">
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors shadow-sm shadow-gold/20"
            >
              <Plus size={14} /> Create Menu
            </button>
            <Link
              href="/mess/menu-planning"
              className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
            >
              Menu Planning Hub <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Create Menu Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white dark:bg-navy-900 rounded-xl shadow-xl max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Daily Menu</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">
                <X size={18} className="text-slate-400" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Date</label>
                <input type="date" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Menu Name</label>
                <input type="text" placeholder="e.g. Monday Regular Menu" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <div key={cat} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                    <label className="text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1 block">
                      {MEAL_ICONS[cat]} {cat}
                    </label>
                    <select className="w-full text-[11px] rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                      <option>Standard Menu</option>
                      <option>Special Menu</option>
                      <option>Light Menu</option>
                    </select>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-slate-300" />
                <span className="text-[12px] text-slate-600 dark:text-slate-300">Mark as Chef Special</span>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100 dark:border-navy-700/60">
              <button onClick={() => setShowCreateModal(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
                Cancel
              </button>
              <button onClick={() => setShowCreateModal(false)} className="rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors">
                Create Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Meal Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredSlots.map((slot) => (
          <div key={slot.category} className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{MEAL_ICONS[slot.category]}</span>
              <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{slot.category}</h3>
              {slot.chefSpecial && (
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-medium text-gold-dark dark:text-gold">
                  <Star size={10} /> Chef Special
                </span>
              )}
            </div>

            {slot.items.length > 0 ? (
              <ul className="space-y-2">
                {slot.items.map((item) => (
                  <li key={item.id} className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 truncate">
                          {item.name}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {item.dietTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-full px-1.5 py-0.5 text-[9px] font-medium bg-navy-50 text-navy-600 dark:bg-navy-700 dark:text-navy-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      {item.nutrition && (
                        <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">
                          {item.nutrition.calories} cal
                        </span>
                      )}
                    </div>
                    {item.isPopular && (
                      <span className="inline-flex items-center gap-0.5 mt-1 text-[10px] text-amber-600 dark:text-amber-400">
                        <Star size={10} /> Popular
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[12px] text-slate-400 italic py-3 text-center">
                No items match the selected diet filter
              </p>
            )}

            {slot.notes && (
              <p className="mt-2 text-[11px] text-slate-400 italic">{slot.notes}</p>
            )}
          </div>
        ))}
      </div>

      {/* Meal Timing */}
      <section className="card p-4">
        <div className="flex items-center gap-2 mb-3">
          <Clock size={16} className="text-gold" />
          <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">Meal Timing</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MEAL_TIMINGS.map((timing) => (
            <div key={timing.category} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
              <span className="text-lg">{MEAL_ICONS[timing.category]}</span>
              <div>
                <p className="text-[12px] font-medium text-slate-600 dark:text-slate-300">{timing.category}</p>
                <p className="text-[10px] text-slate-400">{timing.startTime} - {timing.endTime}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <Link
          href="/mess/weekly-menu"
          className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
        >
          <ArrowRight size={14} /> Weekly Menu
        </Link>
        <Link
          href="/mess/menu-planning"
          className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
        >
          Menu Planning Hub <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
