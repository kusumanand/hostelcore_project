export interface RecruitmentPosition {
  id: string;
  jobTitle: string;
  role: string;
  department: string;
  positions: number;
  salary: string;
  shift: string;
  description: string;
  requirements: string[];
  status: string;
  postedDate: string;
  closingDate: string;
  applicants: number;
  shortlisted: number;
}

export interface JobApplicant {
  id: string;
  positionId: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  qualification: string;
  appliedDate: string;
  status: string;
  rating: string;
  notes: string;
  interviewDate?: string;
  interviewTime?: string;
  interviewer?: string;
  reviewedBy?: string;
  reviewedDate?: string;
  rejectionReason?: string;
}

export const APPLICATION_FLOW_STAGES = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Selected",
];

export const RECRUITMENT_POSITIONS: RecruitmentPosition[] = [
  {
    id: "POS-001",
    jobTitle: "Senior Warden",
    role: "Warden",
    department: "Residential Life",
    positions: 2,
    salary: "₹35,000 - ₹45,000",
    shift: "Day Shift",
    description: "Oversee hostel operations, supervise block wardens, manage resident discipline and coordinate with security.",
    requirements: [
      "Bachelor's degree in any field",
      "5+ years of hostel management experience",
      "Strong leadership and communication skills",
      "Knowledge of safety protocols",
    ],
    status: "Open",
    postedDate: "01 Jul 2026",
    closingDate: "31 Jul 2026",
    applicants: 8,
    shortlisted: 3,
  },
  {
    id: "POS-002",
    jobTitle: "Security Supervisor",
    role: "Security Guard",
    department: "Security",
    positions: 3,
    salary: "₹25,000 - ₹35,000",
    shift: "Rotating Shift",
    description: "Manage security team, oversee CCTV monitoring, handle visitor management and emergency response.",
    requirements: [
      "10+2 or equivalent",
      "3+ years in security supervision",
      "Valid security license",
      "First aid certification preferred",
    ],
    status: "In Progress",
    postedDate: "28 Jun 2026",
    closingDate: "28 Jul 2026",
    applicants: 12,
    shortlisted: 5,
  },
  {
    id: "POS-003",
    jobTitle: "Housekeeping Supervisor",
    role: "Housekeeping",
    department: "Operations",
    positions: 2,
    salary: "₹20,000 - ₹28,000",
    shift: "Day Shift",
    description: "Supervise cleaning staff, maintain hygiene standards, manage inventory of cleaning supplies.",
    requirements: [
      "10th pass",
      "2+ years supervisory experience in housekeeping",
      "Knowledge of cleaning equipment",
    ],
    status: "Open",
    postedDate: "25 Jun 2026",
    closingDate: "25 Jul 2026",
    applicants: 6,
    shortlisted: 2,
  },
  {
    id: "POS-004",
    jobTitle: "Maintenance Technician",
    role: "Maintenance",
    department: "Operations",
    positions: 4,
    salary: "₹22,000 - ₹30,000",
    shift: "Flexible",
    description: "Handle electrical, plumbing and general maintenance tasks across hostel buildings.",
    requirements: [
      "ITI in Electrical/Plumbing",
      "2+ years experience",
      "Knowledge of safety regulations",
    ],
    status: "Open",
    postedDate: "20 Jun 2026",
    closingDate: "20 Jul 2026",
    applicants: 15,
    shortlisted: 6,
  },
  {
    id: "POS-005",
    jobTitle: "Cook",
    role: "Cook",
    department: "Mess",
    positions: 3,
    salary: "₹18,000 - ₹25,000",
    shift: "Rotating Shift",
    description: "Prepare meals for students and staff, maintain kitchen hygiene, manage food inventory.",
    requirements: [
      "10th pass",
      "2+ years cooking experience in a hostel/mess",
      "Food safety certification",
      "Knowledge of diverse cuisines",
    ],
    status: "Closed",
    postedDate: "15 Jun 2026",
    closingDate: "30 Jun 2026",
    applicants: 10,
    shortlisted: 4,
  },
];

