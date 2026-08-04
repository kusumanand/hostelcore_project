"use client";

import { useState, useMemo } from "react";
import {
  CalendarDays,
  UtensilsCrossed,
  ArrowRight,
  Sun,
  Moon,
  Cloud,
  Sparkles,
  Salad,
  ChefHat,
  ClipboardList,
  Search,
  Clock,
  Filter,
  Star,
  Plus,
  X,
  Trash2,
  Edit3,
  Check,
  List,
  LayoutGrid,
  Eye,
  EyeOff,
  AlertCircle,
  MoreHorizontal,
} from "lucide-react";
import {
  getMenuStats,
  TODAY_PLAN,
  CURRENT_WEEK_PLAN,
  FESTIVAL_MENUS,
  SPECIAL_MENUS,
  DIET_PLANS,
  MENU_TEMPLATES,
  MEAL_TIMINGS,
  MEAL_ICONS,
  getTodayInfo,
  MENU_ITEMS,
  type MealCategory,
  type DailyMealPlan,
  type WeeklyMealPlan,
  type FestivalMenu,
  type DietPlan,
  type MenuItem,
  type MenuType,
  type DietTag,
} from "@/lib/data/menu-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

// ============================================================
// Types for created menus
// ============================================================
interface CreatedDailyMenu {
  id: string;
  name: string;
  date: string;
  menuType: MenuType;
  breakfast: string[];
  lunch: string[];
  snacks: string[];
  dinner: string[];
  notes: string;
  createdAt: string;
}

interface CreatedWeeklyMenu {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  days: {
    dayName: string;
    breakfast: string[];
    lunch: string[];
    snacks: string[];
    dinner: string[];
  }[];
  notes: string;
  createdAt: string;
}

interface CreatedFestivalMenu {
  id: string;
  name: string;
  festival: string;
  date: string;
  cuisine: string;
  description: string;
  breakfast: string[];
  lunch: string[];
  snacks: string[];
  dinner: string[];
  notes: string;
  createdAt: string;
}

interface CreatedDietPlan {
  id: string;
  name: string;
  dietType: DietTag;
  description: string;
  dailyCalorieTarget: number;
  suitableFor: string;
  breakfast: string[];
  lunch: string[];
  snacks: string[];
  dinner: string[];
  notes: string;
  createdAt: string;
}

type HubTab = "overview" | "daily" | "weekly" | "monthly" | "festival" | "diet" | "templates";

const TABS: { id: HubTab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <ClipboardList size={14} /> },
  { id: "daily", label: "Daily Menu", icon: <Sun size={14} /> },
  { id: "weekly", label: "Weekly", icon: <CalendarDays size={14} /> },
  { id: "monthly", label: "Monthly", icon: <CalendarDays size={14} /> },
  { id: "festival", label: "Festival & Special", icon: <Sparkles size={14} /> },
  { id: "diet", label: "Diet Plans", icon: <Salad size={14} /> },
  { id: "templates", label: "Templates", icon: <ClipboardList size={14} /> },
];

const categories: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

