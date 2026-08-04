// ============================================================
// MEAL MANAGEMENT - Data Types & Sample Data
// ============================================================

import type { MealCategory } from "./menu-data";

// ---- Meal Pre-Booking ----
export interface MealPreBooking {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  mealCategory: MealCategory;
  date: string;
  startDate: string;
  endDate: string;
  status: "Active" | "Completed" | "Cancelled";
  notes?: string;
  createdAt: string;
}

// ---- Meal Cancellation ----
export interface MealCancellation {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  mealCategory: MealCategory;
  date: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  requestedAt: string;
  processedAt?: string;
  processedBy?: string;
}

// ---- Packed Meal Request ----
export interface PackedMealRequest {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  mealCategory: MealCategory;
  date: string;
  pickupTime: string;
  quantity: number;
  notes?: string;
  status: "Pending" | "Ready" | "Picked Up" | "Cancelled";
  createdAt: string;
}

// ---- Special Diet Request ----
export interface SpecialDietRequest {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  dietType: string;
  reason: string;
  medicalCondition?: string;
  preferredItems?: string[];
  avoidItems?: string[];
  startDate: string;
  endDate: string;
  status: "Pending" | "Approved" | "Rejected" | "Active" | "Expired";
  createdAt: string;
  approvedBy?: string;
  approvedAt?: string;
}

// ---- Booking Approval ----
export interface BookingApproval {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  type: "Pre-Booking" | "Extra Meal" | "Guest Meal" | "Packed Meal" | "Special Diet";
  mealCategory: MealCategory;
  date: string;
  amount: number;
  notes?: string;
  status: "Pending" | "Approved" | "Rejected";
  requestedAt: string;
  processedAt?: string;
  processedBy?: string;
}

// ---- Resident Meal Plan / Preferences ----
export type DietPreference = "Veg" | "Non-Veg" | "Jain" | "Vegan" | "Eggetarian";
export type MealStatus = "Active" | "On Hold" | "Exempted";

export interface ResidentMealPlan {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  dietPreference: DietPreference;
  mealStatus: MealStatus;
  allergies: string[];
  dietRestrictions: string[];
  medicalConditions: string[];
  preferredItems: string[];
  dislikedItems: string[];
  breakfast: boolean;
  lunch: boolean;
  snacks: boolean;
  dinner: boolean;
  mealHold?: {
    startDate: string;
    endDate: string;
    reason: string;
  } | null;
  exemption?: {
    reason: string;
    approvedBy: string;
    startDate: string;
    endDate: string;
  } | null;
}

// ---- Meal Exemption ----
export interface MealExemption {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  reason: string;
  startDate: string;
  endDate: string;
  applicableMeals: MealCategory[];
  status: "Active" | "Expired" | "Revoked";
  approvedBy: string;
  approvedAt: string;
  notes?: string;
}

// ---- Temporary Meal Hold ----
export interface TempMealHold {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  startDate: string;
  endDate: string;
  reason: string;
  holdMeals: MealCategory[];
  status: "Active" | "Expired" | "Cancelled";
  createdAt: string;
  createdBy: string;
}

// ============================================================
// SAMPLE DATA
// ============================================================

