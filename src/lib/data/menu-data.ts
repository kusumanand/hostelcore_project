// ============================================================
// Menu Planning - Data Types & Sample Data
// ============================================================

// ---- Meal Categories & Timing ----
export type MealCategory = "Breakfast" | "Lunch" | "Snacks" | "Dinner";
export type DietTag = "Veg" | "Non-Veg" | "Jain" | "Vegan" | "Diabetic" | "High-Protein" | "Low-Fat";
export type MenuType = "Daily" | "Weekly" | "Monthly" | "Special" | "Festival" | "Diet";

export interface MealTiming {
  category: MealCategory;
  startTime: string;
  endTime: string;
}

export const MEAL_TIMINGS: MealTiming[] = [
  { category: "Breakfast", startTime: "07:00", endTime: "09:00" },
  { category: "Lunch", startTime: "12:00", endTime: "14:00" },
  { category: "Snacks", startTime: "16:00", endTime: "17:00" },
  { category: "Dinner", startTime: "19:00", endTime: "21:00" },
];

export const MEAL_ICONS: Record<MealCategory, string> = {
  Breakfast: "☀️",
  Lunch: "🍽️",
  Snacks: "🍪",
  Dinner: "🌙",
};

// ---- Menu Item ----
export interface MenuItem {
  id: string;
  name: string;
  category: MealCategory;
  dietTags: DietTag[];
  description?: string;
  nutrition?: {
    calories?: number;
    protein?: string;
    carbs?: string;
    fat?: string;
  };
  isPopular?: boolean;
}

// ---- Meal Slot (a set of items for one meal category) ----
export interface MealSlot {
  category: MealCategory;
  items: MenuItem[];
  notes?: string;
  chefSpecial?: boolean;
}

// ---- Daily Meal Plan ----
export interface DailyMealPlan {
  id: string;
  date: string; // YYYY-MM-DD
  dayName: string;
  menuType: MenuType;
  slots: MealSlot[];
  totalCalories?: number;
  specialOccasion?: string;
  templateId?: string;
}

// ---- Weekly Meal Plan ----
export interface WeeklyMealPlan {
  id: string;
  weekLabel: string; // e.g. "Week 1", "Week 2"
  startDate: string;
  endDate: string;
  days: DailyMealPlan[];
}

// ---- Monthly Meal Plan ----
export interface MonthlyMealPlan {
  id: string;
  month: string; // e.g. "January 2026"
  year: number;
  monthIndex: number; // 0-11
  weeks: WeeklyMealPlan[];
}

// ---- Festival / Special Menu ----
export interface FestivalMenu {
  id: string;
  name: string;
  festival: string;
  date: string;
  description: string;
  slots: MealSlot[];
  estimatedBudget?: string;
  cuisine?: string;
  isAnnual?: boolean;
}

// ---- Diet Plan ----
export interface DietPlan {
  id: string;
  name: string;
  dietType: DietTag;
  description: string;
  mealPlans: MealSlot[];
  suitableFor: string[];
  dailyCalorieTarget?: number;
}

// ---- Menu Template ----
export interface MenuTemplate {
  id: string;
  name: string;
  description: string;
  days: {
    dayName: string;
    slots: MealSlot[];
  }[];
  isActive: boolean;
}

// ============================================================
// SAMPLE DATA
// ============================================================

