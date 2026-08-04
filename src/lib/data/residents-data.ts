export type ResidentStatus = "Active" | "On Leave" | "Pending Fee";

export interface Resident {
  id: string;
  name: string;
  phone: string;
  email: string;
  room: string;
  guardian: string;
  guardianPhone: string;
  course: string;
  feeStatus: "Paid" | "Partial" | "Due";
  status: ResidentStatus;
  admittedOn: string;
}

export interface ResidentExtras {
  emergency: string;
  medical: string;
  bloodGroup: string;
  wallet: string;
  vehicleNumber: string;
  vehicleModel: string;
  vehicleColor: string;
  parkingSlot: string;
}

export const PROFILE_EXTRAS: Record<string, ResidentExtras> = {
  "RST-1001": {
    emergency: "+91 98765 43210",
    medical: "None",
    bloodGroup: "O+",
    wallet: "₹1,200",
    vehicleNumber: "MP-09-AB-1234",
    vehicleModel: "Honda Activa",
    vehicleColor: "Red",
    parkingSlot: "P-12",
  },
  "RST-1002": {
    emergency: "+91 98765 43211",
    medical: "Asthma",
    bloodGroup: "B+",
    wallet: "₹800",
    vehicleNumber: "Not registered",
    vehicleModel: "N/A",
    vehicleColor: "N/A",
    parkingSlot: "Not assigned",
  },
  "RST-1003": {
    emergency: "+91 98765 43212",
    medical: "None",
    bloodGroup: "A+",
    wallet: "₹2,500",
    vehicleNumber: "MP-09-CD-5678",
    vehicleModel: "Hero Splendor",
    vehicleColor: "Black",
    parkingSlot: "P-08",
  },
  "RST-1004": {
    emergency: "+91 98765 43213",
    medical: "Diabetes",
    bloodGroup: "AB+",
    wallet: "₹0",
    vehicleNumber: "Not registered",
    vehicleModel: "N/A",
    vehicleColor: "N/A",
    parkingSlot: "Not assigned",
  },
  "RST-1005": {
    emergency: "+91 98765 43214",
    medical: "None",
    bloodGroup: "O-",
    wallet: "₹950",
    vehicleNumber: "MP-09-EF-9012",
    vehicleModel: "TVS Jupiter",
    vehicleColor: "Blue",
    parkingSlot: "P-15",
  },
};

export const RESIDENTS: Resident[] = [
  {
    id: "RST-1001",
    name: "Amit Sharma",
    phone: "+91 98765 43210",
    email: "amit.sharma@example.com",
    room: "A-101",
    guardian: "Rajesh Sharma",
    guardianPhone: "+91 98765 00001",
    course: "B.Tech CSE · 3rd Year",
    feeStatus: "Paid",
    status: "Active",
    admittedOn: "15 Jun 2025",
  },
  {
    id: "RST-1002",
    name: "Sneha Patel",
    phone: "+91 98765 43211",
    email: "sneha.patel@example.com",
    room: "B-204",
    guardian: "Dinesh Patel",
    guardianPhone: "+91 98765 00002",
    course: "B.Sc Nursing · 2nd Year",
    feeStatus: "Partial",
    status: "Active",
    admittedOn: "20 Jun 2025",
  },
  {
    id: "RST-1003",
    name: "Rahul Verma",
    phone: "+91 98765 43212",
    email: "rahul.verma@example.com",
    room: "C-302",
    guardian: "Suresh Verma",
    guardianPhone: "+91 98765 00003",
    course: "MBA · 1st Year",
    feeStatus: "Paid",
    status: "Active",
    admittedOn: "01 Jul 2025",
  },
  {
    id: "RST-1004",
    name: "Priya Singh",
    phone: "+91 98765 43213",
    email: "priya.singh@example.com",
    room: "A-110",
    guardian: "Anil Singh",
    guardianPhone: "+91 98765 00004",
    course: "BA LLB · 4th Year",
    feeStatus: "Due",
    status: "Pending Fee",
    admittedOn: "10 Jun 2025",
  },
  {
    id: "RST-1005",
    name: "Vikram Joshi",
    phone: "+91 98765 43214",
    email: "vikram.joshi@example.com",
    room: "B-206",
    guardian: "Harish Joshi",
    guardianPhone: "+91 98765 00005",
    course: "M.Tech · 2nd Year",
    feeStatus: "Paid",
    status: "On Leave",
    admittedOn: "05 Jul 2025",
  },
];