export const RESIDENT_MEAL_PLANS: ResidentMealPlan[] = [
  {
    id: "RMP-001",
    residentId: "RST-1001",
    residentName: "Amit Sharma",
    roomNo: "A-101",
    dietPreference: "Non-Veg",
    mealStatus: "Active",
    allergies: ["Peanuts"],
    dietRestrictions: ["Low sodium"],
    medicalConditions: ["None"],
    preferredItems: ["Chicken", "Paneer"],
    dislikedItems: ["Okra", "Bitter gourd"],
    breakfast: true,
    lunch: true,
    snacks: true,
    dinner: true,
  },
  {
    id: "RMP-002",
    residentId: "RST-1002",
    residentName: "Sneha Patel",
    roomNo: "B-204",
    dietPreference: "Jain",
    mealStatus: "Active",
    allergies: [],
    dietRestrictions: ["No onion", "No garlic", "No root vegetables"],
    medicalConditions: ["None"],
    preferredItems: ["Dal", "Rice", "Vegetables"],
    dislikedItems: [],
    breakfast: true,
    lunch: true,
    snacks: false,
    dinner: true,
  },
  {
    id: "RMP-003",
    residentId: "RST-1003",
    residentName: "Rahul Verma",
    roomNo: "C-302",
    dietPreference: "Veg",
    mealStatus: "Active",
    allergies: ["Dairy"],
    dietRestrictions: ["Lactose intolerant"],
    medicalConditions: ["Lactose Intolerance"],
    preferredItems: ["Soy products", "Vegetables"],
    dislikedItems: ["Mushroom"],
    breakfast: true,
    lunch: true,
    snacks: true,
    dinner: true,
  },
  {
    id: "RMP-004",
    residentId: "RST-1004",
    residentName: "Priya Singh",
    roomNo: "A-110",
    dietPreference: "Vegan",
    mealStatus: "Active",
    allergies: [],
    dietRestrictions: ["No animal products"],
    medicalConditions: ["None"],
    preferredItems: ["Fruits", "Salads", "Plant-based"],
    dislikedItems: [],
    breakfast: true,
    lunch: true,
    snacks: true,
    dinner: true,
  },
  {
    id: "RMP-005",
    residentId: "RST-1005",
    residentName: "Vikram Joshi",
    roomNo: "B-206",
    dietPreference: "Non-Veg",
    mealStatus: "On Hold",
    allergies: ["Shellfish"],
    dietRestrictions: [],
    medicalConditions: ["None"],
    preferredItems: ["Fish", "Eggs", "Chicken"],
    dislikedItems: ["Pork"],
    breakfast: true,
    lunch: true,
    snacks: false,
    dinner: true,
    mealHold: {
      startDate: "2026-07-25",
      endDate: "2026-08-10",
      reason: "Medical leave - out of station",
    },
  },
];

export const MEAL_PRE_BOOKINGS: MealPreBooking[] = [
  { id: "MPB-001", residentId: "RST-1001", residentName: "Amit Sharma", roomNo: "A-101", mealCategory: "Breakfast", date: "2026-07-22", startDate: "2026-07-22", endDate: "2026-07-22", status: "Active", notes: "Daily breakfast pre-booked", createdAt: "2026-07-21" },
  { id: "MPB-002", residentId: "RST-1001", residentName: "Amit Sharma", roomNo: "A-101", mealCategory: "Lunch", date: "2026-07-22", startDate: "2026-07-22", endDate: "2026-07-22", status: "Active", notes: "Daily lunch pre-booked", createdAt: "2026-07-21" },
  { id: "MPB-003", residentId: "RST-1002", residentName: "Sneha Patel", roomNo: "B-204", mealCategory: "Dinner", date: "2026-07-22", startDate: "2026-07-22", endDate: "2026-07-22", status: "Active", notes: "", createdAt: "2026-07-21" },
  { id: "MPB-004", residentId: "RST-1003", residentName: "Rahul Verma", roomNo: "C-302", mealCategory: "Lunch", date: "2026-07-23", startDate: "2026-07-23", endDate: "2026-07-23", status: "Active", notes: "Extra hungry today!", createdAt: "2026-07-22" },
  { id: "MPB-005", residentId: "RST-1004", residentName: "Priya Singh", roomNo: "A-110", mealCategory: "Breakfast", date: "2026-07-22", startDate: "2026-07-22", endDate: "2026-07-22", status: "Cancelled", notes: "Out for exam", createdAt: "2026-07-20" },
];

