"use client";

import { useState, useMemo } from "react";
import {
  Sparkles,
  Sun,
  Snowflake,
  Cloud,
  Flower2,
  CalendarDays,
  UtensilsCrossed,
  ArrowLeft,
  ArrowRight,
  Search,
  Coffee,
  Moon,
  Star,
  ChefHat,
} from "lucide-react";
import {
  MEAL_ICONS,
  MENU_ITEMS,
  type MealCategory,
  type MenuItem,
} from "@/lib/data/menu-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

const categories: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

interface SeasonalMenu {
  id: string;
  season: string;
  seasonLabel: string;
  icon: React.ReactNode;
  description: string;
  months: string;
  breakfast: string[];
  lunch: string[];
  snacks: string[];
  dinner: string[];
  notes: string;
}

const SEASONS: SeasonalMenu[] = [
  {
    id: "season-summer",
    season: "summer",
    seasonLabel: "Summer Menu",
    icon: <Sun size={20} className="text-amber-500" />,
    description: "Light, hydrating meals with fresh seasonal fruits and vegetables. Focus on cooling foods like curd, buttermilk, and fresh salads.",
    months: "March - June",
    breakfast: ["MI-004", "MI-002", "MI-006", "MI-007"],
    lunch: ["MI-106", "MI-102", "MI-103", "MI-109", "MI-107"],
    snacks: ["MI-202", "MI-205", "MI-203"],
    dinner: ["MI-304", "MI-306", "MI-302", "MI-107"],
    notes: "Include seasonal fruits like mango, watermelon, and cucumber in meals. Serve buttermilk with lunch.",
  },
  {
    id: "season-monsoon",
    season: "monsoon",
    seasonLabel: "Monsoon Menu",
    icon: <Cloud size={20} className="text-blue-500" />,
    description: "Warm, comforting meals with immune-boosting ingredients. Focus on hot soups, pakoras, and ginger-infused dishes.",
    months: "July - September",
    breakfast: ["MI-001", "MI-008", "MI-003", "MI-005"],
    lunch: ["MI-101", "MI-105", "MI-110", "MI-104", "MI-107"],
    snacks: ["MI-201", "MI-204", "MI-206", "MI-203"],
    dinner: ["MI-301", "MI-303", "MI-308", "MI-305", "MI-107"],
    notes: "Avoid raw salads. Include ginger tea, soups, and fried snacks. Focus on warm, freshly cooked meals.",
  },
  {
    id: "season-autumn",
    season: "autumn",
    seasonLabel: "Autumn Menu",
    icon: <Flower2 size={20} className="text-orange-500" />,
    description: "Balanced meals with seasonal vegetables like pumpkin, bottle gourd, and leafy greens. Mild spices for gentle detox.",
    months: "October - November",
    breakfast: ["MI-003", "MI-002", "MI-004", "MI-006"],
    lunch: ["MI-109", "MI-106", "MI-102", "MI-103", "MI-107"],
    snacks: ["MI-205", "MI-202", "MI-206", "MI-203"],
    dinner: ["MI-304", "MI-302", "MI-306", "MI-307", "MI-107"],
    notes: "Incorporate seasonal gourds and leafy vegetables. Lightly spiced meals for digestive health.",
  },
  {
    id: "season-winter",
    season: "winter",
    seasonLabel: "Winter Menu",
    icon: <Snowflake size={20} className="text-cyan-500" />,
    description: "Hearty, warming meals with rich spices and proteins. Focus on hot, energy-dense foods to keep warm.",
    months: "December - February",
    breakfast: ["MI-001", "MI-008", "MI-005", "MI-007"],
    lunch: ["MI-101", "MI-105", "MI-108", "MI-110", "MI-104"],
    snacks: ["MI-201", "MI-204", "MI-208", "MI-206"],
    dinner: ["MI-301", "MI-303", "MI-305", "MI-308", "MI-107"],
    notes: "Include dry fruits, nuts, sesame seeds in meals. Serve warm milk, soups, and protein-rich dishes.",
  },
];

function getSeasonForDate(): string {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 5) return "summer";
  if (month >= 6 && month <= 8) return "monsoon";
  if (month >= 9 && month <= 10) return "autumn";
  return "winter";
}

const getItemName = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.name || id;
const getItemDetails = (id: string) => MENU_ITEMS.find((m) => m.id === id);