// ---- Base Menu Items ----
export const MENU_ITEMS: MenuItem[] = [
  // Breakfast Items
  { id: "MI-001", name: "Aloo Paratha with Curd", category: "Breakfast", dietTags: ["Veg"], nutrition: { calories: 350, protein: "8g", carbs: "45g", fat: "12g" }, isPopular: true },
  { id: "MI-002", name: "Idli Sambar", category: "Breakfast", dietTags: ["Veg", "Vegan", "Low-Fat"], nutrition: { calories: 250, protein: "6g", carbs: "40g", fat: "4g" }, isPopular: true },
  { id: "MI-003", name: "Masala Dosa", category: "Breakfast", dietTags: ["Veg", "Vegan"], nutrition: { calories: 300, protein: "5g", carbs: "42g", fat: "8g" }, isPopular: true },
  { id: "MI-004", name: "Poha with Peanuts", category: "Breakfast", dietTags: ["Veg", "Vegan", "Low-Fat"], nutrition: { calories: 220, protein: "4g", carbs: "35g", fat: "6g" }, isPopular: false },
  { id: "MI-005", name: "Egg Paratha", category: "Breakfast", dietTags: ["Non-Veg", "High-Protein"], nutrition: { calories: 380, protein: "15g", carbs: "38g", fat: "14g" }, isPopular: false },
  { id: "MI-006", name: "Upma with Coconut Chutney", category: "Breakfast", dietTags: ["Veg", "Vegan"], nutrition: { calories: 240, protein: "5g", carbs: "38g", fat: "5g" }, isPopular: false },
  { id: "MI-007", name: "Bread Butter & Jam with Milk", category: "Breakfast", dietTags: ["Veg"], nutrition: { calories: 280, protein: "7g", carbs: "40g", fat: "8g" }, isPopular: false },
  { id: "MI-008", name: "Chole Bhature", category: "Breakfast", dietTags: ["Veg"], nutrition: { calories: 450, protein: "10g", carbs: "50g", fat: "18g" }, isPopular: true },

  // Lunch Items
  { id: "MI-101", name: "Paneer Butter Masala", category: "Lunch", dietTags: ["Veg", "High-Protein"], nutrition: { calories: 400, protein: "18g", carbs: "30g", fat: "20g" }, isPopular: true },
  { id: "MI-102", name: "Dal Tadka", category: "Lunch", dietTags: ["Veg", "Vegan", "High-Protein"], nutrition: { calories: 250, protein: "12g", carbs: "35g", fat: "6g" }, isPopular: true },
  { id: "MI-103", name: "Jeera Rice", category: "Lunch", dietTags: ["Veg", "Vegan"], nutrition: { calories: 300, protein: "4g", carbs: "55g", fat: "2g" }, isPopular: false },
  { id: "MI-104", name: "Butter Naan", category: "Lunch", dietTags: ["Veg"], nutrition: { calories: 200, protein: "4g", carbs: "30g", fat: "8g" }, isPopular: false },
  { id: "MI-105", name: "Chicken Curry", category: "Lunch", dietTags: ["Non-Veg", "High-Protein"], nutrition: { calories: 380, protein: "25g", carbs: "15g", fat: "18g" }, isPopular: true },
  { id: "MI-106", name: "Mixed Vegetable Curry", category: "Lunch", dietTags: ["Veg", "Vegan", "Low-Fat"], nutrition: { calories: 200, protein: "6g", carbs: "25g", fat: "5g" }, isPopular: false },
  { id: "MI-107", name: "Roti (Whole Wheat)", category: "Lunch", dietTags: ["Veg", "Vegan"], nutrition: { calories: 120, protein: "3g", carbs: "22g", fat: "1g" }, isPopular: false },
  { id: "MI-108", name: "Fish Curry with Rice", category: "Lunch", dietTags: ["Non-Veg", "High-Protein"], nutrition: { calories: 420, protein: "28g", carbs: "40g", fat: "12g" }, isPopular: false },
  { id: "MI-109", name: "Rajma Chawal", category: "Lunch", dietTags: ["Veg", "Vegan", "High-Protein"], nutrition: { calories: 380, protein: "15g", carbs: "50g", fat: "5g" }, isPopular: true },
  { id: "MI-110", name: "Veg Biryani with Raita", category: "Lunch", dietTags: ["Veg"], nutrition: { calories: 400, protein: "10g", carbs: "55g", fat: "12g" }, isPopular: true },

  // Snacks Items
  { id: "MI-201", name: "Samosa with Chutney", category: "Snacks", dietTags: ["Veg"], nutrition: { calories: 200, protein: "4g", carbs: "25g", fat: "10g" }, isPopular: true },
  { id: "MI-202", name: "Fruit Salad", category: "Snacks", dietTags: ["Veg", "Vegan", "Low-Fat", "Diabetic"], nutrition: { calories: 120, protein: "2g", carbs: "28g", fat: "1g" }, isPopular: false },
  { id: "MI-203", name: "Tea & Biscuits", category: "Snacks", dietTags: ["Veg"], nutrition: { calories: 150, protein: "3g", carbs: "22g", fat: "5g" }, isPopular: false },
  { id: "MI-204", name: "Vada Pav", category: "Snacks", dietTags: ["Veg"], nutrition: { calories: 280, protein: "5g", carbs: "35g", fat: "12g" }, isPopular: true },
  { id: "MI-205", name: "Dhokla", category: "Snacks", dietTags: ["Veg", "Vegan", "Low-Fat"], nutrition: { calories: 180, protein: "6g", carbs: "28g", fat: "3g" }, isPopular: false },
  { id: "MI-206", name: "Paneer Tikka", category: "Snacks", dietTags: ["Veg", "High-Protein"], nutrition: { calories: 250, protein: "15g", carbs: "8g", fat: "16g" }, isPopular: true },
  { id: "MI-207", name: "Milk & Cornflakes", category: "Snacks", dietTags: ["Veg"], nutrition: { calories: 200, protein: "6g", carbs: "30g", fat: "4g" }, isPopular: false },
  { id: "MI-208", name: "Egg Sandwich", category: "Snacks", dietTags: ["Non-Veg", "High-Protein"], nutrition: { calories: 260, protein: "14g", carbs: "28g", fat: "10g" }, isPopular: false },

  // Dinner Items
  { id: "MI-301", name: "Palak Paneer with Roti", category: "Dinner", dietTags: ["Veg", "High-Protein"], nutrition: { calories: 380, protein: "16g", carbs: "35g", fat: "15g" }, isPopular: true },
  { id: "MI-302", name: "Kadhi Chawal", category: "Dinner", dietTags: ["Veg"], nutrition: { calories: 350, protein: "8g", carbs: "50g", fat: "8g" }, isPopular: false },
  { id: "MI-303", name: "Chicken Biryani", category: "Dinner", dietTags: ["Non-Veg", "High-Protein"], nutrition: { calories: 500, protein: "30g", carbs: "50g", fat: "16g" }, isPopular: true },
  { id: "MI-304", name: "Dal Khichdi with Papad", category: "Dinner", dietTags: ["Veg", "Vegan", "Low-Fat", "Diabetic"], nutrition: { calories: 300, protein: "10g", carbs: "45g", fat: "4g" }, isPopular: true },
  { id: "MI-305", name: "Missi Roti with Chole", category: "Dinner", dietTags: ["Veg", "High-Protein"], nutrition: { calories: 350, protein: "12g", carbs: "40g", fat: "10g" }, isPopular: false },
  { id: "MI-306", name: "Veg Pulao with Curd", category: "Dinner", dietTags: ["Veg", "Vegan"], nutrition: { calories: 340, protein: "8g", carbs: "50g", fat: "6g" }, isPopular: false },
  { id: "MI-307", name: "Stuffed Paratha with Pickle", category: "Dinner", dietTags: ["Veg"], nutrition: { calories: 320, protein: "7g", carbs: "40g", fat: "12g" }, isPopular: false },
  { id: "MI-308", name: "Egg Curry with Rice", category: "Dinner", dietTags: ["Non-Veg", "High-Protein"], nutrition: { calories: 400, protein: "20g", carbs: "45g", fat: "12g" }, isPopular: false },
];

