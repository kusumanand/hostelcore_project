"use client";

import { useState, useMemo } from "react";
import {
  Sparkles,
  Star,
  ChefHat,
  CalendarDays,
  ArrowLeft,
  ArrowRight,
  UtensilsCrossed,
  Clock,
  Salad,
  Sun,
  Moon,
  Cloud,
  Search,
  DollarSign,
  Plus,
} from "lucide-react";
import {
  FESTIVAL_MENUS,
  SPECIAL_MENUS,
  MEAL_ICONS,
  type FestivalMenu,
  type MealCategory,
} from "@/lib/data/menu-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

const categories: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

export default function SpecialMenuPage() {
  const [view, setView] = useState<"festival" | "special">("festival");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);

  const menus = view === "festival" ? FESTIVAL_MENUS : SPECIAL_MENUS;

  const filteredMenus = useMemo(() => {
    return menus.filter(
      (m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.festival.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.cuisine?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [menus, searchQuery]);

  const selectedMenuData = selectedMenu
    ? menus.find((m) => m.id === selectedMenu)
    : null;

  const totalBudget = menus.reduce((sum, m) => {
    const budget = parseInt(m.estimatedBudget?.replace(/[^0-9]/g, "") ?? "0");
    return sum + budget;
  }, 0);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Festival & Special Menu" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<Sparkles size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Festival Menus"
          value={String(FESTIVAL_MENUS.length)}
          delta="Annual events"
          deltaTone="neutral"
        />
        <StatCard
          icon={<CalendarDays size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Special Events"
          value={String(SPECIAL_MENUS.length)}
          delta="This year"
          deltaTone="neutral"
        />
        <StatCard
          icon={<DollarSign size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Total Budget"
          value={`₹${(totalBudget / 1000).toFixed(1)}K`}
          delta="All events"
          deltaTone="neutral"
        />
        <StatCard
          icon={<ChefHat size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Cuisines"
          value={String(new Set(menus.map((m) => m.cuisine)).size)}
          delta="Variety offered"
          deltaTone="up"
        />
      </div>

      {/* View Toggle & Search */}
      <div className="card p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setView("festival")}
            className={`px-4 py-2 text-[12px] font-medium rounded-lg transition-colors ${
              view === "festival"
                ? "bg-gold text-navy-950"
                : "bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300"
            }`}
          >
            🎉 Festival Menus
          </button>
          <button
            onClick={() => setView("special")}
            className={`px-4 py-2 text-[12px] font-medium rounded-lg transition-colors ${
              view === "special"
                ? "bg-gold text-navy-950"
                : "bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300"
            }`}
          >
            🏆 Special Events
          </button>
<div className="relative ml-auto">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menus..."
              className="w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
          </div>
          <button
            className="flex items-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors shadow-sm shadow-gold/20"
          >
            <Plus size={14} /> Create Menu
          </button>
          <Link
            href="/mess/menu-planning"
            className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            <ArrowLeft size={14} /> Menu Planning Hub
          </Link>
        </div>
      </div>

      {/* Menu Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredMenus.map((menu) => {
          const isSelected = selectedMenu === menu.id;
          return (
            <div
              key={menu.id}
              onClick={() => setSelectedMenu(isSelected ? null : menu.id)}
              className={`card p-5 cursor-pointer transition-all ${
                isSelected ? "ring-2 ring-gold" : "hover:shadow-md"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center">
                    <Sparkles size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">
                      {menu.name}
                    </h3>
                    <p className="text-[11px] text-slate-500">{menu.festival}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {menu.cuisine}
                  </p>
                  <p className="text-[10px] text-slate-400">{menu.estimatedBudget}</p>
                </div>
              </div>

              {/* Date & Description */}
              <div className="flex items-center gap-2 mb-3">
                <CalendarDays size={12} className="text-slate-400" />
                <span className="text-[11px] text-slate-500">{menu.date}</span>
                {menu.isAnnual && (
                  <span className="ml-auto inline-flex items-center rounded-full bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 text-[9px] text-amber-700 dark:text-amber-300">
                    Annual
                  </span>
                )}
              </div>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-3">
                {menu.description}
              </p>

              {/* Meal Slots Preview */}
              <div className="grid grid-cols-2 gap-2">
                {menu.slots.map((slot) => (
                  <div
                    key={slot.category}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50"
                  >
                    <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                      {MEAL_ICONS[slot.category]} {slot.category}
                    </p>
                    <ul className="space-y-0.5">
                      {slot.items.map((item) => (
                        <li
                          key={item.id}
                          className="text-[10px] text-slate-600 dark:text-slate-300 truncate"
                        >
                          • {item.name}
                        </li>
                      ))}
                    </ul>
                    {slot.notes && (
                      <p className="text-[9px] text-slate-400 italic mt-1">{slot.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Menu Full Detail */}
      {selectedMenuData && (
        <section className="card p-5">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
            {selectedMenuData.name} - Full Menu Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {selectedMenuData.slots.map((slot) => (
              <div key={slot.category} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">{MEAL_ICONS[slot.category]}</span>
                  <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                    {slot.category}
                  </h4>
                </div>
                <div className="space-y-2">
                  {slot.items.map((item) => (
                    <div key={item.id} className="p-2 rounded bg-slate-50 dark:bg-navy-800/50">
                      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200">
                        {item.name}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.dietTags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex rounded-full px-1.5 py-0.5 text-[8px] font-medium bg-navy-50 text-navy-600 dark:bg-navy-700 dark:text-navy-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {item.nutrition && (
                        <p className="text-[9px] text-slate-400 mt-1">
                          {item.nutrition.calories} cal
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                {slot.notes && (
                  <p className="mt-2 text-[11px] text-slate-400 italic">{slot.notes}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <Link
          href="/mess/monthly-menu"
          className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
        >
          <ArrowLeft size={14} /> Monthly Menu
        </Link>
        <Link
          href="/mess/diet-menu"
          className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
        >
          Diet Plans <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