export default function SeasonalMenuPage() {
  const [selectedSeason, setSelectedSeason] = useState<string>(getSeasonForDate());
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSeasons = useMemo(() => {
    if (!searchQuery) return SEASONS;
    return SEASONS.filter(
      (s) =>
        s.seasonLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.months.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const currentSeason = SEASONS.find((s) => s.season === selectedSeason);

  const totalItems = currentSeason
    ? currentSeason.breakfast.length +
      currentSeason.lunch.length +
      currentSeason.snacks.length +
      currentSeason.dinner.length
    : 0;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Seasonal Menus" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<Sparkles size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Seasons"
          value={String(SEASONS.length)}
          delta="Annual rotation"
          deltaTone="neutral"
        />
        <StatCard
          icon={<CalendarDays size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Current Season"
          value={currentSeason?.seasonLabel ?? "—"}
          delta={currentSeason?.months ?? ""}
          deltaTone="neutral"
        />
        <StatCard
          icon={<UtensilsCrossed size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Seasonal Items"
          value={String(totalItems)}
          delta="In current menu"
          deltaTone="neutral"
        />
        <StatCard
          icon={<ChefHat size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Variety"
          value="4 Seasons"
          delta="Rotating menus"
          deltaTone="up"
        />
      </div>

      {/* Search & Nav */}
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search seasons..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
          </div>
          <Link
            href="/mess/special-menu"
            className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            <ArrowLeft size={14} /> Festival Menus
          </Link>
          <Link
            href="/mess/menu-planning"
            className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            Menu Planning Hub <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Season Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {SEASONS.map((season) => {
          const isActive = selectedSeason === season.season;
          const isCurrent = season.season === getSeasonForDate();
          return (
            <button
              key={season.id}
              onClick={() => setSelectedSeason(season.season)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-[12px] font-medium transition-all whitespace-nowrap ${
                isActive
                  ? "bg-gold text-navy-950 shadow-sm shadow-gold/20"
                  : "bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-700"
              }`}
            >
              {season.icon}
              {season.seasonLabel}
              {isCurrent && (
                <span className="inline-flex items-center rounded-full bg-white/30 px-1.5 py-0.5 text-[9px] font-semibold">
                  Now
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Current Season Details */}
      {currentSeason && (
        <>
          {/* Season Overview */}
          <section className="card p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl gold-gradient/10 flex items-center justify-center shrink-0">
                {currentSeason.icon}
              </div>
              <div className="flex-1">
                <h2 className="text-[16px] font-bold text-slate-800 dark:text-white">
                  {currentSeason.seasonLabel}
                </h2>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {currentSeason.months} · {totalItems} meal items
                </p>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {currentSeason.description}
                </p>
              </div>
            </div>
            {currentSeason.notes && (
              <div className="mt-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
                <p className="text-[12px] text-amber-700 dark:text-amber-300">
                  <span className="font-semibold">🍽️ Chef's Note:</span> {currentSeason.notes}
                </p>
              </div>
            )}
          </section>

          {/* Seasonal Meal Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(["breakfast", "lunch", "snacks", "dinner"] as const).map((meal) => {
              const items = currentSeason[meal];
              const mealLabel = meal.charAt(0).toUpperCase() + meal.slice(1);
              const mealIcon = MEAL_ICONS[mealLabel as MealCategory];
              return (
                <div key={meal} className="card p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{mealIcon}</span>
                    <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">
                      {mealLabel}
                    </h3>
                    <span className="ml-auto text-[11px] text-slate-400">{items.length} items</span>
                  </div>
                  <div className="space-y-2">
                    {items.map((itemId) => {
                      const item = getItemDetails(itemId);
                      if (!item) return null;
                      return (
                        <div
                          key={itemId}
                          className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50"
                        >
                          <div className="flex items-start justify-between">
                            <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200">
                              {item.name}
                            </p>
                            {item.nutrition && (
                              <span className="text-[10px] text-slate-400 ml-1">
                                {item.nutrition.calories} cal
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-0.5">
                            {item.dietTags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex rounded-full px-1.5 py-0.5 text-[8px] font-medium bg-navy-50 text-navy-600 dark:bg-navy-700 dark:text-navy-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          {item.isPopular && (
                            <span className="inline-flex items-center gap-0.5 mt-0.5 text-[9px] text-amber-600">
                              <Star size={9} /> Popular
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
        </>
      )}

      {/* All Seasons Comparison */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
          All Seasons Overview
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-3 py-3 font-semibold">Season</th>
                <th className="px-3 py-3 font-semibold">Months</th>
                <th className="px-3 py-3 font-semibold">Breakfast</th>
                <th className="px-3 py-3 font-semibold">Lunch</th>
                <th className="px-3 py-3 font-semibold">Snacks</th>
                <th className="px-3 py-3 font-semibold">Dinner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {SEASONS.map((season) => {
                const isCurrent = season.season === getSeasonForDate();
                return (
                  <tr
                    key={season.id}
                    className={`text-[12px] text-slate-600 dark:text-slate-300 ${
                      isCurrent ? "bg-gold/5" : ""
                    }`}
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        {season.icon}
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {season.seasonLabel}
                        </span>
                        {isCurrent && (
                          <span className="inline-flex items-center rounded-full bg-gold/10 px-2 py-0.5 text-[9px] text-gold-dark dark:text-gold">
                            Current
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-slate-500">{season.months}</td>
                    <td className="px-3 py-3">{season.breakfast.length} items</td>
                    <td className="px-3 py-3">{season.lunch.length} items</td>
                    <td className="px-3 py-3">{season.snacks.length} items</td>
                    <td className="px-3 py-3">{season.dinner.length} items</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