// ---- Helper: Get today's date info ----
export function getTodayInfo(): { date: string; dayName: string } {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return { date: `${yyyy}-${mm}-${dd}`, dayName: days[now.getDay()] };
}

// ---- Generate weekly menu days ----
function generateWeekDays(startDate: string): { date: string; dayName: string }[] {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const start = new Date(startDate);
  const result: { date: string; dayName: string }[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    result.push({ date: `${yyyy}-${mm}-${dd}`, dayName: days[d.getDay()] });
  }
  return result;
}

// ---- Sample Daily Meal Plans ----
export const TODAY_PLAN: DailyMealPlan = {
  id: "DMP-TODAY",
  date: getTodayInfo().date,
  dayName: getTodayInfo().dayName,
  menuType: "Daily",
  slots: [
    {
      category: "Breakfast",
      items: [
        MENU_ITEMS.find((m) => m.id === "MI-001")!,
        MENU_ITEMS.find((m) => m.id === "MI-007")!,
      ],
      notes: "Freshly made parathas with homemade curd",
      chefSpecial: true,
    },
    {
      category: "Lunch",
      items: [
        MENU_ITEMS.find((m) => m.id === "MI-101")!,
        MENU_ITEMS.find((m) => m.id === "MI-102")!,
        MENU_ITEMS.find((m) => m.id === "MI-103")!,
        MENU_ITEMS.find((m) => m.id === "MI-107")!,
      ],
      notes: "Special paneer butter masala today!",
      chefSpecial: true,
    },
    {
      category: "Snacks",
      items: [
        MENU_ITEMS.find((m) => m.id === "MI-201")!,
        MENU_ITEMS.find((m) => m.id === "MI-203")!,
      ],
      notes: "Evening tea with hot samosas",
    },
    {
      category: "Dinner",
      items: [
        MENU_ITEMS.find((m) => m.id === "MI-301")!,
        MENU_ITEMS.find((m) => m.id === "MI-304")!,
        MENU_ITEMS.find((m) => m.id === "MI-107")!,
      ],
      notes: "Light and healthy dinner option available",
    },
  ],
  totalCalories: 2150,
};