export const MEAL_CANCELLATIONS: MealCancellation[] = [
  { id: "MC-001", residentId: "RST-1004", residentName: "Priya Singh", roomNo: "A-110", mealCategory: "Breakfast", date: "2026-07-22", reason: "Early morning exam", status: "Approved", requestedAt: "2026-07-21", processedAt: "2026-07-21", processedBy: "Mess Manager" },
  { id: "MC-002", residentId: "RST-1005", residentName: "Vikram Joshi", roomNo: "B-206", mealCategory: "Dinner", date: "2026-07-23", reason: "Going out with family", status: "Pending", requestedAt: "2026-07-22" },
  { id: "MC-003", residentId: "RST-1002", residentName: "Sneha Patel", roomNo: "B-204", mealCategory: "Snacks", date: "2026-07-24", reason: "Medical appointment", status: "Approved", requestedAt: "2026-07-22", processedAt: "2026-07-22", processedBy: "Warden" },
];

export const PACKED_MEAL_REQUESTS: PackedMealRequest[] = [
  { id: "PMR-001", residentId: "RST-1003", residentName: "Rahul Verma", roomNo: "C-302", mealCategory: "Lunch", date: "2026-07-22", pickupTime: "12:30", quantity: 2, notes: "Extra rotis please", status: "Ready", createdAt: "2026-07-22" },
  { id: "PMR-002", residentId: "RST-1001", residentName: "Amit Sharma", roomNo: "A-101", mealCategory: "Dinner", date: "2026-07-22", pickupTime: "19:00", quantity: 1, status: "Picked Up", createdAt: "2026-07-22" },
  { id: "PMR-003", residentId: "RST-1005", residentName: "Vikram Joshi", roomNo: "B-206", mealCategory: "Breakfast", date: "2026-07-23", pickupTime: "08:00", quantity: 1, notes: "Packed for trip", status: "Pending", createdAt: "2026-07-22" },
];

export const SPECIAL_DIET_REQUESTS: SpecialDietRequest[] = [
  { id: "SDR-001", residentId: "RST-1003", residentName: "Rahul Verma", roomNo: "C-302", dietType: "Lactose-Free", reason: "Lactose intolerant - need dairy-free options", medicalCondition: "Lactose Intolerance", preferredItems: ["Soy milk", "Vegan cheese"], avoidItems: ["Milk", "Cheese", "Butter", "Cream"], startDate: "2026-07-01", endDate: "2026-12-31", status: "Active", createdAt: "2026-06-25", approvedBy: "Mess Manager", approvedAt: "2026-06-26" },
  { id: "SDR-002", residentId: "RST-1004", residentName: "Priya Singh", roomNo: "A-110", dietType: "Vegan", reason: "Following vegan lifestyle", preferredItems: ["Plant-based proteins", "Salads", "Fruits"], avoidItems: ["Meat", "Dairy", "Eggs", "Honey"], startDate: "2026-07-15", endDate: "2026-12-31", status: "Pending", createdAt: "2026-07-10" },
  { id: "SDR-003", residentId: "RST-1002", residentName: "Sneha Patel", roomNo: "B-204", dietType: "Jain", reason: "Religious dietary restrictions", medicalCondition: "None", preferredItems: ["Vegetables", "Dal", "Rice"], avoidItems: ["Onion", "Garlic", "Potato", "Root vegetables"], startDate: "2026-06-01", endDate: "2026-12-31", status: "Active", createdAt: "2026-05-28", approvedBy: "Warden", approvedAt: "2026-05-30" },
];

