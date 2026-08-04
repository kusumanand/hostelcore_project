// ============================================================
// Mess Manager Portal — mock data (frontend only)
// ============================================================

export const MESS_MANAGER = {
  name: "Ramesh Yadav",
  designation: "Mess Manager",
  email: "ramesh.yadav@hostelcore.edu",
  phone: "+91 98200 33221",
  shift: "6:00 AM – 3:00 PM",
  photoInitials: "RY",
};

export const MESS_OVERVIEW = {
  mealsServedToday: 512,
  attendanceRate: 92,
  preBookings: 486,
  pendingSpecialRequests: 3,
  lowStockItems: 5,
  todaysPurchaseValue: 18400,
  kitchenStaffOnDuty: 7,
  pendingComplaints: 2,
};

export const HYGIENE_STATUS = { checklist: "Completed", equipment: "All Operational" };

// ---- Meal Management ----
export const DAILY_MENU = {
  breakfast: "Poha, Sprouts, Tea/Coffee, Banana",
  lunch: "Dal, Rice, Roti, Mixed Veg, Salad, Curd",
  snacks: "Samosa, Tea",
  dinner: "Paneer Curry, Rice, Roti, Salad",
};
export const WEEKLY_MENU = [
  { day: "Monday", breakfast: "Poha, Tea", lunch: "Dal, Rice, Roti, Mixed Veg", snacks: "Samosa, Tea", dinner: "Paneer Curry, Rice, Roti" },
  { day: "Tuesday", breakfast: "Idli Sambhar", lunch: "Rajma, Rice, Roti, Salad", snacks: "Bread Pakora", dinner: "Chole, Rice, Roti" },
  { day: "Wednesday", breakfast: "Aloo Paratha, Curd", lunch: "Kadhi, Rice, Roti", snacks: "Cutlet, Tea", dinner: "Mix Veg, Dal, Roti" },
  { day: "Thursday", breakfast: "Upma, Tea", lunch: "Chana, Rice, Roti, Salad", snacks: "Momos", dinner: "Palak Paneer, Rice, Roti" },
  { day: "Friday", breakfast: "Sandwich, Juice", lunch: "Dal Fry, Rice, Roti", snacks: "Chips, Tea", dinner: "Egg Curry / Veg Kofta, Rice" },
  { day: "Saturday", breakfast: "Poha, Tea", lunch: "Sambhar, Rice, Roti", snacks: "Pakora", dinner: "Special Thali" },
  { day: "Sunday", breakfast: "Chole Bhature", lunch: "Biryani, Raita", snacks: "Ice Cream", dinner: "Light Khichdi" },
];
export const FESTIVAL_MENUS = [
  { id: "FM-1", occasion: "Independence Day", date: "15 Aug 2026", specialItems: "Tricolor Pulao, Jalebi, Kheer" },
  { id: "FM-2", occasion: "Diwali", date: "01 Nov 2026", specialItems: "Special Thali, Sweets Counter" },
];
export const NUTRITION_INFO = [
  { meal: "Breakfast", calories: 420, protein: "14g", carbs: "58g", fat: "12g" },
  { meal: "Lunch", calories: 680, protein: "22g", carbs: "95g", fat: "18g" },
  { meal: "Snacks", calories: 250, protein: "6g", carbs: "32g", fat: "10g" },
  { meal: "Dinner", calories: 590, protein: "20g", carbs: "78g", fat: "15g" },
];
export const MEAL_TIMINGS = [
  { meal: "Breakfast", time: "07:00 – 09:00 AM" },
  { meal: "Lunch", time: "12:00 – 02:00 PM" },
  { meal: "Snacks", time: "04:00 – 05:00 PM" },
  { meal: "Dinner", time: "07:00 – 09:00 PM" },
];