// ---- Sample Weekly Plan ----
const weekDays = generateWeekDays("2026-07-20");

export const CURRENT_WEEK_PLAN: WeeklyMealPlan = {
  id: "WK-JUL4-2026",
  weekLabel: "Week 4",
  startDate: "2026-07-20",
  endDate: "2026-07-26",
  days: [
    {
      id: "DMP-MON", date: weekDays[0].date, dayName: weekDays[0].dayName, menuType: "Daily",
      slots: [
        { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-002")!, MENU_ITEMS.find((m) => m.id === "MI-006")!], notes: "South Indian breakfast" },
        { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-109")!, MENU_ITEMS.find((m) => m.id === "MI-103")!], notes: "Rajma Chawal special" },
        { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-205")!, MENU_ITEMS.find((m) => m.id === "MI-203")!] },
        { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-302")!, MENU_ITEMS.find((m) => m.id === "MI-107")!] },
      ],
    },
    {
      id: "DMP-TUE", date: weekDays[1].date, dayName: weekDays[1].dayName, menuType: "Daily",
      slots: [
        { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-004")!, MENU_ITEMS.find((m) => m.id === "MI-007")!] },
        { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-104")!], notes: "Veg Biryani" },
        { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-204")!, MENU_ITEMS.find((m) => m.id === "MI-203")!] },
        { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-305")!, MENU_ITEMS.find((m) => m.id === "MI-102")!] },
      ],
    },
    {
      id: "DMP-WED", date: weekDays[2].date, dayName: weekDays[2].dayName, menuType: "Daily",
      slots: [
        { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-003")!, MENU_ITEMS.find((m) => m.id === "MI-002")!] },
        { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-106")!], notes: "Non-veg option available" },
        { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-202")!] },
        { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-306")!] },
      ],
    },
    {
      id: "DMP-THU", date: weekDays[3].date, dayName: weekDays[3].dayName, menuType: "Daily",
      slots: [
        { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-001")!, MENU_ITEMS.find((m) => m.id === "MI-005")!] },
        { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-102")!, MENU_ITEMS.find((m) => m.id === "MI-103")!] },
        { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-201")!, MENU_ITEMS.find((m) => m.id === "MI-208")!] },
        { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-301")!, MENU_ITEMS.find((m) => m.id === "MI-107")!] },
      ],
    },
    {
      id: "DMP-FRI", date: weekDays[4].date, dayName: weekDays[4].dayName, menuType: "Daily",
      slots: [
        { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-008")!, MENU_ITEMS.find((m) => m.id === "MI-004")!] },
        { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-108")!, MENU_ITEMS.find((m) => m.id === "MI-106")!, MENU_ITEMS.find((m) => m.id === "MI-103")!] },
        { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-204")!, MENU_ITEMS.find((m) => m.id === "MI-206")!] },
        { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-308")!, MENU_ITEMS.find((m) => m.id === "MI-306")!] },
      ],
    },
    {
      id: "DMP-SAT", date: weekDays[5].date, dayName: weekDays[5].dayName, menuType: "Daily",
      slots: [
        { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-003")!, MENU_ITEMS.find((m) => m.id === "MI-006")!] },
        { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-102")!] },
        { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-205")!, MENU_ITEMS.find((m) => m.id === "MI-202")!] },
        { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-304")!, MENU_ITEMS.find((m) => m.id === "MI-307")!] },
      ],
    },
    {
      id: "DMP-SUN", date: weekDays[6].date, dayName: weekDays[6].dayName, menuType: "Daily",
      slots: [
        { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-001")!, MENU_ITEMS.find((m) => m.id === "MI-007")!], notes: "Special Sunday breakfast" },
        { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-104")!], notes: "Sunday special - chef's choice" },
        { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-207")!] },
        { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-306")!] },
      ],
    },
  ],
};

// ---- Sample Special / Festival Menus ----
export const FESTIVAL_MENUS: FestivalMenu[] = [
  {
    id: "FM-DIWALI",
    name: "Diwali Special Feast",
    festival: "Diwali",
    date: "2026-10-28",
    description: "Traditional Diwali festive menu with assorted sweets and special dishes",
    cuisine: "North Indian",
    estimatedBudget: "₹85,000",
    isAnnual: true,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-008")!, MENU_ITEMS.find((m) => m.id === "MI-001")!], notes: "Diwali morning special" },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-104")!], notes: "Festival lunch thali" },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-201")!, MENU_ITEMS.find((m) => m.id === "MI-204")!], notes: "Evening snacks with tea & sweets" },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-301")!, MENU_ITEMS.find((m) => m.id === "MI-107")!], notes: "Grand Diwali dinner" },
    ],
  },
  {
    id: "FM-HOLI",
    name: "Holi Celebration Menu",
    festival: "Holi",
    date: "2026-03-13",
    description: "Colorful Holi special menu with gujiya and thandai",
    cuisine: "North Indian",
    estimatedBudget: "₹65,000",
    isAnnual: true,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-008")!, MENU_ITEMS.find((m) => m.id === "MI-001")!], notes: "Holi breakfast with special sweets" },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-109")!, MENU_ITEMS.find((m) => m.id === "MI-104")!] },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-204")!, MENU_ITEMS.find((m) => m.id === "MI-206")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-305")!, MENU_ITEMS.find((m) => m.id === "MI-302")!] },
    ],
  },
  {
    id: "FM-EID",
    name: "Eid Special Feast",
    festival: "Eid-ul-Fitr",
    date: "2026-03-30",
    description: "Traditional Eid menu with biryani and sheer khurma",
    cuisine: "Mughlai",
    estimatedBudget: "₹70,000",
    isAnnual: true,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-005")!, MENU_ITEMS.find((m) => m.id === "MI-007")!], notes: "Eid morning special" },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-103")!], notes: "Special Eid biryani" },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-208")!, MENU_ITEMS.find((m) => m.id === "MI-203")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-308")!, MENU_ITEMS.find((m) => m.id === "MI-306")!] },
    ],
  },
  {
    id: "FM-CHRISTMAS",
    name: "Christmas Feast",
    festival: "Christmas",
    date: "2026-12-25",
    description: "Special Christmas menu with festive treats",
    cuisine: "Continental & Indian",
    estimatedBudget: "₹75,000",
    isAnnual: true,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-007")!, MENU_ITEMS.find((m) => m.id === "MI-005")!], notes: "Christmas morning" },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-106")!, MENU_ITEMS.find((m) => m.id === "MI-103")!], notes: "Christmas special" },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-208")!, MENU_ITEMS.find((m) => m.id === "MI-202")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-301")!, MENU_ITEMS.find((m) => m.id === "MI-107")!] },
    ],
  },
  {
    id: "FM-NEWYEAR",
    name: "New Year Celebration",
    festival: "New Year",
    date: "2027-01-01",
    description: "Grand New Year feast to welcome the new year",
    cuisine: "Multi-Cuisine",
    estimatedBudget: "₹90,000",
    isAnnual: true,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-003")!, MENU_ITEMS.find((m) => m.id === "MI-005")!] },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-108")!, MENU_ITEMS.find((m) => m.id === "MI-104")!] },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-204")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-107")!] },
    ],
  },
  {
    id: "FM-UGADI",
    name: "Ugadi / Gudi Padwa Special",
    festival: "Ugadi / Gudi Padwa",
    date: "2026-03-19",
    description: "Traditional South Indian festive menu",
    cuisine: "South Indian",
    estimatedBudget: "₹55,000",
    isAnnual: true,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-003")!, MENU_ITEMS.find((m) => m.id === "MI-002")!] },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-106")!] },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-205")!, MENU_ITEMS.find((m) => m.id === "MI-202")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-304")!, MENU_ITEMS.find((m) => m.id === "MI-301")!] },
    ],
  },
];

