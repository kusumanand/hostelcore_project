export type StaffRole = "Warden" | "Security Guard" | "Housekeeping" | "Maintenance" | "Support Staff" | "Cook";
export type EmploymentStatus = "Active" | "On Leave" | "Suspended" | "Resigned";

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  department: string;
  joinDate: string;
  salary: string;
  shift: string;
  status: EmploymentStatus;
  reportingTo: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export interface StaffExtra {
  qualification: string;
  experience: string;
  bankAccount: string;
  aadhar: string;
  pfNumber: string;
  attendance: string;
  performance: string;
  lastReview: string;
}

export const STAFF: Staff[] = [
  {
    id: "STF-2001",
    name: "Vikram Sharma",
    email: "vikram.sharma@hostelcore.in",
    phone: "+91 98765 54321",
    role: "Warden",
    department: "Administration",
    joinDate: "15 Jan 2020",
    salary: "₹45,000",
    shift: "8:00 AM - 5:00 PM",
    status: "Active",
    reportingTo: "Hostel Director",
    address: "123 Main St, Delhi",
    emergencyContact: "Priya Sharma",
    emergencyPhone: "+91 98765 00000",
  },
  {
    id: "STF-2002",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@hostelcore.in",
    phone: "+91 97654 32109",
    role: "Security Guard",
    department: "Security",
    joinDate: "10 Mar 2021",
    salary: "₹18,000",
    shift: "6:00 PM - 6:00 AM",
    status: "Active",
    reportingTo: "Vikram Sharma",
    address: "456 Park Ave, Delhi",
    emergencyContact: "Suresh Kumar",
    emergencyPhone: "+91 97654 00000",
  },
  {
    id: "STF-2003",
    name: "Anjali Singh",
    email: "anjali.singh@hostelcore.in",
    phone: "+91 96543 21098",
    role: "Housekeeping",
    department: "Operations",
    joinDate: "22 Jul 2022",
    salary: "₹15,000",
    shift: "7:00 AM - 3:00 PM",
    status: "Active",
    reportingTo: "Vikram Sharma",
    address: "789 Green Lane, Delhi",
    emergencyContact: "Ramesh Singh",
    emergencyPhone: "+91 96543 00000",
  },
  {
    id: "STF-2004",
    name: "Mohit Patel",
    email: "mohit.patel@hostelcore.in",
    phone: "+91 95432 10987",
    role: "Maintenance",
    department: "Maintenance",
    joinDate: "05 Feb 2021",
    salary: "₹22,000",
    shift: "8:00 AM - 4:00 PM",
    status: "Active",
    reportingTo: "Vikram Sharma",
    address: "321 Tech Street, Delhi",
    emergencyContact: "Amit Patel",
    emergencyPhone: "+91 95432 00000",
  },
  {
    id: "STF-2005",
    name: "Priya Verma",
    email: "priya.verma@hostelcore.in",
    phone: "+91 94321 09876",
    role: "Support Staff",
    department: "Administration",
    joinDate: "18 Jun 2023",
    salary: "₹16,000",
    shift: "9:00 AM - 5:30 PM",
    status: "Active",
    reportingTo: "Vikram Sharma",
    address: "654 Office Plaza, Delhi",
    emergencyContact: "Rahul Verma",
    emergencyPhone: "+91 94321 00000",
  },
  {
    id: "STF-2006",
    name: "Deepak Singh",
    email: "deepak.singh@hostelcore.in",
    phone: "+91 93210 98765",
    role: "Cook",
    department: "Mess Operations",
    joinDate: "12 Aug 2020",
    salary: "₹20,000",
    shift: "6:00 AM - 2:00 PM",
    status: "On Leave",
    reportingTo: "Vikram Sharma",
    address: "987 Kitchen Lane, Delhi",
    emergencyContact: "Kavya Singh",
    emergencyPhone: "+91 93210 00000",
  },
];

export const STAFF_EXTRAS: Record<string, StaffExtra> = {
  "STF-2001": {
    qualification: "B.A. (Honors) - Delhi University",
    experience: "15 years in Hostel Management",
    bankAccount: "1234567890123",
    aadhar: "1234 5678 9012",
    pfNumber: "DL/2020/00145",
    attendance: "95%",
    performance: "Excellent",
    lastReview: "10 Jul 2026",
  },
  "STF-2002": {
    qualification: "12th Pass - Delhi Board",
    experience: "8 years in Security",
    bankAccount: "9876543210987",
    aadhar: "9876 5432 1098",
    pfNumber: "DL/2021/00256",
    attendance: "92%",
    performance: "Good",
    lastReview: "15 Jun 2026",
  },
  "STF-2003": {
    qualification: "10th Pass - Delhi Board",
    experience: "5 years in Housekeeping",
    bankAccount: "5678901234567",
    aadhar: "5678 9012 3456",
    pfNumber: "DL/2022/00367",
    attendance: "88%",
    performance: "Good",
    lastReview: "20 Jun 2026",
  },
  "STF-2004": {
    qualification: "ITI - Electrical",
    experience: "12 years in Maintenance",
    bankAccount: "3456789012345",
    aadhar: "3456 7890 1234",
    pfNumber: "DL/2021/00478",
    attendance: "94%",
    performance: "Excellent",
    lastReview: "22 Jul 2026",
  },
  "STF-2005": {
    qualification: "B.Com - Delhi University",
    experience: "3 years in Administration",
    bankAccount: "7890123456789",
    aadhar: "7890 1234 5678",
    pfNumber: "DL/2023/00589",
    attendance: "96%",
    performance: "Very Good",
    lastReview: "18 Jul 2026",
  },
  "STF-2006": {
    qualification: "Culinary Course - Institute of Hotel Management",
    experience: "10 years in Cooking",
    bankAccount: "2345678901234",
    aadhar: "2345 6789 0123",
    pfNumber: "DL/2020/00690",
    attendance: "90%",
    performance: "Excellent",
    lastReview: "12 Jul 2026",
  },
};