// ---- Meal pre-bookings ----
export interface MealBooking { id: string; student: string; room: string; meal: string; date: string; type: "Regular" | "Special" | "Skip"; status: "Confirmed" | "Pending" }
export const TODAYS_BOOKINGS: MealBooking[] = [
  { id: "MB-1", student: "Aarav Mehta", room: "B-204", meal: "Lunch", date: "30 Jul 2026", type: "Regular", status: "Confirmed" },
  { id: "MB-2", student: "Priya Sharma", room: "C-112", meal: "Dinner", date: "30 Jul 2026", type: "Skip", status: "Confirmed" },
];
export const SPECIAL_REQUESTS: MealBooking[] = [
  { id: "MB-3", student: "Kabir Sen", room: "B-204", meal: "Lunch", date: "31 Jul 2026", type: "Special", status: "Pending" },
];
export const BOOKING_CAPACITY = { breakfast: { booked: 420, capacity: 500 }, lunch: { booked: 486, capacity: 500 }, dinner: { booked: 401, capacity: 500 } };
export const BOOKING_ANALYTICS = [
  { day: "Mon", bookings: 470 }, { day: "Tue", bookings: 485 }, { day: "Wed", bookings: 462 },
  { day: "Thu", bookings: 490 }, { day: "Fri", bookings: 455 }, { day: "Sat", bookings: 410 }, { day: "Sun", bookings: 398 },
];

// ---- Kitchen operations ----
export const KITCHEN_STAFF = [
  { id: "K-1", name: "Suresh Kumar", role: "Head Cook", shift: "6 AM – 3 PM", status: "On Duty" },
  { id: "K-2", name: "Manoj Tiwari", role: "Assistant Cook", shift: "6 AM – 3 PM", status: "On Duty" },
  { id: "K-3", name: "Geeta Devi", role: "Helper", shift: "3 PM – 10 PM", status: "Off Duty" },
];
export const PREP_LIST = [
  { item: "Chop vegetables for lunch", status: "Completed" },
  { item: "Marinate paneer for dinner", status: "In Progress" },
  { item: "Prepare dinner rotis dough", status: "Pending" },
];
export const CLEANING_CHECKLIST = [
  { task: "Clean kitchen floor", done: true },
  { task: "Sanitize cutting boards", done: true },
  { task: "Wash storage containers", done: false },
];
export const EQUIPMENT_STATUS = [
  { name: "Commercial Oven", status: "Operational" },
  { name: "Rice Cooker (Bulk)", status: "Operational" },
  { name: "Chapati Maker", status: "Needs Service" },
];

// ---- Inventory ----
export interface InventoryItem { id: string; name: string; category: "Vegetables" | "Fruits" | "Dairy" | "Grocery" | "Spices" | "Oils" | "Beverages"; stock: number; unit: string; threshold: number; expiry?: string }
export const INVENTORY: InventoryItem[] = [
  { id: "INV-1", name: "Potatoes", category: "Vegetables", stock: 80, unit: "kg", threshold: 50 },
  { id: "INV-2", name: "Tomatoes", category: "Vegetables", stock: 25, unit: "kg", threshold: 30 },
  { id: "INV-3", name: "Milk", category: "Dairy", stock: 60, unit: "L", threshold: 40, expiry: "01 Aug 2026" },
  { id: "INV-4", name: "Rice", category: "Grocery", stock: 300, unit: "kg", threshold: 100 },
  { id: "INV-5", name: "Cooking Oil", category: "Oils", stock: 18, unit: "L", threshold: 25 },
  { id: "INV-6", name: "Turmeric Powder", category: "Spices", stock: 8, unit: "kg", threshold: 10 },
];
export const PURCHASE_REQUESTS = [
  { id: "PR-1", item: "Tomatoes", qty: "40 kg", status: "Pending", raisedOn: "29 Jul 2026" },
];
export const PURCHASE_ORDERS = [
  { id: "PO-91", vendor: "Fresh Farms Supplier", items: "Vegetables Bundle", amount: 8400, date: "28 Jul 2026", status: "Delivered" },
  { id: "PO-90", vendor: "Amul Distributors", items: "Milk & Dairy", amount: 6200, date: "27 Jul 2026", status: "Delivered" },
];
export const SUPPLIERS = [
  { id: "SUP-1", name: "Fresh Farms Supplier", category: "Vegetables & Fruits", contact: "+91 98111 22334" },
  { id: "SUP-2", name: "Amul Distributors", category: "Dairy", contact: "+91 98111 55667" },
  { id: "SUP-3", name: "Grand Grocers", category: "Grocery & Spices", contact: "+91 98111 88990" },
];

