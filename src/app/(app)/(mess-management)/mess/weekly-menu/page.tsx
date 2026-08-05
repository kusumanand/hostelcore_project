"use client";

import { useState } from "react";
import {
  CalendarDays,
  Sun,
  Moon,
  Cloud,
  Star,
  ChefHat,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  UtensilsCrossed,
  Clock,
  Salad,
  Sparkles,
  Plus,
  X,
} from "lucide-react";
import {
  CURRENT_WEEK_PLAN,
  MEAL_ICONS,
  MENU_TEMPLATES,
  getTodayInfo,
  type MealCategory,
  type WeeklyMealPlan,
  type DailyMealPlan,
} from "@/lib/data/menu-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

const categories: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

export default function WeeklyMenuPage() {
  const [week, setWeek] = useState(CURRENT_WEEK_PLAN);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);

  const totalItems = week.days.reduce(
    (sum, day) => sum + day.slots.reduce((s, sl) => s + sl.items.length, 0),
    0
  );
  const avgCalories = Math.round(
    week.days.reduce(
      (sum, day) =>
        sum +
        day.slots.reduce((s, sl) => s + sl.items.reduce((c, i) => c + (i.nutrition?.calories ?? 0), 0), 0),
      0
    ) / 7
  );
  const chefSpecials = week.days.reduce(
    (sum, day) => sum + day.slots.filter((s) => s.chefSpecial).length,
    0
  );

  const handleCopyWeek = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedDayPlan = selectedDay
    ? week.days.find((d) => d.id === selectedDay)
    : null;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Weekly Menu" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<UtensilsCrossed size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Total Items"
          value={String(totalItems)}
          delta="7 days"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Avg. Daily Calories"
          value={String(avgCalories)}
          delta="Per person"
          deltaTone="neutral"
        />
        <StatCard
          icon={<ChefHat size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Chef Specials"
          value={String(chefSpecials)}
          delta="This week"
          deltaTone="up"
        />
        <StatCard
          icon={<CalendarDays size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Week"
          value={week.weekLabel}
          delta={`${week.startDate} - ${week.endDate}`}
          deltaTone="neutral"
        />
      </div>

      {/* Week Navigation & Actions */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <button
            className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
          >
            <ArrowLeft size={14} /> Previous Week
          </button>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-gold/10 text-[12px] font-semibold text-gold-dark dark:text-gold">
              {week.weekLabel}
            </span>
            <span className="text-[13px] text-slate-500 dark:text-slate-400">
              {week.startDate} — {week.endDate}
            </span>
          </div>

          <button
            className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
          >
            Next Week <ArrowRight size={14} />
          </button>
        </div>

{/* Actions */}
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
          <button
            onClick={handleCopyWeek}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            {copied ? "Copied!" : "Copy Week"}
          </button>
          <button
            onClick={() => setShowTemplatePicker(!showTemplatePicker)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
          >
            <Sparkles size={14} /> Apply Template
          </button>
          <button
            className="flex items-center gap-1.5 rounded-lg bg-gold px-3 py-1.5 text-[11px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors shadow-sm shadow-gold/20"
          >
            <Plus size={14} /> Create Menu
          </button>
          <Link
            href="/mess/menu-planning"
            className="ml-auto flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            Menu Planning Hub <ArrowRight size={14} />
          </Link>
        </div>

        {/* Template Picker */}
        {showTemplatePicker && (
          <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50">
            <p className="text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-2">Select Template:</p>
            <div className="flex flex-wrap gap-2">
              {MENU_TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Weekly Grid */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-slate-50 dark:bg-navy-800/70">
            <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th className="px-3 py-3 font-semibold w-20">Meal</th>
              {week.days.map((day) => (
                <th
                  key={day.id}
                  className={`px-3 py-3 font-semibold text-center cursor-pointer transition-colors ${
                    selectedDay === day.id
                      ? "bg-gold/10 text-gold-dark dark:text-gold"
                      : "hover:bg-slate-100 dark:hover:bg-navy-700/30"
                  }`}
                  onClick={() => setSelectedDay(day.id === selectedDay ? null : day.id)}
                >
                  <div className="text-[13px]">{day.dayName.slice(0, 3)}</div>
                  <div className="text-[10px] font-normal text-slate-400 dark:text-slate-500">
                    {day.date.slice(5)}
                  </div>
                  {selectedDay === day.id && (
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-gold mx-auto" />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
            {categories.map((cat) => (
              <tr key={cat} className="text-[12px] text-slate-600 dark:text-slate-300">
                <td className="px-3 py-3 font-semibold text-slate-700 dark:text-slate-200 bg-slate-50/50 dark:bg-navy-800/30">
                  <span className="mr-1.5">{MEAL_ICONS[cat]}</span>
                  {cat}
                </td>
                {week.days.map((day) => {
                  const slot = day.slots.find((s) => s.category === cat);
                  const isSelected = selectedDay === day.id;
                  return (
                    <td
                      key={day.id + cat}
                      className={`px-3 py-3 align-top ${
                        isSelected ? "bg-gold/5" : ""
                      }`}
                    >
                      {slot ? (
                        <div className="space-y-1">
                          {slot.items.map((item) => (
                            <div key={item.id} className="text-[11px] leading-tight">
                              <span className="text-slate-700 dark:text-slate-200">• {item.name}</span>
                              {item.nutrition && (
                                <span className="text-[9px] text-slate-400 ml-1">
                                  ({item.nutrition.calories} cal)
                                </span>
                              )}
                            </div>
                          ))}
                          {slot.notes && (
                            <p className="text-[9px] text-slate-400 italic mt-1">{slot.notes}</p>
                          )}
                          {slot.chefSpecial && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-gold/10 px-1.5 py-0.5 text-[9px] text-gold-dark dark:text-gold">
                              <Star size={8} /> Chef Special
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-300 dark:text-slate-600">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected Day Detail */}
      {selectedDayPlan && (
        <section className="card p-5">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
            {selectedDayPlan.dayName} · {selectedDayPlan.date} Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {selectedDayPlan.slots.map((slot) => (
              <div key={slot.category} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{MEAL_ICONS[slot.category]}</span>
                  <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                    {slot.category}
                  </h4>
                </div>
                <ul className="space-y-1">
                  {slot.items.map((item) => (
                    <li key={item.id} className="text-[12px] text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-gold shrink-0 mt-1.5" />
                      <div>
                        <span>{item.name}</span>
                        {item.nutrition && (
                          <span className="text-[10px] text-slate-400 ml-1">
                            ({item.nutrition.calories} cal)
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                {slot.notes && (
                  <p className="mt-2 text-[11px] text-slate-400 italic">{slot.notes}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
