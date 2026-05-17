# Paulina — Business Management Platform

Paulina is a modern, cloud-based management platform for service-based businesses. It brings together every operational need — appointments, billing, staff, inventory, accounting, and customer relationships — into a single, unified interface. Paulina is built to scale with your business, whether you operate one location or many.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Modules](#modules)
  - [Dashboard](#dashboard)
  - [Roster & Appointments](#roster--appointments)
  - [Sales & Quick Sale](#sales--quick-sale)
  - [Calendar](#calendar)
  - [Customer Management](#customer-management)
  - [Employee Management](#employee-management)
  - [Attendance](#attendance)
  - [Expenses](#expenses)
  - [Reports](#reports)
  - [System Configuration](#system-configuration)
  - [Account Settings](#account-settings)
  - [Help Center](#help-center)
- [Access Control](#access-control)
- [Theming & Personalization](#theming--personalization)
- [Internationalization](#internationalization)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)

---

## Overview

Paulina is a **Next.js 13** web application backed by a Laravel REST API. It is designed for business owners, managers, and staff who need a fast, reliable, and intuitive platform to run their day-to-day operations. The platform handles the full business lifecycle — from booking an appointment to closing the month's accounts — without needing external tools.

---

## Key Features

- **Unified dashboard** with real-time operational snapshots
- **Appointment roster** with live availability and specialist scheduling
- **Point-of-sale billing** supporting services, products, promotions, and multiple payment methods
- **Complete customer profiles** with visit history, balances, and group segmentation
- **Full HR suite** covering employee records, attendance, leave, and payroll
- **Inventory management** for products and consumables
- **Flexible service catalog** with grouping and pricing
- **Built-in accounting** with chart of accounts and journal entries
- **Tax engine** supporting GST, VAT, and custom tax classes
- **Promotions and discount engine** with coupon support
- **Marketing calendar** for campaigns and seasonal events
- **Customer surveys** and feedback collection
- **Multi-location support** for businesses with multiple branches
- **Role-based access control** so every team member sees only what they need
- **Dark mode** and light mode with customizable brand colors
- **Multi-language support** for international teams
- **Responsive design** that works on desktop, tablet, and mobile

---

## Modules

### Dashboard

The dashboard provides an at-a-glance operational overview the moment you log in.

- Today's appointment count and upcoming bookings
- Revenue summary for the current day, week, and month
- Staff absentee alerts and attendance status
- Recent billing activity
- Quick-access shortcuts to the most common actions
- Key metrics cards for bookings, customers, and sales performance

---

### Roster & Appointments

The roster is the operational heart of Paulina. It gives front-desk staff and managers full control over the appointment schedule.

- View all appointments for the day, week, or any custom date range
- Book a new appointment by selecting a specialist, service, time slot, and customer
- Real-time availability checking — only open slots are shown
- Drag-and-drop rescheduling directly on the calendar view
- Full appointment detail panel with customer info, services booked, and status
- Booking status management (pending, confirmed, in-progress, completed, cancelled)
- Convert a completed appointment into a bill in one click
- Bill preview and printing before finalizing payment
- Process bill cancellations with reason tracking
- Refund processing tied to the original bill

---

### Sales & Quick Sale

For walk-in customers or retail transactions that don't require a prior booking, the Quick Sale screen provides a streamlined point-of-sale experience.

- Add services, products, and packages to a sale in seconds
- Search for items by name
- Quantity adjustments with stock-level awareness
- Apply promotions and coupon codes with real-time discount calculation
- Select payment method (cash, credit card, debit card) with automatic card fee handling
- Print or preview the bill before finalizing
- Open bills list for pending or partially paid transactions
- Full transaction history with filter and search

---

### Calendar

A dedicated calendar view gives managers a visual picture of the entire schedule.

- Month, week, and day views powered by FullCalendar
- Color-coded appointments by status or specialist
- Click any slot to open the booking detail or create a new appointment
- Business hours displayed clearly so staff can see availability at a glance
- Sync with the roster — changes in either view are reflected immediately

---

### Customer Management

Build lasting relationships with a complete customer management module.

- Full customer profiles: name, contact details, visit preferences, and notes
- Customer search by name, phone number, or email
- Booking and billing history per customer
- Outstanding balance (arrears) tracking with payment records
- Customer group management for segmentation (e.g., VIP, walk-in, corporate)
- Apply group-specific discounts automatically at billing
- Add new customers from the roster, quick sale, or dedicated customers section

---

### Employee Management

A complete HR module manages your team from onboarding to ongoing employment.

- Employee profiles with personal details, contact information, and photo
- Department and designation assignment
- Education level and qualification records
- Employment documents (contracts, certifications, ID copies)
- Dependant records for benefits tracking
- Salary and increment history with effective dates
- Employee search and filtering by department, designation, or status
- Drill-down employee detail and profile pages

---

### Attendance

Keep accurate records of staff attendance and leave, integrated with payroll.

- Daily attendance tracking per employee
- Leave request submission and approval workflow
- Configurable leave types (annual leave, sick leave, unpaid leave, and custom types)
- Calendar view of attendance and leave for each employee
- Attendance data automatically considered in monthly payroll calculations
- Absentee summary surfaced on the main dashboard

---

### Expenses

Track and categorize every business expense to maintain accurate financial records.

- Log expenses with date, category, amount, and description
- Expense category management to organize spending
- Filter expenses by category, date range, or amount
- Expense data flows into financial reports and accounting entries automatically

---

### Reports

The reports section gives managers and owners the data they need to make informed decisions.

- **Revenue Reports** — Daily, weekly, monthly, and annual revenue breakdowns
- **Booking Reports** — Appointment volume, cancellation rates, and specialist utilization
- **Attendance Reports** — Employee attendance rates and leave summaries
- **Payroll Reports** — Staff cost summaries per period with allowance and deduction detail
- **Customer Reports** — Visit frequency, retention rates, and new vs. returning customers
- **Expense Reports** — Spending by category and period
- **Tax Reports** — GST and VAT liability by billing period
- **Promotion Reports** — Coupon redemption counts and discount impact on revenue
- Export reports for use in external accounting or HR tools

---

### System Configuration

The system configuration area is the control center for every setting that governs how Paulina operates for your business.

**Business Setup**
- Initial system setup wizard for new accounts
- Currency selection
- Timezone configuration
- Fiscal year start month
- Month closing dates for accounting periods
- Booking time slot duration

**Financial Settings**
- GST and VAT rate configuration
- Credit card and debit card processing fee rates
- Tax class definitions and tax rules per service or product category

**Services & Products**
- Service catalog management — add, edit, and organize services
- Service group configuration for structured menus
- Product inventory management — stock items and quantities
- Product group management
- Inventory item detail and tracking

**Promotions & Marketing**
- Promotion creation with validity periods and conditions
- Coupon code generation and management
- Discount type configuration (percentage and fixed amount)
- Marketing calendar for campaigns and seasonal events

**Workforce Settings**
- Business hours and schedule configuration per branch or location
- Date type definitions (public holidays, special dates)
- Document type management for employee records

**Customer & Engagement**
- Survey and questionnaire builder for customer feedback
- Manual survey entry for in-person feedback
- Discount rules by customer group

**User & Access Management**
- User account management (add, edit, deactivate)
- Role assignment (Admin, Client, Employee)
- Permission configuration per role

---

### Account Settings

Each user can manage their own account preferences independently.

- **Profile** — Update name, photo, contact details, and personal preferences
- **Security** — Change password and manage session security
- **Billing** — View subscription and billing information for the Paulina account
- **Integrations** — Connect third-party tools including Google, Slack, Mailchimp, Asana, and GitHub for notifications and workflow automation

---

### Help Center

A fully structured knowledge base is built directly into Paulina — no external links required.

- Browse articles organized by category and subcategory
- Full-text article pages with step-by-step guidance
- FAQ section covering the most common questions
- Pricing and plan information
- Search across all help content

---

## Access Control

Paulina uses role-based access control (RBAC) to ensure each team member only sees what they need.

| Role | Access |
|---|---|
| **Admin** | Full platform access including system configuration, user management, and all business data |
| **Client** | Full access to their business's data, settings, and reports |
| **Employee** | Operational access scoped to bookings, calendar, attendance, and relevant customer interactions |

Permissions are enforced both in the UI (menu items and buttons are shown only to authorized users) and at the API level, so there is no way to access restricted data by bypassing the interface.

---

## Theming & Personalization

Paulina adapts to your brand and your team's preferences.

- **Light and Dark mode** — Toggle between light and dark themes at any time
- **Brand color** — The platform reflects the business's primary brand color throughout the interface
- **Layout options** — Choose between a vertical sidebar layout or a horizontal top-navigation layout
- **Responsive design** — The full platform is usable on desktop, tablet, and mobile screen sizes

---

## Internationalization

Paulina supports teams working across different languages and regions.

- Full UI internationalization powered by i18next
- Language switching without a page reload
- Currency, date, and number formatting adapted to the configured locale and timezone

---

## Getting Started

### Requirements

- Node.js 18+
- Yarn 1.22+
- A running instance of the Paulina API (see `paulina-client`)

### Installation

```bash
# Clone the repository
git clone <repository-url> paulina-client-ui
cd paulina-client-ui

# Install dependencies
yarn install

# Copy environment file and configure
cp .env.example .env

# Start the development server
yarn dev
```

The development server starts at `http://paulina:3001` by default. Add `paulina` as a local hostname alias pointing to `127.0.0.1` in your `/etc/hosts` file.

### Production Build

```bash
yarn build
yarn start
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `API_BASE_URL` | Base URL of the Paulina API (e.g., `http://paulina:8000`) |
| `CACHE_TIMEOUT` | Client-side cache timeout in minutes (default: `10`) |
| `NEXT_PUBLIC_JWT_EXPIRATION` | JWT token expiration duration (default: `5m`) |
| `NEXT_PUBLIC_JWT_SECRET` | Secret key for JWT signing |
| `NEXT_PUBLIC_JWT_REFRESH_TOKEN_SECRET` | Secret key for refresh token signing |
