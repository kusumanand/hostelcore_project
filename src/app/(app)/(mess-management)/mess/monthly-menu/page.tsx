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
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from "lucide-react";
import {
  CURRENT_WEEK_PLAN,
  FESTIVAL_MENUS,
  SPECIAL_MENUS,
  MEAL_ICONS,
  getTodayInfo,
  type MealCategory,
  type DailyMealPlan,
} from "@/lib/data/menu-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

// Generate month data from existing weekly plan pattern
function generateMonthData(year: number, month: number): DailyMealPlan[] {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const plans: DailyMealPlan[] = [];
  const sourceDays = CURRENT_WEEK_PLAN.days;

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    const sourceDay = sourceDays[d.getDay()];
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    plans.push({
      ...sourceDay,
      id: `DMP-${yyyy}${mm}${dd}`,
      date: `${yyyy}-${mm}-${dd}`,
      dayName: dayNames[d.getDay()],
    });
  }
  return plans;
}

export default function MonthlyMenuPage() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(today.getDate());

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const monthPlans = useMemo(() => generateMonthData(year, month), [month, year]);

  // Find festivals and special events in this month
  const monthEvents = useMemo(() => {
    return [...FESTIVAL_MENUS, ...SPECIAL_MENUS].filter((fm) => {
      const d = new Date(fm.date);
      return d.getMonth() === month && d.getFullYear() === year;
    });
  }, [month, year]);

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(year - 1); }
    else setMonth(month - 1);
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(year + 1); }
    else setMonth(month + 1);
    setSelectedDay(null);
  };

  const selectedPlan = selectedDay
    ? monthPlans.find((p) => parseInt(p.date.slice(-2)) === selectedDay)
    : null;

  const selectedDateStr = selectedDay
    ? `${monthNames[month]} ${selectedDay}, ${year}`
    : "";

  // Count stats
  const totalMealItems = monthPlans.reduce(
    (sum, d) => sum + d.slots.reduce((s, sl) => s + sl.items.length, 0),
    0
  );
  const specialDays = monthEvents.length;
  const chefSpecials = monthPlans.filter((d) =>
    d.slots.some((s) => s.chefSpecial)
  ).length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Monthly Menu" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<CalendarDays size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Month"
          value={`${monthNames[month]} ${year}`}
          delta={`${daysInMonth} days`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<UtensilsCrossed size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Meals"
          value={String(totalMealItems)}
          delta="Items this month"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Sparkles size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Special Events"
          value={String(specialDays)}
          delta="Festivals & events"
          deltaTone="up"
        />
        <StatCard
          icon={<Star size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Chef Special Days"
          value={String(chefSpecials)}
          delta="This month"
          deltaTone="neutral"
        />
      </div>

      {/* Month Navigation */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={prevMonth}
            className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
          >
            <ChevronLeft size={14} /> {month === 0 ? "December" : monthNames[month - 1]}
          </button>

          <h2 className="text-[16px] font-bold text-slate-800 dark:text-white">
            {monthNames[month]} {year}
          </h2>

          <button
            onClick={nextMonth}
            className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
          >
            {month === 11 ? "January" : monthNames[month + 1]} <ChevronRight size={14} />
          </button>
        </div>

<div className="mt-3 flex items-center justify-between">
          <Link
            href="/mess/menu-planning"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            <ArrowLeft size={14} /> Menu Planning Hub
          </Link>
          <button
            className="flex items-center gap-1.5 rounded-lg bg-gold px-3 py-1.5 text-[11px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors shadow-sm shadow-gold/20"
          >
            <Plus size={14} /> Create Menu
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="card overflow-hidden">
        <div className="grid grid-cols-7 gap-px bg-slate-200 dark:bg-navy-700/60">
          {weekDays.map((d) => (
            <div
              key={d}
              className="bg-slate-50 dark:bg-navy-800/70 px-2 py-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 text-center"
            >
              {d}
            </div>
          ))}

          {/* Empty cells before first day */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="bg-white dark:bg-navy-900 min-h-[90px] p-1" />
          ))}

          {/* Day cells */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const plan = monthPlans.find((p) => parseInt(p.date.slice(-2)) === day);
            const isToday =
              day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const isSelected = selectedDay === day;
            const dayEvents = monthEvents.filter((e) => {
              const d = new Date(e.date);
              return d.getDate() === day;
            });
            const hasChefSpecial = plan?.slots.some((s) => s.chefSpecial);

            return (
              <div
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`bg-white dark:bg-navy-900 min-h-[90px] p-1.5 cursor-pointer transition-all hover:bg-gold/5 border-t border-slate-50 dark:border-navy-800 ${
                  isSelected
                    ? "ring-2 ring-gold bg-gold/5"
                    : isToday
                    ? "ring-2 ring-gold/40"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-medium ${
                      isToday
                        ? "bg-gold text-navy-950"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {day}
                  </span>
                  {hasChefSpecial && (
                    <Star size={10} className="text-gold" />
                  )}
                </div>

                {/* Meal Preview - Show first meal items */}
                {plan && (
                  <div className="mt-1 space-y-0.5">
                    {plan.slots.slice(0, 2).map((slot) => (
                      <div key={slot.category} className="flex items-center gap-0.5">
                        <span className="text-[8px]">{MEAL_ICONS[slot.category]}</span>
                        <span className="text-[8px] text-slate-500 dark:text-slate-400 truncate">
                          {slot.items[0]?.name.slice(0, 12)}...
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Events */}
                {dayEvents.map((e) => (
                  <div
                    key={e.id}
                    className="mt-0.5 px-1 py-0.5 rounded bg-amber-50 dark:bg-amber-500/10 text-[8px] text-amber-700 dark:text-amber-300 truncate leading-tight"
                    title={e.name}
                  >
                    🎉 {e.festival}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day Detail */}
      {selectedPlan && (
        <section className="card p-5">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-1">
            {selectedPlan.dayName} · {selectedDateStr}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
            {selectedPlan.slots.map((slot) => (
              <div key={slot.category} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{MEAL_ICONS[slot.category]}</span>
                  <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                    {slot.category}
                  </h4>
                  {slot.chefSpecial && (
                    <Star size={12} className="text-gold ml-auto" />
                  )}
                </div>
                <ul className="space-y-1">
                  {slot.items.map((item) => (
                    <li key={item.id} className="text-[12px] text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-gold shrink-0 mt-1.5" />
                      <div>
                        <span>{item.name}</span>
                        {item.nutrition && (
                          <span className="text-[10px] text-slate-400 ml-1">
                            {item.nutrition.calories} cal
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

      {/* Events This Month */}
      {monthEvents.length > 0 && (
        <section className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-gold" />
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
              Special Events in {monthNames[month]}
            </h3>
          </div>
          <div className="space-y-3">
            {monthEvents.map((event) => (
              <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                <div className="w-8 h-8 rounded-lg gold-gradient/10 flex items-center justify-center shrink-0">
                  <Sparkles size={16} className="text-gold" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                      {event.name}
                    </h4>
                    <span className="text-[11px] text-slate-500">{event.date}</span>
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{event.festival}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{event.description}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[11px] text-slate-500">🍽️ {event.cuisine}</span>
                    <span className="text-[11px] text-slate-500">💰 {event.estimatedBudget}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="flex items-center justify-center gap-4">
        <Link
          href="/mess/weekly-menu"
          className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
        >
          <ArrowLeft size={14} /> Weekly Menu
        </Link>
        <Link
          href="/mess/special-menu"
          className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
        >
          Festival & Special Menu <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
