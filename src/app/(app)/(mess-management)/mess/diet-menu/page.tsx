"use client";

import { useState, useMemo } from "react";
import {
  Salad,
  Sun,
  Moon,
  Cloud,
  Star,
  ChefHat,
  ArrowLeft,
  ArrowRight,
  UtensilsCrossed,
  Clock,
  Sparkles,
  Search,
  Heart,
  Apple,
  Flame,
  Leaf,
  Wheat,
  Users,
  Plus,
} from "lucide-react";
import {
  DIET_PLANS,
  MEAL_ICONS,
  type DietPlan,
  type DietTag,
  type MealCategory,
} from "@/lib/data/menu-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

const DIET_ICONS: Record<string, React.ReactNode> = {
  Diabetic: <Heart size={16} className="text-blue-500" />,
  "High-Protein": <Flame size={16} className="text-purple-500" />,
  "Low-Fat": <Leaf size={16} className="text-cyan-500" />,
  Jain: <Apple size={16} className="text-amber-500" />,
  Vegan: <Wheat size={16} className="text-lime-500" />,
};

const categories: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

export default function DietMenuPage() {
  const [selectedDiet, setSelectedDiet] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDiets = useMemo(() => {
    return DIET_PLANS.filter(
      (d) =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.dietType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.suitableFor.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  const selectedDietPlan = selectedDiet
    ? DIET_PLANS.find((d) => d.id === selectedDiet)
    : null;

  const totalResidents = DIET_PLANS.reduce(
    (sum, d) => sum + d.suitableFor.length,
    0
  );

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Diet Menu" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<Salad size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Diet Plans"
          value={String(DIET_PLANS.length)}
          delta="Special diets"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Heart size={18} />}
          iconColor="#DC2626"
          iconBg="#FEE2E2"
          label="Diet Types"
          value={String(new Set(DIET_PLANS.map((d) => d.dietType)).size)}
          delta="Categories"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Users size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Suitable For"
          value={String(totalResidents)}
          delta="Resident groups"
          deltaTone="neutral"
        />
        <StatCard
          icon={<ChefHat size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Avg. Calories"
          value={String(Math.round(DIET_PLANS.reduce((s, d) => s + (d.dailyCalorieTarget ?? 0), 0) / DIET_PLANS.length))}
          delta="Per day / plan"
          deltaTone="neutral"
        />
      </div>

      {/* Search & Nav */}
      <div className="card p-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search diet plans..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
          </div>
<button
            className="flex items-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors shadow-sm shadow-gold/20"
          >
            <Plus size={14} /> Create Menu
          </button>
          <Link
            href="/mess/special-menu"
            className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            <ArrowLeft size={14} /> Festival & Special Menu
          </Link>
          <Link
            href="/mess/menu-planning"
            className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            Menu Planning Hub <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Diet Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredDiets.map((plan) => {
          const isSelected = selectedDiet === plan.id;
          return (
            <div
              key={plan.id}
              onClick={() => setSelectedDiet(isSelected ? null : plan.id)}
              className={`card p-5 cursor-pointer transition-all ${
                isSelected ? "ring-2 ring-gold" : "hover:shadow-md"
              }`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center">
                  {DIET_ICONS[plan.dietType] ?? <Salad size={20} className="text-gold" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">
                      {plan.name}
                    </h3>
                    <span className="inline-flex items-center rounded-full bg-gold/10 px-2 py-0.5 text-[9px] font-medium text-gold-dark dark:text-gold">
                      {plan.dietType}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {plan.dailyCalorieTarget} calories / day
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-3">
                {plan.description}
              </p>

              {/* Suitable For */}
              <div className="mb-3">
                <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                  Suitable For
                </p>
                <div className="flex flex-wrap gap-1">
                  {plan.suitableFor.map((s) => (
                    <span
                      key={s}
                      className="inline-flex rounded-full bg-navy-50 dark:bg-navy-700 px-2 py-0.5 text-[10px] text-navy-600 dark:text-navy-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Meal Plan Preview */}
              <div className="grid grid-cols-2 gap-2">
                {plan.mealPlans.map((slot) => (
                  <div
                    key={slot.category}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50"
                  >
                    <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                      {MEAL_ICONS[slot.category]} {slot.category}
                    </p>
                    {slot.items.map((item) => (
                      <p key={item.id} className="text-[10px] text-slate-600 dark:text-slate-300 truncate">
                        • {item.name}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Diet Full Detail */}
      {selectedDietPlan && (
        <section className="card p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center">
              {DIET_ICONS[selectedDietPlan.dietType] ?? <Salad size={20} className="text-gold" />}
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
                {selectedDietPlan.name} - Full Meal Plan
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] text-slate-500">
                  {selectedDietPlan.dailyCalorieTarget} calories / day
                </span>
                <span className="inline-flex items-center rounded-full bg-gold/10 px-2 py-0.5 text-[9px] font-medium text-gold-dark dark:text-gold">
                  {selectedDietPlan.dietType}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {selectedDietPlan.mealPlans.map((slot) => (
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
                        <div className="flex items-center gap-2 mt-1 text-[9px] text-slate-400">
                          <span>{item.nutrition.calories} cal</span>
                          {item.nutrition.protein && <span>P: {item.nutrition.protein}</span>}
                          {item.nutrition.carbs && <span>C: {item.nutrition.carbs}</span>}
                          {item.nutrition.fat && <span>F: {item.nutrition.fat}</span>}
                        </div>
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
    </main>
  );
}