// ---- Assets ----
export const MESS_ASSETS = [
  { id: "AST-1", name: "Commercial Refrigerator", category: "Equipment", status: "Operational", lastService: "10 Jun 2026" },
  { id: "AST-2", name: "Dining Tables (x20)", category: "Furniture", status: "Operational", lastService: "N/A" },
  { id: "AST-3", name: "Steel Utensil Set", category: "Utensils", status: "Operational", lastService: "N/A" },
  { id: "AST-4", name: "Chapati Maker", category: "Equipment", status: "Needs Service", lastService: "15 Mar 2026" },
];

// ---- Feedback & Complaints ----
export const MEAL_RATINGS = { food: 4.2, hygiene: 4.5, overall: 4.3 };
export interface MessComplaint { id: string; title: string; category: "Food Quality" | "Hygiene" | "Service" | "Other"; raisedBy: string; raisedOn: string; status: "Open" | "In Progress" | "Resolved" }
export const MESS_COMPLAINTS: MessComplaint[] = [
  { id: "CMP-1", title: "Lunch was undercooked yesterday", category: "Food Quality", raisedBy: "Priya Sharma", raisedOn: "29 Jul 2026", status: "In Progress" },
  { id: "CMP-2", title: "Dining hall tables need cleaning", category: "Hygiene", raisedBy: "Aarav Mehta", raisedOn: "28 Jul 2026", status: "Open" },
];
export const STUDENT_SUGGESTIONS = [
  { id: "SG-1", suggestion: "Please add more variety in Sunday breakfast", student: "Kabir Sen", date: "27 Jul 2026" },
];

// ---- Hygiene & QC ----
export const HYGIENE_CHECKLIST = [
  { task: "Kitchen floor sanitized", done: true },
  { task: "Food storage temperature checked", done: true },
  { task: "Staff wearing gloves & caps", done: true },
  { task: "Waste disposed properly", done: false },
];
export const TEMPERATURE_LOGS = [
  { time: "08:00 AM", fridge: "4°C", freezer: "-18°C" },
  { time: "02:00 PM", fridge: "5°C", freezer: "-17°C" },
];
export const PEST_CONTROL_SCHEDULE = [{ area: "Kitchen & Storage", frequency: "Monthly", nextDue: "15 Aug 2026" }];
export const AUDIT_REPORTS = [
  { id: "AUD-1", date: "15 Jul 2026", score: "92/100", inspector: "Municipal Health Dept." },
];

// ---- Reports ----
export const MEALS_SERVED_TREND = [
  { day: "Mon", meals: 1420 }, { day: "Tue", meals: 1465 }, { day: "Wed", meals: 1390 },
  { day: "Thu", meals: 1480 }, { day: "Fri", meals: 1410 }, { day: "Sat", meals: 1250 }, { day: "Sun", meals: 1180 },
];
export const COST_ANALYSIS = [
  { category: "Vegetables", cost: 24000 }, { category: "Dairy", cost: 18000 }, { category: "Grocery", cost: 32000 }, { category: "Spices & Oils", cost: 9500 },
];
export const WASTAGE_ANALYSIS = [
  { meal: "Breakfast", wastagePct: 4 }, { meal: "Lunch", wastagePct: 8 }, { meal: "Snacks", wastagePct: 3 }, { meal: "Dinner", wastagePct: 6 },
];

// ---- Notifications ----
export interface MessPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Inventory" | "Booking" | "Complaint" | "Vendor" | "General" }
export const MESS_NOTIFICATIONS: MessPortalNotification[] = [
  { id: "N1", title: "Low stock alert", body: "Tomatoes below threshold (25 kg left)", time: "1 hour ago", read: false, category: "Inventory" },
  { id: "N2", title: "New special meal request", body: "Kabir Sen requested a special meal for 31 Jul", time: "3 hours ago", read: false, category: "Booking" },
  { id: "N3", title: "New complaint", body: "Hygiene complaint raised for dining hall", time: "Yesterday", read: true, category: "Complaint" },
];
export const MESS_FAQS = [
  { q: "How do I publish tomorrow's menu?", a: "Go to Meal Management → Meal Planning, edit the day's menu, and click Publish." },
  { q: "How do I approve a special meal request?", a: "Go to Meal Pre-Booking Management → Special Meal Requests and approve or deny the request." },
];