export const BOOKING_APPROVALS: BookingApproval[] = [
  { id: "BA-001", residentId: "RST-1004", residentName: "Priya Singh", roomNo: "A-110", type: "Guest Meal", mealCategory: "Dinner", date: "2026-07-22", amount: 240, notes: "Family of 2 visiting", status: "Pending", requestedAt: "2026-07-21" },
  { id: "BA-002", residentId: "RST-1005", residentName: "Vikram Joshi", roomNo: "B-206", type: "Extra Meal", mealCategory: "Lunch", date: "2026-07-22", amount: 60, status: "Approved", requestedAt: "2026-07-21", processedAt: "2026-07-21", processedBy: "Mess Manager" },
  { id: "BA-003", residentId: "RST-1001", residentName: "Amit Sharma", roomNo: "A-101", type: "Packed Meal", mealCategory: "Dinner", date: "2026-07-23", amount: 70, notes: "Packed dinner for travel", status: "Approved", requestedAt: "2026-07-22", processedAt: "2026-07-22", processedBy: "Mess Manager" },
  { id: "BA-004", residentId: "RST-1003", residentName: "Rahul Verma", roomNo: "C-302", type: "Special Diet", mealCategory: "Lunch", date: "2026-07-22", amount: 0, status: "Rejected", requestedAt: "2026-07-20", processedAt: "2026-07-20", processedBy: "Warden" },
];

export const MEAL_EXEMPTIONS: MealExemption[] = [
  { id: "ME-001", residentId: "RST-1003", residentName: "Rahul Verma", roomNo: "C-302", reason: "Medical dietary exemption - lactose intolerant", startDate: "2026-07-01", endDate: "2026-12-31", applicableMeals: ["Breakfast", "Lunch", "Snacks", "Dinner"], status: "Active", approvedBy: "Mess Manager", approvedAt: "2026-06-26", notes: "All dairy to be substituted with soy alternatives" },
  { id: "ME-002", residentId: "RST-1005", residentName: "Vikram Joshi", roomNo: "B-206", reason: "Temporary medical exemption - post surgery", startDate: "2026-07-20", endDate: "2026-08-20", applicableMeals: ["Breakfast", "Lunch", "Dinner"], status: "Active", approvedBy: "Warden", approvedAt: "2026-07-19", notes: "Soft/liquid diet only" },
];

export const TEMP_MEAL_HOLDS: TempMealHold[] = [
  { id: "TMH-001", residentId: "RST-1005", residentName: "Vikram Joshi", roomNo: "B-206", startDate: "2026-07-25", endDate: "2026-08-10", reason: "Medical leave - out of station for treatment", holdMeals: ["Breakfast", "Lunch", "Snacks", "Dinner"], status: "Active", createdAt: "2026-07-22", createdBy: "Vikram Joshi" },
  { id: "TMH-002", residentId: "RST-1001", residentName: "Amit Sharma", roomNo: "A-101", startDate: "2026-08-05", endDate: "2026-08-12", reason: "Semester break - going home", holdMeals: ["Breakfast", "Lunch", "Dinner"], status: "Active", createdAt: "2026-07-20", createdBy: "Amit Sharma" },
  { id: "TMH-003", residentId: "RST-1004", residentName: "Priya Singh", roomNo: "A-110", startDate: "2026-07-10", endDate: "2026-07-20", reason: "Family event", holdMeals: ["Breakfast", "Lunch", "Snacks", "Dinner"], status: "Expired", createdAt: "2026-07-08", createdBy: "Priya Singh" },
];

// Helper function to get resident name from ID
const RESIDENT_MAP: Record<string, { name: string; room: string }> = {
  "RST-1001": { name: "Amit Sharma", room: "A-101" },
  "RST-1002": { name: "Sneha Patel", room: "B-204" },
  "RST-1003": { name: "Rahul Verma", room: "C-302" },
  "RST-1004": { name: "Priya Singh", room: "A-110" },
  "RST-1005": { name: "Vikram Joshi", room: "B-206" },
  "RST-1006": { name: "Neha Gupta", room: "D-401" },
};

export function getResidentInfo(id: string): { name: string; room: string } {
  return RESIDENT_MAP[id] || { name: "Unknown Resident", room: "N/A" };
}

export function getAllResidents(): { id: string; name: string; room: string }[] {
  return Object.entries(RESIDENT_MAP).map(([id, info]) => ({
    id,
    name: info.name,
    room: info.room,
  }));
}

