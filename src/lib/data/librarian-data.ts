// ============================================================
// Librarian Portal — mock data (frontend only)
// ============================================================

export const LIBRARIAN = {
  name: "Anjali Verma",
  designation: "Chief Librarian",
  email: "anjali.verma@hostelcore.edu",
  phone: "+91 98200 44556",
  shift: "9:00 AM – 5:00 PM",
  photoInitials: "AV",
};

export const LIBRARY_OVERVIEW = { totalBooks: 4820, available: 4120, issued: 680, overdue: 22, reservations: 14 };

export interface BookRecord { id: string; title: string; author: string; category: string; publisher: string; isbn: string; shelf: string; copies: number; available: number }
export const BOOKS: BookRecord[] = [
  { id: "BK-1001", title: "Introduction to Algorithms", author: "Thomas H. Cormen", category: "Computer Science", publisher: "MIT Press", isbn: "978-0262046305", shelf: "CS-12", copies: 5, available: 2 },
  { id: "BK-1002", title: "Operating System Concepts", author: "Abraham Silberschatz", category: "Computer Science", publisher: "Wiley", isbn: "978-1119800361", shelf: "CS-14", copies: 4, available: 3 },
  { id: "BK-1003", title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "History", publisher: "Harper", isbn: "978-0062316097", shelf: "HI-03", copies: 3, available: 0 },
  { id: "BK-1004", title: "Clean Code", author: "Robert C. Martin", category: "Computer Science", publisher: "Prentice Hall", isbn: "978-0132350884", shelf: "CS-15", copies: 6, available: 4 },
];
export const CATEGORIES = ["Computer Science", "History", "Fiction", "Mathematics", "Physics", "Literature"];
export const AUTHORS = ["Thomas H. Cormen", "Abraham Silberschatz", "Yuval Noah Harari", "Robert C. Martin"];
export const PUBLISHERS = ["MIT Press", "Wiley", "Harper", "Prentice Hall"];

// ---- Shelf Management ----
export interface ShelfRecord { id: string; code: string; location: string; capacity: number; occupied: number }
export const SHELVES: ShelfRecord[] = [
  { id: "SH-01", code: "CS-12", location: "Computer Science Section", capacity: 200, occupied: 145 },
  { id: "SH-02", code: "CS-14", location: "Computer Science Section", capacity: 200, occupied: 120 },
  { id: "SH-03", code: "CS-15", location: "Computer Science Section", capacity: 200, occupied: 98 },
  { id: "SH-04", code: "HI-03", location: "History Section", capacity: 150, occupied: 80 },
];

// ---- Issue & Return ----
export interface IssueRecord { id: string; book: string; student: string; room: string; issueDate: string; dueDate: string; status: "Issued" | "Returned" | "Overdue"; fine?: number }
export const ISSUE_RECORDS: IssueRecord[] = [
  { id: "ISS-501", book: "Introduction to Algorithms", student: "Aarav Mehta", room: "B-204", issueDate: "10 Jul 2026", dueDate: "24 Jul 2026", status: "Overdue", fine: 60 },
  { id: "ISS-502", book: "Clean Code", student: "Priya Sharma", room: "C-112", issueDate: "20 Jul 2026", dueDate: "03 Aug 2026", status: "Issued" },
  { id: "ISS-500", book: "Sapiens: A Brief History of Humankind", student: "Kabir Sen", room: "B-204", issueDate: "01 Jul 2026", dueDate: "15 Jul 2026", status: "Returned" },
];
export interface LostDamagedBook { id: string; book: string; student: string; reportedOn: string; fine: number; status: string; type: "Lost" | "Damaged" }
export const LOST_DAMAGED_BOOKS: LostDamagedBook[] = [
  { id: "LD-1", book: "Sapiens: A Brief History of Humankind", student: "Rohan Gupta", reportedOn: "22 Jul 2026", fine: 850, status: "Pending Payment", type: "Lost" },
];

// ---- Student library services ----
export interface StudentLibraryProfile { id: string; name: string; room: string; currentBorrowings: number; totalBorrowed: number; overdue: number }
export const STUDENT_LIBRARY_PROFILES: StudentLibraryProfile[] = [
  { id: "RST-1001", name: "Aarav Mehta", room: "B-204", currentBorrowings: 1, totalBorrowed: 12, overdue: 1 },
  { id: "RST-1002", name: "Kabir Sen", room: "B-204", currentBorrowings: 0, totalBorrowed: 8, overdue: 0 },
  { id: "RST-1015", name: "Priya Sharma", room: "C-112", currentBorrowings: 1, totalBorrowed: 5, overdue: 0 },
];
export const READING_HISTORY: Record<string, { book: string; date: string }[]> = {
  "RST-1001": [{ book: "Clean Architecture", date: "May 2026" }, { book: "Introduction to Algorithms", date: "Jul 2026" }],
};
export const RESERVATIONS = [
  { id: "RES-1", book: "Sapiens: A Brief History of Humankind", student: "Priya Sharma", requestedOn: "27 Jul 2026", status: "Pending" as const },
];

