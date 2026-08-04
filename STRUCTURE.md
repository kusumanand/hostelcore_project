# HostelCore - Project Structure

## Architecture Overview

```
hostel-core/
├── prisma/                          # Database schema
│   └── schema.prisma
├── public/                          # Static assets
├── src/
│   ├── app/                         # Next.js App Router pages
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout (ThemeProvider, AuthProvider)
│   │   ├── page.tsx                 # Home page (redirects to /login)
│   │   ├── favicon.ico
│   │   ├── login/                   # Login page
│   │   │   └── page.tsx
│   │   ├── register/                # Registration page
│   │   │   └── page.tsx
│   │   └── (app)/                   # Authenticated app routes (protected by layout)
│   │       ├── layout.tsx           # App layout (Sidebar, RouteGuard)
│   │       ├── dashboard/
│   │       │   └── page.tsx         # Role-based dashboard router
│   │       ├── [hub]/[slug]/
│   │       │   └── page.tsx         # Dynamic hub feature pages
│   │       ├── admissions/
│   │       ├── attendance/
│   │       ├── beds/
│   │       ├── buildings/
│   │       ├── floors/
│   │       ├── rooms/
│   │       ├── staff/
│   │       ├── residents/
│   │       ├── maintenance/
│   │       ├── payroll/
│   │       ├── parent-portal/
│   │       ├── recruitment-management/
│   │       ├── roles-permissions/
│   │       ├── room-allocation/
│   │       ├── employee-self-service/  # ESS pages
│   │       ├── hostel/                  # Hostel operations
│   │       ├── hr/                      # HR management
│   │       ├── ops/                     # Operations
│   │       ├── staff-ops/               # Staff operations
│   │       ├── group/                   # Hub/group landing pages
│   │       └── [more feature pages]
│   ├── components/                  # React components
│   │   ├── ui/                      # Reusable UI primitives
│   │   │   ├── ListCard.tsx
│   │   │   ├── ModulePage.tsx
│   │   │   ├── ProfileField.tsx
│   │   │   ├── RouteGuard.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── StatCard.tsx
│   │   ├── charts/                  # Chart components
│   │   ├── dashboard/               # Dashboard sub-components
│   │   └── dashboards/              # Role-specific dashboard components
│   └── lib/                         # Business logic & utilities
│       ├── auth/                    # Authentication
│       │   ├── auth-context.tsx     # Auth provider & hook
│       │   └── demo-accounts.ts     # Demo credentials
│       ├── config/                  # App configuration
│       │   ├── nav-items.tsx        # Navigation structure
│       │   └── roles.ts            # Role definitions & access control
│       ├── contexts/                # React contexts
│       │   ├── sidebar-context.tsx
│       │   └── theme-context.tsx
│       └── data/                    # Mock data (for development)
│           ├── attendance-data.ts
│           ├── recruitment-data.ts
│           ├── residents-data.ts
│           ├── roles-data.ts
│           ├── self-service-data.ts
│           └── staff-data.ts
├── next.config.ts
├── package.json
├── tsconfig.json
├── postcss.config.mjs
└── eslint.config.mjs
```

## Module Categories (Sidebar Navigation)

### 1. People Management
- Admissions, Residents, Parents, Staff, Recruitment, ESS, Roles & Permissions

### 2. Hostel Management
- Infrastructure (Buildings, Floors, Rooms, Beds)
- Room Operations (Allocation, Transfer, Vacancy, Guest Rooms)
- Hostel Services (Leave, Laundry, Housekeeping, Cleaning, Maintenance)

### 3. Operations
- Front Office, Complaints & Helpdesk
- Mess Management (Menu, Meals, Inventory, Vendors)
- Inventory & Assets
- Library
- Health & Wellness

### 4. Security & Attendance
- Attendance (QR, Face, Biometric)
- Visitors, Security, Gate Pass

### 5. Finance Management
- Fees, Expenses, Payroll, Reports

### 6. Events & Engagement
- Events, Student Engagement, Parent Engagement

### 7. Communication & Automations
- Notices, Broadcast, WhatsApp, AI Modules

### 8. Reports & Analytics
- Operational, Financial, HR, AI Analytics

### 9. System Settings
- User Management, Enterprise, Integrations, Security, Backup, General

## Role System (15 Roles)

| Role Key | Label | Department |
|---|---|---|
| super_admin | Super Admin | Management |
| hostel_admin | Hostel Administrator | Management |
| executive | Executive | Front Office |
| warden_manager | Warden Manager | Residential Life |
| block_warden | Block Warden | Residential Life |
| finance_manager | Finance Manager | Finance |
| hr_manager | HR Manager | HR |
| operations_manager | Operations Manager | Operations |
| inventory_manager | Inventory Manager | Inventory |
| mess_manager | Mess Manager | Mess |
| security_department | Security Department | Security |
| medical_officer | Medical Officer | Health |
| librarian | Librarian | Library |
| student | Resident / Student | Residential |
| parent | Parent | External |

## Import Path Convention
- `@/` maps to `src/` (configured in tsconfig.json)
- Example: `import { useAuth } from "@/lib/auth/auth-context"`