const DIET_TAGS: DietTag[] = ["Veg", "Non-Veg", "Vegan", "Jain", "Diabetic", "High-Protein", "Low-Fat"];

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// ============================================================
// Generate unique ID
// ============================================================
function generateId(): string {
  return `MENU-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// ============================================================
// Main Page Component
// ============================================================
export default function MenuPlanningPage() {
  const [activeTab, setActiveTab] = useState<HubTab>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createMenuType, setCreateMenuType] = useState<"Daily" | "Weekly" | "Festival" | "Diet">("Daily");

  // Stores for created menus
  const [dailyMenus, setDailyMenus] = useState<CreatedDailyMenu[]>([]);
  const [weeklyMenus, setWeeklyMenus] = useState<CreatedWeeklyMenu[]>([]);
  const [festivalMenus, setFestivalMenus] = useState<CreatedFestivalMenu[]>([]);
  const [dietPlans, setDietPlans] = useState<CreatedDietPlan[]>([]);

  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const stats = getMenuStats();
  const todayInfo = getTodayInfo();

  const totalCreatedMenus = dailyMenus.length + weeklyMenus.length + festivalMenus.length + dietPlans.length;

  const showToast = (msg: string) => {
    setSuccessMessage(msg);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  // Filter daily menus
  const filteredDailyMenus = useMemo(() => {
    if (!searchQuery) return dailyMenus;
    return dailyMenus.filter(
      (m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.date.includes(searchQuery)
    );
  }, [searchQuery, dailyMenus]);

  // Filter weekly menus
  const filteredWeeklyMenus = useMemo(() => {
    if (!searchQuery) return weeklyMenus;
    return weeklyMenus.filter(
      (m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.startDate.includes(searchQuery)
    );
  }, [searchQuery, weeklyMenus]);

  // Filter festival menus
  const filteredFestivalMenus = useMemo(() => {
    if (!searchQuery) return festivalMenus;
    return festivalMenus.filter(
      (m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.festival.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, festivalMenus]);

  // Filter diet plans
  const filteredDietPlans = useMemo(() => {
    if (!searchQuery) return dietPlans;
    return dietPlans.filter(
      (m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.dietType.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, dietPlans]);

  const handleCreateMenu = (data: any) => {
    if (createMenuType === "Daily") {
      setDailyMenus((prev) => [data as CreatedDailyMenu, ...prev]);
      showToast(`Daily menu "${data.name}" created successfully!`);
    } else if (createMenuType === "Weekly") {
      setWeeklyMenus((prev) => [data as CreatedWeeklyMenu, ...prev]);
      showToast(`Weekly menu "${data.name}" created successfully!`);
    } else if (createMenuType === "Festival") {
      setFestivalMenus((prev) => [data as CreatedFestivalMenu, ...prev]);
      showToast(`Festival menu "${data.name}" created successfully!`);
    } else if (createMenuType === "Diet") {
      setDietPlans((prev) => [data as CreatedDietPlan, ...prev]);
      showToast(`Diet plan "${data.name}" created successfully!`);
    }
    setShowCreateModal(false);
  };

  const handleDeleteMenu = (type: "Daily" | "Weekly" | "Festival" | "Diet", id: string) => {
    if (type === "Daily") setDailyMenus((prev) => prev.filter((m) => m.id !== id));
    else if (type === "Weekly") setWeeklyMenus((prev) => prev.filter((m) => m.id !== id));
    else if (type === "Festival") setFestivalMenus((prev) => prev.filter((m) => m.id !== id));
    else if (type === "Diet") setDietPlans((prev) => prev.filter((m) => m.id !== id));
    showToast("Menu deleted successfully!");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Menu Planning" />

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-5 right-5 z-[100] animate-in slide-in-from-right-2">
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-lg px-4 py-3 shadow-lg">
            <Check size={16} className="text-emerald-600 dark:text-emerald-400" />
            <span className="text-[12px] font-medium text-emerald-700 dark:text-emerald-300">
              {successMessage}
            </span>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard
          icon={<UtensilsCrossed size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Total Items"
          value={String(stats.totalMenuItems)}
          delta="In database"
          deltaTone="neutral"
        />
        <StatCard
          icon={<ChefHat size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Active Templates"
          value={String(stats.activeTemplates)}
          delta="Menu rotations"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Sparkles size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Festivals Planned"
          value={String(stats.festivalsPlanned + festivalMenus.length)}
          delta="Upcoming"
          deltaTone="up"
        />
        <StatCard
          icon={<Salad size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Diet Plans"
          value={String(stats.dietPlans + dietPlans.length)}
          delta="Special diets"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Sun size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Meals Today"
          value={String(stats.mealsToday)}
          delta={todayInfo.date}
          deltaTone="neutral"
        />
        <StatCard
          icon={<Filter size={18} />}
          iconColor="#DC2626"
          iconBg="#FEE2E2"
          label="Categories"
          value={String(stats.categoriesCovered)}
          delta="Meal categories"
          deltaTone="neutral"
        />
      </div>

      {/* Create Menu Button & Search */}
      <div className="card p-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCreateMenuType("Daily");
                setShowCreateModal(true);
              }}
              className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors shadow-sm shadow-gold/20"
            >
              <Plus size={16} /> Create Menu
            </button>
            {totalCreatedMenus > 0 && (
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {totalCreatedMenus} custom menu{totalCreatedMenus !== 1 ? "s" : ""} created
              </span>
            )}
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menus..."
              className="w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
          </div>
        </div>
      </div>

      {/* Create Menu Modal */}
      {showCreateModal && (
        <CreateMenuModal
          menuType={createMenuType}
          setMenuType={setCreateMenuType}
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateMenu}
        />
      )}

      {/* Tab Navigation */}
      <div className="border-b border-slate-100 dark:border-navy-700/60">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-gold text-gold dark:text-gold"
                  : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <OverviewTab
          todayInfo={todayInfo}
          dailyMenus={dailyMenus}
          weeklyMenus={weeklyMenus}
          festivalMenus={festivalMenus}
          dietPlans={dietPlans}
        />
      )}
      {activeTab === "daily" && (
        <DailyTab
          createdMenus={filteredDailyMenus}
          onDelete={(id) => handleDeleteMenu("Daily", id)}
        />
      )}
      {activeTab === "weekly" && (
        <WeeklyTab
          createdMenus={filteredWeeklyMenus}
          onDelete={(id) => handleDeleteMenu("Weekly", id)}
        />
      )}
      {activeTab === "monthly" && <MonthlyTab />}
      {activeTab === "festival" && (
        <FestivalTab
          createdMenus={filteredFestivalMenus}
          onDelete={(id) => handleDeleteMenu("Festival", id)}
        />
      )}
      {activeTab === "diet" && (
        <DietTab
          createdPlans={filteredDietPlans}
          onDelete={(id) => handleDeleteMenu("Diet", id)}
        />
      )}
      {activeTab === "templates" && <TemplatesTab />}
    </main>
  );
}

// ============================================================
// CREATE MENU MODAL
// ============================================================
function CreateMenuModal({
  menuType,
  setMenuType,
  onClose,
  onCreate,
}: {
  menuType: "Daily" | "Weekly" | "Festival" | "Diet";
  setMenuType: (t: "Daily" | "Weekly" | "Festival" | "Diet") => void;
  onClose: () => void;
  onCreate: (data: any) => void;
}) {
  const todayInfo = getTodayInfo();

  // Daily Menu State
  const [dailyName, setDailyName] = useState("");
  const [dailyDate, setDailyDate] = useState(todayInfo.date);
  const [dailyNotes, setDailyNotes] = useState("");
  const [dailyBreakfast, setDailyBreakfast] = useState<string[]>([]);
  const [dailyLunch, setDailyLunch] = useState<string[]>([]);
  const [dailySnacks, setDailySnacks] = useState<string[]>([]);
  const [dailyDinner, setDailyDinner] = useState<string[]>([]);

  // Weekly Menu State
  const [weeklyName, setWeeklyName] = useState("");
  const [weeklyStartDate, setWeeklyStartDate] = useState(todayInfo.date);
  const [weeklyNotes, setWeeklyNotes] = useState("");
  const [weeklyDays, setWeeklyDays] = useState(
    DAYS_OF_WEEK.map((day) => ({
      dayName: day,
      breakfast: [] as string[],
      lunch: [] as string[],
      snacks: [] as string[],
      dinner: [] as string[],
    }))
  );

  // Festival Menu State
  const [festivalName, setFestivalName] = useState("");
  const [festivalFestival, setFestivalFestival] = useState("");
  const [festivalDate, setFestivalDate] = useState(todayInfo.date);
  const [festivalCuisine, setFestivalCuisine] = useState("");
  const [festivalDescription, setFestivalDescription] = useState("");
  const [festivalNotes, setFestivalNotes] = useState("");
  const [festivalBreakfast, setFestivalBreakfast] = useState<string[]>([]);
  const [festivalLunch, setFestivalLunch] = useState<string[]>([]);
  const [festivalSnacks, setFestivalSnacks] = useState<string[]>([]);
  const [festivalDinner, setFestivalDinner] = useState<string[]>([]);

  // Diet Plan State
  const [dietName, setDietName] = useState("");
  const [dietType, setDietType] = useState<DietTag>("Veg");
  const [dietDescription, setDietDescription] = useState("");
  const [dietCalories, setDietCalories] = useState(2000);
  const [dietSuitableFor, setDietSuitableFor] = useState("");
  const [dietNotes, setDietNotes] = useState("");
  const [dietBreakfast, setDietBreakfast] = useState<string[]>([]);
  const [dietLunch, setDietLunch] = useState<string[]>([]);
  const [dietSnacks, setDietSnacks] = useState<string[]>([]);
  const [dietDinner, setDietDinner] = useState<string[]>([]);

  const [error, setError] = useState("");

  // Get available menu items by category
  const breakfastItems = MENU_ITEMS.filter((m) => m.category === "Breakfast");
  const lunchItems = MENU_ITEMS.filter((m) => m.category === "Lunch");
  const snacksItems = MENU_ITEMS.filter((m) => m.category === "Snacks");
  const dinnerItems = MENU_ITEMS.filter((m) => m.category === "Dinner");

  const toggleItem = (arr: string[], setArr: (v: string[]) => void, itemId: string) => {
    if (arr.includes(itemId)) {
      setArr(arr.filter((id) => id !== itemId));
    } else {
      setArr([...arr, itemId]);
    }
  };

  const getItemName = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.name || id;

  const handleSubmit = () => {
    setError("");

    if (menuType === "Daily") {
      if (!dailyName.trim()) { setError("Please enter a menu name."); return; }
      if (dailyBreakfast.length === 0 && dailyLunch.length === 0 && dailySnacks.length === 0 && dailyDinner.length === 0) {
        setError("Please select at least one meal item.");
        return;
      }
      onCreate({
        id: generateId(),
        name: dailyName,
        date: dailyDate,
        menuType: "Daily" as MenuType,
        breakfast: dailyBreakfast,
        lunch: dailyLunch,
        snacks: dailySnacks,
        dinner: dailyDinner,
        notes: dailyNotes,
        createdAt: new Date().toISOString(),
      } as CreatedDailyMenu);
    } else if (menuType === "Weekly") {
      if (!weeklyName.trim()) { setError("Please enter a weekly menu name."); return; }
      const endDate = new Date(weeklyStartDate);
      endDate.setDate(endDate.getDate() + 6);
      const endDateStr = endDate.toISOString().split("T")[0];
      onCreate({
        id: generateId(),
        name: weeklyName,
        startDate: weeklyStartDate,
        endDate: endDateStr,
        days: weeklyDays,
        notes: weeklyNotes,
        createdAt: new Date().toISOString(),
      } as CreatedWeeklyMenu);
    } else if (menuType === "Festival") {
      if (!festivalName.trim() || !festivalFestival.trim()) {
        setError("Please enter menu name and festival name.");
        return;
      }
      onCreate({
        id: generateId(),
        name: festivalName,
        festival: festivalFestival,
        date: festivalDate,
        cuisine: festivalCuisine,
        description: festivalDescription,
        breakfast: festivalBreakfast,
        lunch: festivalLunch,
        snacks: festivalSnacks,
        dinner: festivalDinner,
        notes: festivalNotes,
        createdAt: new Date().toISOString(),
      } as CreatedFestivalMenu);
    } else if (menuType === "Diet") {
      if (!dietName.trim()) { setError("Please enter a diet plan name."); return; }
      onCreate({
        id: generateId(),
        name: dietName,
        dietType,
        description: dietDescription,
        dailyCalorieTarget: dietCalories,
        suitableFor: dietSuitableFor,
        breakfast: dietBreakfast,
        lunch: dietLunch,
        snacks: dietSnacks,
        dinner: dietDinner,
        notes: dietNotes,
        createdAt: new Date().toISOString(),
      } as CreatedDietPlan);
    }
  };

  // Item selector component
  const ItemSelector = ({
    items,
    selected,
    onToggle,
    label,
  }: {
    items: MenuItem[];
    selected: string[];
    onToggle: (id: string) => void;
    label: string;
  }) => (
    <div>
      <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1.5">
        {label} ({selected.length} selected)
      </label>
      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onToggle(item.id)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium transition-colors ${
              selected.includes(item.id)
                ? "bg-gold text-navy-950"
                : "bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 border border-slate-200 dark:border-navy-600"
            }`}
          >
            {item.name}
            {selected.includes(item.id) && <span className="text-[9px]">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );

  // Weekly day item selector
  const WeeklyDaySelector = ({
    dayIndex,
    day,
  }: {
    dayIndex: number;
    day: { dayName: string; breakfast: string[]; lunch: string[]; snacks: string[]; dinner: string[] };
  }) => (
    <div className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
      <h5 className="text-[12px] font-semibold text-slate-700 dark:text-slate-200 mb-2">{day.dayName}</h5>
      <div className="space-y-2">
        {(["breakfast", "lunch", "snacks", "dinner"] as const).map((meal) => {
          const items = meal === "breakfast" ? breakfastItems : meal === "lunch" ? lunchItems : meal === "snacks" ? snacksItems : dinnerItems;
          const selected = day[meal];
          return (
            <div key={meal}>
              <label className="text-[10px] font-medium text-slate-500 dark:text-slate-400 capitalize block mb-0.5">
                {meal}
              </label>
              <div className="flex flex-wrap gap-1">
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      const newDays = [...weeklyDays];
                      if (selected.includes(item.id)) {
                        (newDays[dayIndex][meal] as string[]) = selected.filter((id: string) => id !== item.id);
                      } else {
                        (newDays[dayIndex][meal] as string[]) = [...selected, item.id];
                      }
                      setWeeklyDays(newDays);
                    }}
                    className={`text-[9px] px-1.5 py-0.5 rounded-full transition-colors ${
                      selected.includes(item.id)
                        ? "bg-gold text-navy-950"
                        : "bg-slate-100 dark:bg-navy-800 text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {item.name.slice(0, 15)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-navy-900 rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60 sticky top-0 bg-white dark:bg-navy-900 z-10">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create New Menu</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">
            <X size={18} className="text-slate-400" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Menu Type Selector */}
          <div>
            <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1.5">Menu Type</label>
            <div className="flex gap-2">
              {(["Daily", "Weekly", "Festival", "Diet"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setMenuType(type)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                    menuType === type
                      ? "bg-gold text-navy-950"
                      : "bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-700"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20">
              <AlertCircle size={14} className="text-red-500" />
              <span className="text-[11px] text-red-600 dark:text-red-400">{error}</span>
            </div>
          )}

          {/* Daily Menu Form */}
          {menuType === "Daily" && (
            <div className="space-y-3">
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Menu Name</label>
                <input
                  type="text"
                  value={dailyName}
                  onChange={(e) => setDailyName(e.target.value)}
                  placeholder="e.g. Monday Regular Menu"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Date</label>
                <input
                  type="date"
                  value={dailyDate}
                  onChange={(e) => setDailyDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
              </div>
              <ItemSelector items={breakfastItems} selected={dailyBreakfast} onToggle={(id) => toggleItem(dailyBreakfast, setDailyBreakfast, id)} label="Breakfast Items" />
              <ItemSelector items={lunchItems} selected={dailyLunch} onToggle={(id) => toggleItem(dailyLunch, setDailyLunch, id)} label="Lunch Items" />
              <ItemSelector items={snacksItems} selected={dailySnacks} onToggle={(id) => toggleItem(dailySnacks, setDailySnacks, id)} label="Snacks Items" />
              <ItemSelector items={dinnerItems} selected={dailyDinner} onToggle={(id) => toggleItem(dailyDinner, setDailyDinner, id)} label="Dinner Items" />
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Notes</label>
                <textarea
                  value={dailyNotes}
                  onChange={(e) => setDailyNotes(e.target.value)}
                  rows={2}
                  placeholder="Special notes for this menu..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>
            </div>
          )}

          {/* Weekly Menu Form */}
          {menuType === "Weekly" && (
            <div className="space-y-3">
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Weekly Menu Name</label>
                <input
                  type="text"
                  value={weeklyName}
                  onChange={(e) => setWeeklyName(e.target.value)}
                  placeholder="e.g. Week 1 - July 2026"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Start Date</label>
                <input
                  type="date"
                  value={weeklyStartDate}
                  onChange={(e) => setWeeklyStartDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
              </div>
              <div className="max-h-64 overflow-y-auto space-y-2">
                {weeklyDays.map((day, idx) => (
                  <WeeklyDaySelector key={day.dayName} dayIndex={idx} day={day} />
                ))}
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Notes</label>
                <textarea
                  value={weeklyNotes}
                  onChange={(e) => setWeeklyNotes(e.target.value)}
                  rows={2}
                  placeholder="Notes for this week..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>
            </div>
          )}

          {/* Festival Menu Form */}
          {menuType === "Festival" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Menu Name</label>
                  <input
                    type="text"
                    value={festivalName}
                    onChange={(e) => setFestivalName(e.target.value)}
                    placeholder="e.g. Diwali Special"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Festival / Event</label>
                  <input
                    type="text"
                    value={festivalFestival}
                    onChange={(e) => setFestivalFestival(e.target.value)}
                    placeholder="e.g. Diwali, Holi"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Date</label>
                  <input
                    type="date"
                    value={festivalDate}
                    onChange={(e) => setFestivalDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Cuisine</label>
                  <input
                    type="text"
                    value={festivalCuisine}
                    onChange={(e) => setFestivalCuisine(e.target.value)}
                    placeholder="e.g. North Indian"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Description</label>
                <textarea
                  value={festivalDescription}
                  onChange={(e) => setFestivalDescription(e.target.value)}
                  rows={2}
                  placeholder="Description of this festival menu..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>
              <ItemSelector items={breakfastItems} selected={festivalBreakfast} onToggle={(id) => toggleItem(festivalBreakfast, setFestivalBreakfast, id)} label="Breakfast Items" />
              <ItemSelector items={lunchItems} selected={festivalLunch} onToggle={(id) => toggleItem(festivalLunch, setFestivalLunch, id)} label="Lunch Items" />
              <ItemSelector items={snacksItems} selected={festivalSnacks} onToggle={(id) => toggleItem(festivalSnacks, setFestivalSnacks, id)} label="Snacks Items" />
              <ItemSelector items={dinnerItems} selected={festivalDinner} onToggle={(id) => toggleItem(festivalDinner, setFestivalDinner, id)} label="Dinner Items" />
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Notes</label>
                <textarea
                  value={festivalNotes}
                  onChange={(e) => setFestivalNotes(e.target.value)}
                  rows={2}
                  placeholder="Notes..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>
            </div>
          )}

          {/* Diet Plan Form */}
          {menuType === "Diet" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Plan Name</label>
                  <input
                    type="text"
                    value={dietName}
                    onChange={(e) => setDietName(e.target.value)}
                    placeholder="e.g. Diabetic Care Plan"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Diet Type</label>
                  <select
                    value={dietType}
                    onChange={(e) => setDietType(e.target.value as DietTag)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  >
                    {DIET_TAGS.map((tag) => (
                      <option key={tag} value={tag}>{tag}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Description</label>
                <textarea
                  value={dietDescription}
                  onChange={(e) => setDietDescription(e.target.value)}
                  rows={2}
                  placeholder="Describe this diet plan..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Daily Calorie Target</label>
                  <input
                    type="number"
                    value={dietCalories}
                    onChange={(e) => setDietCalories(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Suitable For</label>
                  <input
                    type="text"
                    value={dietSuitableFor}
                    onChange={(e) => setDietSuitableFor(e.target.value)}
                    placeholder="e.g. Diabetic patients, Athletes"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
              </div>
              <ItemSelector items={breakfastItems} selected={dietBreakfast} onToggle={(id) => toggleItem(dietBreakfast, setDietBreakfast, id)} label="Breakfast Items" />
              <ItemSelector items={lunchItems} selected={dietLunch} onToggle={(id) => toggleItem(dietLunch, setDietLunch, id)} label="Lunch Items" />
              <ItemSelector items={snacksItems} selected={dietSnacks} onToggle={(id) => toggleItem(dietSnacks, setDietSnacks, id)} label="Snacks Items" />
              <ItemSelector items={dinnerItems} selected={dietDinner} onToggle={(id) => toggleItem(dietDinner, setDietDinner, id)} label="Dinner Items" />
              <div>
                <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">Notes</label>
                <textarea
                  value={dietNotes}
                  onChange={(e) => setDietNotes(e.target.value)}
                  rows={2}
                  placeholder="Notes..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100 dark:border-navy-700/60">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors"
          >
            Create {menuType} Menu
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// OVERVIEW TAB
// ============================================================
function OverviewTab({
  todayInfo,
  dailyMenus,
  weeklyMenus,
  festivalMenus,
  dietPlans,
}: {
  todayInfo: { date: string; dayName: string };
  dailyMenus: CreatedDailyMenu[];
  weeklyMenus: CreatedWeeklyMenu[];
  festivalMenus: CreatedFestivalMenu[];
  dietPlans: CreatedDietPlan[];
}) {
  const getItemName = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.name || id;

  return (
    <div className="space-y-5">
      {/* Today's Menu Card */}
      <section className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Today's Menu</h2>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">
              {todayInfo.dayName}, {todayInfo.date}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TODAY_PLAN.slots.map((slot) => (
            <div key={slot.category} className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{MEAL_ICONS[slot.category]}</span>
                <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  {slot.category}
                </h3>
                {slot.chefSpecial && (
                  <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-medium text-gold-dark dark:text-gold">
                    <Star size={10} /> Chef Special
                  </span>
                )}
              </div>
              <ul className="space-y-1">
                {slot.items.map((item) => (
                  <li key={item.id} className="text-[12px] text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
                    {item.name}
                    {item.isPopular && <span className="text-[10px] text-amber-500">★</span>}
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

      {/* Created Menus Summary */}
      {(dailyMenus.length > 0 || weeklyMenus.length > 0 || festivalMenus.length > 0 || dietPlans.length > 0) && (
        <section className="card p-5">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
            Your Created Menus
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {dailyMenus.length > 0 && (
              <div className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-2 mb-2">
                  <Sun size={16} className="text-gold" />
                  <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Daily Menus</h3>
                </div>
                <p className="text-[24px] font-bold text-slate-800 dark:text-white">{dailyMenus.length}</p>
                <p className="text-[11px] text-slate-500">Created menus</p>
              </div>
            )}
            {weeklyMenus.length > 0 && (
              <div className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-2 mb-2">
                  <CalendarDays size={16} className="text-gold" />
                  <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Weekly Menus</h3>
                </div>
                <p className="text-[24px] font-bold text-slate-800 dark:text-white">{weeklyMenus.length}</p>
                <p className="text-[11px] text-slate-500">Created menus</p>
              </div>
            )}
            {festivalMenus.length > 0 && (
              <div className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={16} className="text-gold" />
                  <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Festival Menus</h3>
                </div>
                <p className="text-[24px] font-bold text-slate-800 dark:text-white">{festivalMenus.length}</p>
                <p className="text-[11px] text-slate-500">Created menus</p>
              </div>
            )}
            {dietPlans.length > 0 && (
              <div className="p-3 rounded-lg border border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-2 mb-2">
                  <Salad size={16} className="text-gold" />
                  <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Diet Plans</h3>
                </div>
                <p className="text-[24px] font-bold text-slate-800 dark:text-white">{dietPlans.length}</p>
                <p className="text-[11px] text-slate-500">Created plans</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Meal Timing Info */}
      <section className="card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Clock size={16} className="text-gold" />
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Meal Timing Schedule</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MEAL_TIMINGS.map((timing) => (
            <div key={timing.category} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50">
              <span className="text-xl">{MEAL_ICONS[timing.category]}</span>
              <div>
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{timing.category}</p>
                <p className="text-[11px] text-slate-500">{timing.startTime} - {timing.endTime}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================
// DAILY TAB
// ============================================================
function DailyTab({
  createdMenus,
  onDelete,
}: {
  createdMenus: CreatedDailyMenu[];
  onDelete: (id: string) => void;
}) {
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);
  const getItemName = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.name || id;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-slate-500 dark:text-slate-400">
          {createdMenus.length} daily menu{createdMenus.length !== 1 ? "s" : ""} created
        </p>
      </div>

      {createdMenus.length === 0 ? (
        <div className="card p-10 text-center">
          <Sun size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-[14px] font-medium text-slate-500 dark:text-slate-400">No custom daily menus yet</p>
          <p className="text-[12px] text-slate-400 dark:text-slate-500 mt-1">Click "Create Menu" above to add a daily menu</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {createdMenus.map((menu) => (
            <div key={menu.id} className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sun size={16} className="text-gold" />
                  <div>
                    <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{menu.name}</h3>
                    <p className="text-[11px] text-slate-500">{menu.date}</p>
                  </div>
                </div>
                <button
                  onClick={() => onDelete(menu.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                  title="Delete menu"
                >
                  <Trash2 size={14} className="text-red-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(["breakfast", "lunch", "snacks", "dinner"] as const).map((meal) => {
                  const items = menu[meal];
                  return (
                    <div key={meal} className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                      <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 capitalize mb-1">
                        {MEAL_ICONS[meal === "breakfast" ? "Breakfast" : meal === "lunch" ? "Lunch" : meal === "snacks" ? "Snacks" : "Dinner"]} {meal}
                      </p>
                      {items.length > 0 ? (
                        <ul className="space-y-0.5">
                          {items.map((itemId) => (
                            <li key={itemId} className="text-[11px] text-slate-600 dark:text-slate-300">
                              • {getItemName(itemId)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[10px] text-slate-400 italic">No items</p>
                      )}
                    </div>
                  );
                })}
              </div>

              {menu.notes && (
                <p className="mt-2 text-[11px] text-slate-400 italic">{menu.notes}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// WEEKLY TAB
// ============================================================
function WeeklyTab({
  createdMenus,
  onDelete,
}: {
  createdMenus: CreatedWeeklyMenu[];
  onDelete: (id: string) => void;
}) {
  const getItemName = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.name || id;
  const week = CURRENT_WEEK_PLAN;
  const mealCats: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
            {week.weekLabel} · {week.startDate} to {week.endDate}
          </h3>
        </div>
      </div>

      {/* Default Weekly View */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left">
          <thead className="bg-slate-50 dark:bg-navy-800/70">
            <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th className="px-3 py-3 font-semibold w-20">Meal</th>
              {week.days.map((day) => (
                <th key={day.id} className="px-3 py-3 font-semibold text-center">
                  {day.dayName.slice(0, 3)}
                  <span className="block text-[10px] font-normal text-slate-400">{day.date.slice(5)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
            {mealCats.map((cat) => (
              <tr key={cat} className="text-[12px] text-slate-600 dark:text-slate-300">
                <td className="px-3 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  <span className="mr-1.5">{MEAL_ICONS[cat]}</span>
                  {cat}
                </td>
                {week.days.map((day) => {
                  const slot = day.slots.find((s) => s.category === cat);
                  return (
                    <td key={day.id + cat} className="px-3 py-3 align-top">
                      {slot ? (
                        <div>
                          {slot.items.map((item) => (
                            <span key={item.id} className="block text-[11px] leading-tight mb-0.5">
                              • {item.name}
                            </span>
                          ))}
                          {slot.chefSpecial && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-gold/10 px-1.5 py-0.5 text-[9px] text-gold-dark dark:text-gold mt-1">
                              <Star size={8} /> Special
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

      {/* Created Weekly Menus */}
      {createdMenus.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
            Your Custom Weekly Menus ({createdMenus.length})
          </h3>
          {createdMenus.map((menu) => (
            <div key={menu.id} className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{menu.name}</h3>
                  <p className="text-[11px] text-slate-500">{menu.startDate} to {menu.endDate}</p>
                </div>
                <button
                  onClick={() => onDelete(menu.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                  title="Delete menu"
                >
                  <Trash2 size={14} className="text-red-400" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="bg-slate-50 dark:bg-navy-800/70">
                    <tr className="text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      <th className="px-2 py-2 font-semibold">Day</th>
                      {mealCats.map((cat) => (
                        <th key={cat} className="px-2 py-2 font-semibold">{MEAL_ICONS[cat]} {cat}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                    {menu.days.map((day) => (
                      <tr key={day.dayName} className="text-[11px] text-slate-600 dark:text-slate-300">
                        <td className="px-2 py-2 font-medium text-slate-700 dark:text-slate-200">{day.dayName.slice(0, 3)}</td>
                        {(["breakfast", "lunch", "snacks", "dinner"] as const).map((meal) => (
                          <td key={meal} className="px-2 py-2">
                            {day[meal].length > 0
                              ? day[meal].map((id) => getItemName(id)).join(", ")
                              : "—"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {menu.notes && (
                <p className="mt-2 text-[11px] text-slate-400 italic">{menu.notes}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {createdMenus.length === 0 && (
        <div className="card p-10 text-center">
          <CalendarDays size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-[14px] font-medium text-slate-500 dark:text-slate-400">No custom weekly menus yet</p>
          <p className="text-[12px] text-slate-400 dark:text-slate-500 mt-1">Click "Create Menu" above to add a weekly menu</p>
        </div>
      )}
    </div>
  );
}

// ============================================================
// MONTHLY TAB
// ============================================================
function MonthlyTab() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(year - 1); }
    else setMonth(month - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(year + 1); }
    else setMonth(month + 1);
  };

  const monthFestivals = [...FESTIVAL_MENUS, ...SPECIAL_MENUS].filter((fm) => {
    const d = new Date(fm.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={prevMonth} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition-colors">
          ← Prev
        </button>
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
          {monthNames[month]} {year}
        </h3>
        <button onClick={nextMonth} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition-colors">
          Next →
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="grid grid-cols-7 gap-px bg-slate-100 dark:bg-navy-700/60">
          {weekDays.map((d) => (
            <div key={d} className="bg-slate-50 dark:bg-navy-800/70 px-3 py-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 text-center">
              {d}
            </div>
          ))}
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="bg-white dark:bg-navy-900 min-h-[80px] p-1" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const dayFestivals = monthFestivals.filter((fm) => {
              const d = new Date(fm.date);
              return d.getDate() === day;
            });
            return (
              <div
                key={day}
                className={`bg-white dark:bg-navy-900 min-h-[80px] p-1.5 border-t border-slate-50 dark:border-navy-800 ${
                  isToday ? "ring-2 ring-gold/40" : ""
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-medium ${
                    isToday
                      ? "bg-gold text-navy-950"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {day}
                </span>
                {dayFestivals.map((fm) => (
                  <div
                    key={fm.id}
                    className="mt-1 px-1 py-0.5 rounded bg-amber-50 dark:bg-amber-500/10 text-[9px] text-amber-700 dark:text-amber-300 truncate"
                    title={fm.name}
                  >
                    🎉 {fm.festival}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {monthFestivals.length > 0 && (
        <section className="card p-4">
          <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-2">
            🎉 Special Events This Month
          </h4>
          <div className="space-y-2">
            {monthFestivals.map((fm) => (
              <div key={fm.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                <div>
                  <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200">{fm.name}</p>
                  <p className="text-[11px] text-slate-500">{fm.festival} · {fm.date}</p>
                </div>
                <span className="text-[11px] text-slate-400">{fm.cuisine}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ============================================================
// FESTIVAL & SPECIAL TAB
// ============================================================
function FestivalTab({
  createdMenus,
  onDelete,
}: {
  createdMenus: CreatedFestivalMenu[];
  onDelete: (id: string) => void;
}) {
  const [view, setView] = useState<"festival" | "special">("festival");
  const presetMenus = view === "festival" ? FESTIVAL_MENUS : SPECIAL_MENUS;
  const getItemName = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.name || id;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setView("festival")}
          className={`px-4 py-2 text-[12px] font-medium rounded-lg transition-colors ${
            view === "festival"
              ? "bg-gold text-navy-950"
              : "bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300"
          }`}
        >
          Festival Menus
        </button>
        <button
          onClick={() => setView("special")}
          className={`px-4 py-2 text-[12px] font-medium rounded-lg transition-colors ${
            view === "special"
              ? "bg-gold text-navy-950"
              : "bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300"
          }`}
        >
          Special Events
        </button>
      </div>

      {/* Preset Festival/Special Menus */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {presetMenus.map((menu) => (
          <div key={menu.id} className="card p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{menu.name}</h3>
                <p className="text-[11px] text-slate-500">{menu.festival} · {menu.date}</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">{menu.cuisine}</p>
                <p className="text-[10px] text-slate-400">{menu.estimatedBudget}</p>
              </div>
            </div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-3">{menu.description}</p>
            <div className="grid grid-cols-2 gap-2">
              {menu.slots.map((slot) => (
                <div key={slot.category} className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                  <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {MEAL_ICONS[slot.category]} {slot.category}
                  </p>
                  <ul className="space-y-0.5">
                    {slot.items.map((item) => (
                      <li key={item.id} className="text-[10px] text-slate-500 dark:text-slate-400">• {item.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Created Festival Menus */}
      {createdMenus.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
            Your Custom Festival Menus ({createdMenus.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {createdMenus.map((menu) => (
              <div key={menu.id} className="card p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{menu.name}</h3>
                    <p className="text-[11px] text-slate-500">{menu.festival} · {menu.date}</p>
                  </div>
                  <button
                    onClick={() => onDelete(menu.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                    title="Delete menu"
                  >
                    <Trash2 size={14} className="text-red-400" />
                  </button>
                </div>
                {menu.description && (
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-2">{menu.description}</p>
                )}
                {menu.cuisine && (
                  <p className="text-[11px] text-slate-500 mb-2">Cuisine: {menu.cuisine}</p>
                )}
                <div className="grid grid-cols-2 gap-2">
                  {(["breakfast", "lunch", "snacks", "dinner"] as const).map((meal) => {
                    const items = menu[meal];
                    return (
                      <div key={meal} className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                        <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 capitalize mb-1">
                          {MEAL_ICONS[meal === "breakfast" ? "Breakfast" : meal === "lunch" ? "Lunch" : meal === "snacks" ? "Snacks" : "Dinner"]} {meal}
                        </p>
                        {items.length > 0 ? (
                          <ul className="space-y-0.5">
                            {items.map((itemId) => (
                              <li key={itemId} className="text-[10px] text-slate-500 dark:text-slate-400">• {getItemName(itemId)}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-[10px] text-slate-400 italic">No items</p>
                        )}
                      </div>
                    );
                  })}
                </div>
                {menu.notes && (
                  <p className="mt-2 text-[11px] text-slate-400 italic">{menu.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// DIET TAB
// ============================================================
function DietTab({
  createdPlans,
  onDelete,
}: {
  createdPlans: CreatedDietPlan[];
  onDelete: (id: string) => void;
}) {
  const getItemName = (id: string) => MENU_ITEMS.find((m) => m.id === id)?.name || id;

  return (
    <div className="space-y-4">
      <p className="text-[12px] text-slate-500 dark:text-slate-400">
        {createdPlans.length} custom diet plan{createdPlans.length !== 1 ? "s" : ""} · {DIET_PLANS.length} preset plans
      </p>

      {/* Preset Diet Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIET_PLANS.map((plan) => (
          <div key={plan.id} className="card p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center">
                <Salad size={20} className="text-gold" />
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{plan.name}</h3>
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium bg-gold/10 text-gold-dark dark:text-gold">
                  {plan.dietType}
                </span>
              </div>
              <span className="ml-auto text-[11px] text-slate-400">{plan.dailyCalorieTarget} cal/day</span>
            </div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-3">{plan.description}</p>
            <div className="mb-3">
              <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">Suitable for:</p>
              <div className="flex flex-wrap gap-1">
                {plan.suitableFor.map((s) => (
                  <span key={s} className="inline-flex rounded-full bg-navy-50 dark:bg-navy-700 px-2 py-0.5 text-[10px] text-navy-600 dark:text-navy-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {plan.mealPlans.map((slot) => (
                <div key={slot.category} className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                  <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-1">{slot.category}</p>
                  {slot.items.map((item) => (
                    <p key={item.id} className="text-[11px] text-slate-700 dark:text-slate-200">• {item.name}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Custom Diet Plans */}
      {createdPlans.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
            Your Custom Diet Plans ({createdPlans.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {createdPlans.map((plan) => (
              <div key={plan.id} className="card p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Salad size={16} className="text-gold" />
                    <div>
                      <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{plan.name}</h3>
                      <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium bg-gold/10 text-gold-dark dark:text-gold">
                        {plan.dietType}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onDelete(plan.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                    title="Delete plan"
                  >
                    <Trash2 size={14} className="text-red-400" />
                  </button>
                </div>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-2">{plan.description}</p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] text-slate-500">{plan.dailyCalorieTarget} cal/day</span>
                  {plan.suitableFor && (
                    <span className="text-[11px] text-slate-500">· Suitable for: {plan.suitableFor}</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(["breakfast", "lunch", "snacks", "dinner"] as const).map((meal) => {
                    const items = plan[meal];
                    return (
                      <div key={meal} className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                        <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 capitalize mb-1">
                          {MEAL_ICONS[meal === "breakfast" ? "Breakfast" : meal === "lunch" ? "Lunch" : meal === "snacks" ? "Snacks" : "Dinner"]} {meal}
                        </p>
                        {items.length > 0 ? (
                          <ul className="space-y-0.5">
                            {items.map((itemId) => (
                              <li key={itemId} className="text-[11px] text-slate-700 dark:text-slate-200">• {getItemName(itemId)}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-[10px] text-slate-400 italic">No items</p>
                        )}
                      </div>
                    );
                  })}
                </div>
                {plan.notes && (
                  <p className="mt-2 text-[11px] text-slate-400 italic">{plan.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {createdPlans.length === 0 && (
        <div className="card p-10 text-center">
          <Salad size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-[14px] font-medium text-slate-500 dark:text-slate-400">No custom diet plans yet</p>
          <p className="text-[12px] text-slate-400 dark:text-slate-500 mt-1">Click "Create Menu" above and select "Diet" to add a diet plan</p>
        </div>
      )}
    </div>
  );
}

// ============================================================
// TEMPLATES TAB
// ============================================================
function TemplatesTab() {
  const categories: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];

  return (
    <div className="space-y-4">
      <p className="text-[12px] text-slate-500 dark:text-slate-400">
        Menu templates for quick weekly/monthly meal planning
      </p>

      {MENU_TEMPLATES.map((template) => (
        <div key={template.id} className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{template.name}</h3>
              <p className="text-[12px] text-slate-500">{template.description}</p>
            </div>
            <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-medium ${
              template.isActive
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                : "bg-slate-50 text-slate-500 dark:bg-slate-500/10 dark:text-slate-400"
            }`}>
              {template.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-2 py-2 font-semibold">Day</th>
                  {categories.map((cat) => (
                    <th key={cat} className="px-2 py-2 font-semibold">{MEAL_ICONS[cat]} {cat}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {template.days.map((day) => (
                  <tr key={day.dayName} className="text-[11px] text-slate-600 dark:text-slate-300">
                    <td className="px-2 py-2 font-medium text-slate-700 dark:text-slate-200">{day.dayName.slice(0, 3)}</td>
                    {categories.map((cat) => {
                      const slot = day.slots.find((s) => s.category === cat);
                      return (
                        <td key={cat} className="px-2 py-2">
                          {slot ? slot.items.map((item) => item.name).join(", ") : "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
