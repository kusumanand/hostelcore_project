# HostelCore — Smart Hostel Management System

An enterprise-grade, role-based hostel management platform built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **PostgreSQL** (via Prisma). It provides a unified dashboard for managing all hostel operations including people, infrastructure, finance, security, mess, inventory, library, health services, and automations.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev        # → http://localhost:3000

# Build for production
npm run build

# Lint
npm run lint
```

---

## 📁 Project Architecture

```
src/
├── app/                         # Next.js App Router pages
│   ├── layout.tsx               # Root layout (ThemeProvider + AuthProvider)
│   ├── page.tsx                 # Redirects to /login
│   ├── globals.css              # Global styles & Tailwind
│   ├── login/                   # Login page with demo account selector
│   ├── register/                # Registration page
│   └── (app)/                   # Protected app pages
│       ├── layout.tsx           # App shell (Sidebar + RouteGuard)
│       ├── dashboard/           # Role-based dashboard router
│       ├── [hub]/[slug]/        # Dynamic feature pages (generic)
│       ├── group/               # Hub landing pages (group/*)
│       ├── employees/           # ESS pages
│       └── ...                  # Feature-specific pages
│
├── components/                  # React components
│   ├── ui/                      # Reusable UI primitives
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   ├── RouteGuard.tsx       # Auth & role-based route protection
│   │   ├── ModulePage.tsx       # Reusable module landing page
│   │   ├── StatCard.tsx         # KPI stat card
│   │   ├── ListCard.tsx         # Row list card
│   │   └── ProfileField.tsx     # Profile data field
│   ├── charts/                  # Chart components (recharts)
│   ├── dashboard/               # Dashboard sub-components
│   └── dashboards/              # Role-specific dashboard views (14 dashboards)
│
├── lib/                         # Business logic & utilities
│   ├── auth/                    # Authentication
│   │   ├── auth-context.tsx     # Auth context, provider, useAuth hook
│   │   └── demo-accounts.ts     # 15 demo accounts for all roles
│   ├── config/                  # App configuration
│   │   ├── roles.ts             # Role type definitions & access control
│   │   └── nav-items.tsx        # Full navigation tree with role filtering
│   ├── contexts/                # React contexts
│   │   ├── sidebar-context.tsx  # Sidebar collapse state
│   │   └── theme-context.tsx    # Dark/light theme toggle
│   └── data/                    # Mock data (development)
│       ├── staff-data.ts
│       ├── residents-data.ts
│       ├── attendance-data.ts
│       ├── recruitment-data.ts
│       ├── self-service-data.ts
│       └── roles-data.ts
│
├── components/                  # (Legacy — being consolidated into ui/)
└── lib/                         # (Legacy — being consolidated into config/, data/)
```

---

## 👥 Role System (15 Roles)

| # | Role Key | Label | Department | Dashboard |
|---|----------|-------|------------|-----------|
| 1 | `super_admin` | Super Admin | Management | SuperAdminDashboard |
| 2 | `hostel_admin` | Hostel Administrator | Management | AdminDashboard |
| 3 | `executive` | Front Office Executive | Front Office | ReceptionistDashboard |
| 4 | `warden_manager` | Warden Manager | Residential Life | WardenDashboard |
| 5 | `block_warden` | Block Warden | Residential Life | WardenDashboard |
| 6 | `finance_manager` | Finance Manager | Finance | AccountantDashboard |
| 7 | `hr_manager` | HR Manager | HR | HrDashboard |
| 8 | `operations_manager` | Operations Manager | Operations | StaffManagerDashboard |
| 9 | `inventory_manager` | Inventory & Procurement | Inventory | StoreManagerDashboard |
| 10 | `mess_manager` | Mess Manager | Mess | MessManagerDashboard |
| 11 | `security_department` | Security Department | Security | SecurityGuardDashboard |
| 12 | `medical_officer` | Medical Officer | Health | MedicalOfficerDashboard |
| 13 | `librarian` | Librarian | Library | LibrarianDashboard |
| 14 | `student` | Resident / Student | Residential | StudentDashboard |
| 15 | `parent` | Parent | External | ParentDashboard |

### Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@hostelcore.com | Super@123 |
| Hostel Admin | admin@hostelcore.com | Admin@123 |
| Executive | executive@hostelcore.com | Exec@123 |
| Warden Manager | warden@hostelcore.com | Warden@123 |
| Block Warden | blockwarden@hostelcore.com | Block@123 |
| Finance Manager | finance@hostelcore.com | Finance@123 |
| HR Manager | hr@hostelcore.com | Hr@123 |
| Operations Manager | operations@hostelcore.com | Ops@123 |
| Inventory Manager | inventory@hostelcore.com | Inv@123 |
| Mess Manager | mess@hostelcore.com | Mess@123 |
| Security Department | security@hostelcore.com | Sec@123 |
| Medical Officer | medical@hostelcore.com | Med@123 |
| Librarian | librarian@hostelcore.com | Lib@123 |
| Student | student@hostelcore.com | Student@123 |
| Parent | parent@hostelcore.com | Parent@123 |

---

## 🧭 Module Categories (Sidebar Navigation)

### 1. 👥 People Management
- **Admissions:** Application management, KYC, document verification, ID card printing
- **Residents:** Profiles, guardian details, medical records, discipline, achievements
- **Staff:** Employee directory, documents, attendance, recruitment, training, performance, payroll
- **Parents:** Portal access, communication, monitoring

### 2. 🏨 Hostel Management
- **Infrastructure:** Buildings → Floors → Rooms → Beds hierarchy
- **Room Operations:** Allocation, transfer, vacancy tracking, guest rooms
- **Services:** Leave, laundry, housekeeping, cleaning, maintenance

### 3. ⚙️ Operations
- **Front Office:** Check-in/out, visitor registration, gate pass, parcels, helpdesk
- **Complaints:** Ticket system, priority, SLA, escalation, resolution
- **Mess:** Menu planning, meal attendance, QR scan, inventory, vendors, billing
- **Inventory:** Assets, purchase orders, warehouse, vendors, stock alerts
- **Library:** Books, issue/return, fines, reservations
- **Health:** Records, checkups, medicine, appointments, emergencies

### 4. 🛡️ Security & Attendance
- **Attendance:** QR, face recognition, biometric, geo-fencing, night roll call
- **Visitors:** Registration, QR pass, OTP, approval, history, blacklist
- **Security:** Gate pass, CCTV, RFID, curfew, SOS alerts

### 5. 💰 Finance & Accounting
- **Fees:** Collection, installments, deposits, scholarships, late fines
- **Expenses:** Tracking, budget planning
- **Payroll:** Processing, salary slips, reports
- **Reports:** GST billing, P&L, balance sheet, revenue analytics

### 6. 🎉 Events & Engagement
- Events, clubs, competitions, feedback, parent meetings, circulars

### 7. 💬 Communication & Automations
- Notices, broadcast, email/SMS, WhatsApp, push notifications
- AI Chatbot, AI room allocation, occupancy prediction, revenue forecast

### 8. 📈 Reports & Analytics
- Hostel reports, financial reports, HR reports, operations reports, AI analytics

### 9. ⚙️ System Settings
- User management, roles & permissions, enterprise settings,
- Integrations (payment gateway, WhatsApp, SMS, API),
- Security (audit logs, 2FA, sessions, backup/restore)

---

## 🧩 Key Dependencies

| Package | Purpose |
|---------|---------|
| Next.js 16 | React framework with App Router |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS v4 | Utility-first styling |
| Prisma | ORM for PostgreSQL |
| Lucide React | Icon library |
| Recharts | Charting library |

---

## 🛠️ Development Guidelines

1. **Imports** — Use `@/` alias (maps to `src/`), e.g. `@/lib/config/roles`
2. **Components** — Place reusable UI in `components/ui/`, feature-specific in `components/`
3. **Pages** — Each page gets its own `app/(app)/<module>/page.tsx`
4. **Data** — Mock data lives in `lib/data/`; replace with API calls in production
5. **Auth** — Uses `AuthContext` with localStorage; swap with JWT/server session for production
6. **Access Control** — `RouteGuard` wraps authenticated routes; `navItemsForRole()` filters sidebar
7. **Styling** — Dark mode default (toggle via `theme-context.tsx`), uses CSS custom properties

---

## 🚧 Status

This project is under active development. Most feature pages show a "Coming Soon" / "Under Construction" state via the `ModulePage` component. The framework, navigation, role system, and dashboard components are functional.

---

## 📄 License

Private — HostelCore Management System
