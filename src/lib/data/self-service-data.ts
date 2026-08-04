export type RequestType = "Leave Request" | "Advance Request" | "Document Request" | "Shift Change" | "Transfer Request" | "Other";
export type RequestStatus = "Submitted" | "Under Review" | "Approved" | "Rejected" | "Completed";

export interface EmployeeSelfServiceRequest {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  requestType: RequestType;
  description: string;
  submittedDate: string;
  status: RequestStatus;
  priority: "Low" | "Medium" | "High";
  assignedTo?: string;
  comments: string;
  targetDate?: string;
}

export interface EmployeeProfile {
  staffId: string;
  staffName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  joinDate: string;
  salary: string;
  reportsTo: string;
  address: string;
  emergencyContact: string;
}

export const SELF_SERVICE_REQUESTS: EmployeeSelfServiceRequest[] = [
  {
    id: "REQ-001",
    staffId: "STF-2001",
    staffName: "Vikram Sharma",
    role: "Warden",
    requestType: "Leave Request",
    description: "Casual leave for 3 days - Family visit",
    submittedDate: "18 Jul 2026",
    status: "Approved",
    priority: "Medium",
    assignedTo: "admin@hostel.in",
    comments: "Approved - Coverage arranged",
    targetDate: "22 Jul 2026",
  },
  {
    id: "REQ-002",
    staffId: "STF-2002",
    staffName: "Rajesh Kumar",
    role: "Security Guard",
    requestType: "Advance Request",
    description: "Salary advance for ₹5,000",
    submittedDate: "19 Jul 2026",
    status: "Under Review",
    priority: "High",
    assignedTo: "hr@hostel.in",
    comments: "Under review by HR manager",
  },
  {
    id: "REQ-003",
    staffId: "STF-2003",
    staffName: "Anjali Singh",
    role: "Housekeeping",
    requestType: "Shift Change",
    description: "Request for permanent evening shift change",
    submittedDate: "17 Jul 2026",
    status: "Submitted",
    priority: "Medium",
    comments: "Pending approval",
  },
  {
    id: "REQ-004",
    staffId: "STF-2004",
    staffName: "Mohit Patel",
    role: "Maintenance",
    requestType: "Document Request",
    description: "Request for experience certificate",
    submittedDate: "20 Jul 2026",
    status: "Completed",
    priority: "Low",
    assignedTo: "hr@hostel.in",
    comments: "Certificate issued on 21 Jul 2026",
  },
  {
    id: "REQ-005",
    staffId: "STF-2005",
    staffName: "Priya Verma",
    role: "Support Staff",
    requestType: "Other",
    description: "Request for contact information update",
    submittedDate: "19 Jul 2026",
    status: "Approved",
    priority: "Low",
    assignedTo: "admin@hostel.in",
    comments: "Updated in system",
  },
];

export const EMPLOYEE_PROFILES: EmployeeProfile[] = [
  {
    staffId: "STF-2001",
    staffName: "Vikram Sharma",
    email: "vikram.sharma@hostel.in",
    phone: "+91 98765 43210",
    role: "Warden",
    department: "Administration",
    joinDate: "01 Mar 2021",
    salary: "₹35,000 - ₹40,000",
    reportsTo: "Admin",
    address: "123 Delhi Road, New Delhi",
    emergencyContact: "Priya Sharma · +91 87654 32109",
  },
  {
    staffId: "STF-2002",
    staffName: "Rajesh Kumar",
    email: "rajesh.kumar@hostel.in",
    phone: "+91 87654 32109",
    role: "Security Guard",
    department: "Security",
    joinDate: "15 Jul 2023",
    salary: "₹18,000 - ₹22,000",
    reportsTo: "Warden",
    address: "456 Mumbai Street, Mumbai",
    emergencyContact: "Suresh Kumar · +91 76543 21098",
  },
];