// ---- Custom Event Menus ----
export const SPECIAL_MENUS: FestivalMenu[] = [
  {
    id: "SM-SPORTS",
    name: "Sports Day Special",
    festival: "Annual Sports Day",
    date: "2026-08-15",
    description: "High-energy meals for sports day participants - extra protein and hydration",
    cuisine: "Multi-Cuisine",
    estimatedBudget: "₹40,000",
    isAnnual: false,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-005")!, MENU_ITEMS.find((m) => m.id === "MI-007")!], notes: "High protein breakfast for athletes" },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-109")!, MENU_ITEMS.find((m) => m.id === "MI-103")!], notes: "Energy-packed lunch" },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-202")!, MENU_ITEMS.find((m) => m.id === "MI-206")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-304")!] },
    ],
  },
  {
    id: "SM-ANNUALDAY",
    name: "Annual Day Celebration",
    festival: "Hostel Annual Day",
    date: "2026-12-15",
    description: "Grand menu for the annual day celebration with special dishes",
    cuisine: "Multi-Cuisine",
    estimatedBudget: "₹95,000",
    isAnnual: true,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-008")!, MENU_ITEMS.find((m) => m.id === "MI-007")!] },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-104")!] },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-204")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-301")!, MENU_ITEMS.find((m) => m.id === "MI-107")!] },
    ],
  },
  {
    id: "SM-FAREWELL",
    name: "Farewell Dinner",
    festival: "Student Farewell",
    date: "2026-05-30",
    description: "Special farewell dinner for outgoing students",
    cuisine: "Multi-Cuisine",
    estimatedBudget: "₹50,000",
    isAnnual: false,
    slots: [
      { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-003")!, MENU_ITEMS.find((m) => m.id === "MI-007")!] },
      { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-106")!] },
      { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-204")!, MENU_ITEMS.find((m) => m.id === "MI-206")!] },
      { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-104")!], notes: "Special farewell dinner" },
    ],
  },
];

// ---- Diet Plans ----
export const DIET_PLANS: DietPlan[] = [
  {
    id: "DP-DIABETIC",
    name: "Diabetic Care Plan",
    dietType: "Diabetic",
    description: "Low-sugar, low-carb meals designed for diabetic residents with balanced nutrition",
    suitableFor: ["Diabetic patients", "Pre-diabetic individuals", "Sugar-conscious residents"],
    dailyCalorieTarget: 1800,
    mealPlans: [
      {
        category: "Breakfast",
        items: [MENU_ITEMS.find((m) => m.id === "MI-004")!, MENU_ITEMS.find((m) => m.id === "MI-202")!],
        notes: "Low sugar, high fiber breakfast",
      },
      {
        category: "Lunch",
        items: [MENU_ITEMS.find((m) => m.id === "MI-106")!, MENU_ITEMS.find((m) => m.id === "MI-304")!],
        notes: "No added sugar, whole grains only",
      },
      {
        category: "Snacks",
        items: [MENU_ITEMS.find((m) => m.id === "MI-202")!],
        notes: "Fresh fruit or nuts recommended",
      },
      {
        category: "Dinner",
        items: [MENU_ITEMS.find((m) => m.id === "MI-304")!, MENU_ITEMS.find((m) => m.id === "MI-106")!],
        notes: "Light dinner with low carbs",
      },
    ],
  },
  {
    id: "DP-HIGH-PROTEIN",
    name: "High Protein Plan",
    dietType: "High-Protein",
    description: "Protein-rich meals for athletes, bodybuilders, and growing students",
    suitableFor: ["Athletes", "Bodybuilders", "Teenagers", "Gym-goers"],
    dailyCalorieTarget: 2500,
    mealPlans: [
      {
        category: "Breakfast",
        items: [MENU_ITEMS.find((m) => m.id === "MI-005")!, MENU_ITEMS.find((m) => m.id === "MI-007")!],
        notes: "High protein start to the day",
      },
      {
        category: "Lunch",
        items: [MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-109")!],
        notes: "Double protein portions",
      },
      {
        category: "Snacks",
        items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-208")!],
        notes: "Protein-rich snacks",
      },
      {
        category: "Dinner",
        items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-301")!],
        notes: "High protein dinner",
      },
    ],
  },
  {
    id: "DP-LOW-FAT",
    name: "Low Fat / Weight Management",
    dietType: "Low-Fat",
    description: "Low-fat, low-calorie meals for weight management and heart health",
    suitableFor: ["Weight watchers", "Heart patients", "Health-conscious residents"],
    dailyCalorieTarget: 1600,
    mealPlans: [
      {
        category: "Breakfast",
        items: [MENU_ITEMS.find((m) => m.id === "MI-002")!, MENU_ITEMS.find((m) => m.id === "MI-004")!],
        notes: "Steamed, no oil breakfast",
      },
      {
        category: "Lunch",
        items: [MENU_ITEMS.find((m) => m.id === "MI-106")!, MENU_ITEMS.find((m) => m.id === "MI-304")!],
        notes: "Low oil, steamed preparations",
      },
      {
        category: "Snacks",
        items: [MENU_ITEMS.find((m) => m.id === "MI-202")!, MENU_ITEMS.find((m) => m.id === "MI-205")!],
        notes: "Steamed or fresh snacks",
      },
      {
        category: "Dinner",
        items: [MENU_ITEMS.find((m) => m.id === "MI-304")!, MENU_ITEMS.find((m) => m.id === "MI-106")!],
        notes: "Light dinner, minimal oil",
      },
    ],
  },
  {
    id: "DP-JAIN",
    name: "Jain Meal Plan",
    dietType: "Jain",
    description: "Jain-friendly meals prepared without onion, garlic, or root vegetables",
    suitableFor: ["Jain residents", "Those observing Jain dietary practices"],
    dailyCalorieTarget: 2000,
    mealPlans: [
      {
        category: "Breakfast",
        items: [MENU_ITEMS.find((m) => m.id === "MI-004")!, MENU_ITEMS.find((m) => m.id === "MI-007")!],
        notes: "Prepared without onion & garlic",
      },
      {
        category: "Lunch",
        items: [MENU_ITEMS.find((m) => m.id === "MI-106")!, MENU_ITEMS.find((m) => m.id === "MI-304")!],
        notes: "Jain preparation - no root vegetables",
      },
      {
        category: "Snacks",
        items: [MENU_ITEMS.find((m) => m.id === "MI-202")!, MENU_ITEMS.find((m) => m.id === "MI-205")!],
        notes: "Jain-friendly snacks",
      },
      {
        category: "Dinner",
        items: [MENU_ITEMS.find((m) => m.id === "MI-306")!, MENU_ITEMS.find((m) => m.id === "MI-307")!],
        notes: "Jain dinner options",
      },
    ],
  },
  {
    id: "DP-VEGAN",
    name: "Vegan Plan",
    dietType: "Vegan",
    description: "100% plant-based meals with no animal products whatsoever",
    suitableFor: ["Vegan residents", "Plant-based diet followers"],
    dailyCalorieTarget: 2100,
    mealPlans: [
      {
        category: "Breakfast",
        items: [MENU_ITEMS.find((m) => m.id === "MI-002")!, MENU_ITEMS.find((m) => m.id === "MI-004")!],
        notes: "100% plant-based breakfast",
      },
      {
        category: "Lunch",
        items: [MENU_ITEMS.find((m) => m.id === "MI-106")!, MENU_ITEMS.find((m) => m.id === "MI-109")!, MENU_ITEMS.find((m) => m.id === "MI-103")!],
        notes: "Plant-based protein sources",
      },
      {
        category: "Snacks",
        items: [MENU_ITEMS.find((m) => m.id === "MI-202")!, MENU_ITEMS.find((m) => m.id === "MI-205")!],
        notes: "Vegan snacks",
      },
      {
        category: "Dinner",
        items: [MENU_ITEMS.find((m) => m.id === "MI-304")!, MENU_ITEMS.find((m) => m.id === "MI-306")!],
        notes: "Vegan dinner options",
      },
    ],
  },
];

// ---- Menu Templates ----
export const MENU_TEMPLATES: MenuTemplate[] = [
  {
    id: "TMPL-STANDARD",
    name: "Standard Weekly Template",
    description: "Standard rotation menu template for regular weeks",
    isActive: true,
    days: [
      {
        dayName: "Monday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-002")!, MENU_ITEMS.find((m) => m.id === "MI-006")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-109")!, MENU_ITEMS.find((m) => m.id === "MI-103")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-205")!, MENU_ITEMS.find((m) => m.id === "MI-203")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-302")!, MENU_ITEMS.find((m) => m.id === "MI-107")!] },
        ],
      },
      {
        dayName: "Tuesday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-004")!, MENU_ITEMS.find((m) => m.id === "MI-007")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-102")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-204")!, MENU_ITEMS.find((m) => m.id === "MI-203")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-305")!, MENU_ITEMS.find((m) => m.id === "MI-102")!] },
        ],
      },
      {
        dayName: "Wednesday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-003")!, MENU_ITEMS.find((m) => m.id === "MI-002")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-106")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-202")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-306")!] },
        ],
      },
      {
        dayName: "Thursday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-001")!, MENU_ITEMS.find((m) => m.id === "MI-005")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-102")!, MENU_ITEMS.find((m) => m.id === "MI-103")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-201")!, MENU_ITEMS.find((m) => m.id === "MI-208")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-301")!, MENU_ITEMS.find((m) => m.id === "MI-107")!] },
        ],
      },
      {
        dayName: "Friday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-008")!, MENU_ITEMS.find((m) => m.id === "MI-004")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-108")!, MENU_ITEMS.find((m) => m.id === "MI-106")!, MENU_ITEMS.find((m) => m.id === "MI-103")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-204")!, MENU_ITEMS.find((m) => m.id === "MI-206")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-308")!, MENU_ITEMS.find((m) => m.id === "MI-306")!] },
        ],
      },
      {
        dayName: "Saturday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-003")!, MENU_ITEMS.find((m) => m.id === "MI-006")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-102")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-205")!, MENU_ITEMS.find((m) => m.id === "MI-202")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-304")!, MENU_ITEMS.find((m) => m.id === "MI-307")!] },
        ],
      },
      {
        dayName: "Sunday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-001")!, MENU_ITEMS.find((m) => m.id === "MI-007")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-105")!, MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-104")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-207")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-306")!] },
        ],
      },
    ],
  },
  {
    id: "TMPL-SPECIAL",
    name: "Weekend Special Template",
    description: "Enhanced weekend menu with special dishes for Saturday & Sunday",
    isActive: true,
    days: [
      {
        dayName: "Saturday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-008")!, MENU_ITEMS.find((m) => m.id === "MI-003")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-110")!, MENU_ITEMS.find((m) => m.id === "MI-105")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-206")!, MENU_ITEMS.find((m) => m.id === "MI-204")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-301")!] },
        ],
      },
      {
        dayName: "Sunday",
        slots: [
          { category: "Breakfast", items: [MENU_ITEMS.find((m) => m.id === "MI-001")!, MENU_ITEMS.find((m) => m.id === "MI-005")!] },
          { category: "Lunch", items: [MENU_ITEMS.find((m) => m.id === "MI-108")!, MENU_ITEMS.find((m) => m.id === "MI-101")!, MENU_ITEMS.find((m) => m.id === "MI-104")!] },
          { category: "Snacks", items: [MENU_ITEMS.find((m) => m.id === "MI-208")!, MENU_ITEMS.find((m) => m.id === "MI-202")!] },
          { category: "Dinner", items: [MENU_ITEMS.find((m) => m.id === "MI-303")!, MENU_ITEMS.find((m) => m.id === "MI-304")!] },
        ],
      },
    ],
  },
];

// ---- Stats helper ----
export function getMenuStats() {
  return {
    totalMenuItems: MENU_ITEMS.length,
    activeTemplates: MENU_TEMPLATES.filter((t) => t.isActive).length,
    festivalsPlanned: FESTIVAL_MENUS.length,
    dietPlans: DIET_PLANS.length,
    mealsToday: TODAY_PLAN.slots.reduce((sum, s) => sum + s.items.length, 0),
    categoriesCovered: new Set(MENU_ITEMS.map((m) => m.category)).size,
  };
}