// ---- Digital library ----
export const DIGITAL_RESOURCES = {
  ebooks: [{ id: "EB-1", title: "Deep Learning (Goodfellow)", format: "PDF" }, { id: "EB-2", title: "The Pragmatic Programmer", format: "EPUB" }],
  notes: [{ id: "NT-1", title: "DBMS Unit 1-5 Notes", format: "PDF" }],
  questionPapers: [{ id: "QP-1", title: "OS Mid-Sem 2025", format: "PDF" }, { id: "QP-2", title: "DSA End-Sem 2025", format: "PDF" }],
  studyMaterials: [{ id: "SM-1", title: "Placement Prep Sheet", format: "Sheet" }],
  research: [{ id: "RR-1", title: "IEEE Access — ML Papers Collection", format: "Link" }],
};

// ---- Inventory (library assets) ----
export interface LibraryAsset { id: string; name: string; category: string; status: string; quantity: number; purchaseDate?: string }
export const LIBRARY_ASSETS: LibraryAsset[] = [
  { id: "LA-1", name: "Reading Tables", category: "Furniture", status: "Operational", quantity: 15 },
  { id: "LA-2", name: "Desktop Computers", category: "Computers", status: "Operational", quantity: 10 },
  { id: "LA-3", name: "Network Printer", category: "Printers", status: "Needs Service", quantity: 1 },
];

// ---- Reports ----
export const POPULAR_BOOKS = [
  { title: "Clean Code", issues: 24 }, { title: "Introduction to Algorithms", issues: 20 }, { title: "Sapiens", issues: 18 }, { title: "Operating System Concepts", issues: 15 },
];
export const ISSUES_TREND = [
  { month: "Mar", issues: 62 }, { month: "Apr", issues: 71 }, { month: "May", issues: 58 }, { month: "Jun", issues: 80 }, { month: "Jul", issues: 74 },
];
export const FINE_COLLECTION = { thisMonth: 1240, pending: 910 };

// ---- Notifications ----
export interface LibPortalNotification { id: string; title: string; body: string; time: string; read: boolean; category: "Due Date" | "Reservation" | "New Book" }
export const LIB_NOTIFICATIONS: LibPortalNotification[] = [
  { id: "N1", title: "Overdue reminder", body: "Aarav Mehta's book is 6 days overdue", time: "1 hour ago", read: false, category: "Due Date" },
  { id: "N2", title: "New reservation", body: "Priya Sharma reserved 'Sapiens'", time: "3 hours ago", read: false, category: "Reservation" },
  { id: "N3", title: "New arrivals", body: "12 new books added to Computer Science section", time: "Yesterday", read: true, category: "New Book" },
];

// ---- Queries with reply support ----
export interface LibraryQuery { id: string; from: string; type: string; query: string; time: string; reply?: string; repliedOn?: string }
export const LIBRARY_QUERIES: LibraryQuery[] = [
  { id: "Q1", from: "Aarav Mehta", type: "Student", query: "Can I renew my overdue book?", time: "Today, 9:15 AM" },
  { id: "Q2", from: "Prof. Rao", type: "Faculty", query: "Requesting 5 copies of 'Deep Learning' for the CS dept.", time: "Yesterday" },
];

// ---- Librarian's own requests ----
export interface LibrarianRequest { id: string; type: string; subject: string; description: string; submittedOn: string; status: "Submitted" | "Under Review" | "Approved" | "Rejected"; priority: "Low" | "Medium" | "High" }
export const LIBRARIAN_REQUESTS: LibrarianRequest[] = [
  { id: "LR-001", type: "Leave Request", subject: "Casual Leave - 2 days", description: "Requesting casual leave for 2 days for personal work.", submittedOn: "20 Jul 2026", status: "Under Review", priority: "Medium" },
  { id: "LR-002", type: "Purchase Request", subject: "New books for CS department", description: "Requesting approval to purchase 10 new books for the Computer Science section.", submittedOn: "18 Jul 2026", status: "Approved", priority: "High" },
  { id: "LR-003", type: "Maintenance Request", subject: "Printer repair", description: "The network printer in the library needs servicing.", submittedOn: "15 Jul 2026", status: "Submitted", priority: "Low" },
];