export const JOB_APPLICANTS: JobApplicant[] = [
  {
    id: "APP-001",
    positionId: "POS-001",
    name: "Ravi Kumar",
    email: "ravi.kumar@example.com",
    phone: "+91 98765 11111",
    experience: "6 years",
    qualification: "M.A. Sociology",
    appliedDate: "05 Jul 2026",
    status: "Under Review",
    rating: "4.5/5",
    notes: "Strong background in hostel management. Previously worked at IIIT hostel.",
    reviewedBy: "HR Manager",
    reviewedDate: "07 Jul 2026",
  },
  {
    id: "APP-002",
    positionId: "POS-001",
    name: "Sunita Devi",
    email: "sunita.devi@example.com",
    phone: "+91 98765 22222",
    experience: "8 years",
    qualification: "B.Ed.",
    appliedDate: "06 Jul 2026",
    status: "Interview Scheduled",
    rating: "4.8/5",
    notes: "Excellent leadership skills. Currently warden at a girls' hostel.",
    interviewDate: "15 Jul 2026",
    interviewTime: "10:00 AM",
    interviewer: "Hostel Director",
  },
  {
    id: "APP-003",
    positionId: "POS-002",
    name: "Arjun Singh",
    email: "arjun.singh@example.com",
    phone: "+91 98765 33333",
    experience: "4 years",
    qualification: "B.A. Criminology",
    appliedDate: "02 Jul 2026",
    status: "Shortlisted",
    rating: "4.2/5",
    notes: "Former military police. Good understanding of security protocols.",
    reviewedBy: "Security Head",
    reviewedDate: "04 Jul 2026",
  },
  {
    id: "APP-004",
    positionId: "POS-004",
    name: "Mohan Lal",
    email: "mohan.lal@example.com",
    phone: "+91 98765 44444",
    experience: "5 years",
    qualification: "ITI Electrician",
    appliedDate: "22 Jun 2026",
    status: "Selected",
    rating: "4.6/5",
    notes: "Skilled in electrical and plumbing work. Previously worked at a hotel.",
  },
  {
    id: "APP-005",
    positionId: "POS-005",
    name: "Pooja Sharma",
    email: "pooja.sharma@example.com",
    phone: "+91 98765 55555",
    experience: "3 years",
    qualification: "10th Pass",
    appliedDate: "18 Jun 2026",
    status: "Rejected",
    rating: "3.5/5",
    notes: "Good cooking skills but limited experience in large-scale cooking.",
    rejectionReason: "Insufficient experience for large-scale cooking operations.",
  },
  {
    id: "APP-006",
    positionId: "POS-001",
    name: "Amit Verma",
    email: "amit.verma@example.com",
    phone: "+91 98765 66666",
    experience: "3 years",
    qualification: "B.Com",
    appliedDate: "08 Jul 2026",
    status: "Applied",
    rating: "3.8/5",
    notes: "Fresh application. Good communication skills.",
  },
  {
    id: "APP-007",
    positionId: "POS-002",
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    phone: "+91 98765 77777",
    experience: "7 years",
    qualification: "B.Sc. Physics",
    appliedDate: "03 Jul 2026",
    status: "Under Review",
    rating: "4.4/5",
    notes: "Extensive experience in security management. Previously worked at a university.",
    reviewedBy: "Security Head",
    reviewedDate: "05 Jul 2026",
  },
  {
    id: "APP-008",
    positionId: "POS-003",
    name: "Meena Devi",
    email: "meena.devi@example.com",
    phone: "+91 98765 88888",
    experience: "5 years",
    qualification: "12th Pass",
    appliedDate: "27 Jun 2026",
    status: "Interview Scheduled",
    rating: "4.1/5",
    notes: "Experienced in housekeeping supervision. Good team management skills.",
    interviewDate: "14 Jul 2026",
    interviewTime: "11:30 AM",
    interviewer: "Operations Manager",
  },
  {
    id: "APP-009",
    positionId: "POS-003",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91 98765 99999",
    experience: "2 years",
    qualification: "10th Pass",
    appliedDate: "28 Jun 2026",
    status: "Rejected",
    rating: "3.0/5",
    notes: "Limited supervisory experience. Did not meet minimum requirements.",
    rejectionReason: "Does not meet the minimum 2+ years supervisory experience requirement.",
  },
  {
    id: "APP-010",
    positionId: "POS-004",
    name: "Suresh Patel",
    email: "suresh.patel@example.com",
    phone: "+91 98765 00000",
    experience: "4 years",
    qualification: "ITI Plumber",
    appliedDate: "24 Jun 2026",
    status: "Shortlisted",
    rating: "4.0/5",
    notes: "Skilled plumber with electrical knowledge. Good candidate.",
    reviewedBy: "Maintenance Head",
    reviewedDate: "26 Jun 2026",
  },
];