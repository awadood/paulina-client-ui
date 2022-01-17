import { lazy } from "react"

// ** Paulina Care
export const ROUTE_PAULINA = "https://paulina.care"
export const ROUTE_PRIVACY_POLICY = "/privacy-policy"
export const ROUTE_TERMS_AND_CONDITIONS = "/terms-and-conditions"

// ** Routes
export const ROUTE_REGISTER = "/register"
export const ROUTE_FORGOT_PASSWORD = "/forgot-password"
export const ROUTE_RESET_PASSWORD = "/reset-password"
export const ROUTE_USER_GUIDE_CATEGORY_QUESTION = "/user-guide/:category/:question"
export const ROUTE_USER_GUIDE_CATEGORY = "/user-guide/:category"
export const ROUTE_USER_GUIDE = "/user-guide"
export const ROUTE_USER_PROFILE = "/profile"
export const ROUTE_DASHBOARD = "/dashboard"
export const ROUTE_BILL = "/agenda/bill/:appointmentId"
export const ROUTE_AGENDA = "/agenda"
export const ROUTE_SALES = "/sales"
export const ROUTE_ATTENDANCE = "/attendance"
export const ROUTE_EXPENSES = "/expenses"
export const ROUTE_REPORTS = "/reports"
export const ROUTE_CALENDAR = "/calendar"
export const ROUTE_ACCOUNTS = "/accounts"
export const ROUTE_EMPLOYEES_EMPLOYEE = "/employees/:employeeId"
export const ROUTE_EMPLOYEES = "/employees"
export const ROUTE_SYSTEM_DATES = "/system/date-types"
export const ROUTE_SYSTEM_DOCUMENT_TYPES = "/system/document-types"
export const ROUTE_SYSTEM_DISCOUNTS_DISCOUNT = "/system/discounts/:discountId"
export const ROUTE_SYSTEM_DISCOUNTS = "/system/discounts"
export const ROUTE_SYSTEM_EXPENSES = "/system/expenses"
export const ROUTE_SYSTEM_INVENTORY_GROUPS = "/system/inventory/groups"
export const ROUTE_SYSTEM_INVENTORY_ITEMS = "/system/inventory/:productId/items"
export const ROUTE_SYSTEM_INVENTORY_PRODUCT = "/system/inventory/:productId"
export const ROUTE_SYSTEM_INVENTORY = "/system/inventory"
export const ROUTE_SYSTEM_MARKETING = "/system/marketing"
export const ROUTE_SYSTEM_PROMOTIONS_CREATE = "/system/promotions/definition"
export const ROUTE_SYSTEM_PROMOTIONS = "/system/promotions"
export const ROUTE_SYSTEM_QUESTIONNAIRES_SUMMARY = "/system/questionnaires/summaries/:summaryId"
export const ROUTE_SYSTEM_QUESTIONNAIRES_RESPONSES = "/system/questionnaires/:questionnaireId/responses"
export const ROUTE_SYSTEM_QUESTIONNAIRES_QUESTIONNAIRE = "/system/questionnaires/:questionnaireId"
export const ROUTE_SYSTEM_QUESTIONNAIRES = "/system/questionnaires"
export const ROUTE_SYSTEM_SCHEDULES_SCHEDULE = "/system/schedules/:scheduleId"
export const ROUTE_SYSTEM_SCHEDULES = "/system/schedules"
export const ROUTE_SYSTEM_SERVICES_GROUPS = "/system/services/groups"
export const ROUTE_SYSTEM_SERVICES_SERVICE = "/system/services/:serviceId"
export const ROUTE_SYSTEM_SERVICES = "/system/services"
export const ROUTE_SYSTEM_SETUP = "/system/setup"
export const ROUTE_SYSTEM_SURVEYS = "/system/surveys"
export const ROUTE_SYSTEM_USERS = "/system/users"
export const ROUTE_SYSTEM = "/system"
export const ROUTE_ERROR = "/error"

export const DefaultRoute = ROUTE_DASHBOARD

// ** Merge Routes
export const Routes = [
    {
        path: ROUTE_USER_GUIDE_CATEGORY_QUESTION,
        component: lazy(() => import("../../views/user-guide/KnowledgeBaseCategoryQuestion")),
        meta: { navLink: "/user-guide", action: "dashboard", resource: "dashboard" }
    },
    {
        path: ROUTE_USER_GUIDE_CATEGORY,
        component: lazy(() => import("../../views/user-guide/KnowledgeBaseCategory")),
        meta: { navLink: "/user-guide", action: "dashboard", resource: "dashboard" }
    },
    {
        path: ROUTE_USER_GUIDE,
        exact: true,
        component: lazy(() => import("../../views/user-guide/KnowledgeBase")),
        meta: { action: "dashboard", resource: "" }
    },
    {
        path: ROUTE_REGISTER,
        component: lazy(() => import("../../views/Register")),
        layout: "BlankLayout",
        meta: { authRoute: true, action: "dashboard", resource: "dashboard" }
    },
    {
        path: ROUTE_FORGOT_PASSWORD,
        component: lazy(() => import("../../views/ForgotPassword")),
        layout: "BlankLayout",
        meta: { authRoute: true }
    },
    {
        path: ROUTE_RESET_PASSWORD,
        component: lazy(() => import("../../views/ResetPassword")),
        layout: "BlankLayout",
        meta: { authRoute: true }
    },
    {
        path: ROUTE_USER_PROFILE,
        component: lazy(() => import("../../views/profile")),
        meta: { action: "dashboard", resource: "dashboard" }
    },
    {
        path: DefaultRoute,
        component: lazy(() => import("../../views/dashboard")),
        meta: { action: "dashboard", resource: "dashboard" }
    },
    {
        path: ROUTE_BILL,
        component: lazy(() => import("../../views/agenda/bill")),
        meta: { action: "agenda", resource: "agenda" }
    },
    {
        path: ROUTE_AGENDA,
        component: lazy(() => import("../../views/agenda")),
        meta: { action: "agenda", resource: "agenda" }
    },
    {
        path: ROUTE_SALES,
        component: lazy(() => import("../../views/sales")),
        meta: { action: "sales", resource: "sales" }
    },
    {
        path: ROUTE_ATTENDANCE,
        component: lazy(() => import("../../views/attendance")),
        meta: { action: "attendance", resource: "attendance" }
    },
    {
        path: ROUTE_EXPENSES,
        component: lazy(() => import("../../views/expenses")),
        meta: { action: "expenses", resource: "expenses" }
    },
    {
        path: ROUTE_REPORTS,
        component: lazy(() => import("../../views/reports")),
        meta: { action: "reports", resource: "reports" }
    },
    {
        path: ROUTE_CALENDAR,
        component: lazy(() => import("../../views/calendar")),
        meta: { action: "calendar", resource: "calendar" }
    },
    {
        path: ROUTE_ACCOUNTS,
        component: lazy(() => import("../../views/accounts")),
        meta: { action: "accounts", resource: "accounts" }
    },
    {
        path: ROUTE_EMPLOYEES_EMPLOYEE,
        component: lazy(() => import("../../views/employees/EmployeeForm")),
        meta: { action: "employees", resource: "employees" }
    },
    {
        path: ROUTE_EMPLOYEES,
        component: lazy(() => import("../../views/employees")),
        meta: { action: "employees", resource: "employees" }
    },
    {
        path: ROUTE_SYSTEM_SCHEDULES_SCHEDULE,
        component: lazy(() => import("../../views/system/business-hours/ScheduleForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SCHEDULES,
        component: lazy(() => import("../../views/system/business-hours")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DATES,
        component: lazy(() => import("../../views/system/date-types")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DOCUMENT_TYPES,
        component: lazy(() => import("../../views/system/document-types")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DISCOUNTS_DISCOUNT,
        component: lazy(() => import("../../views/system/discounts/DiscountForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DISCOUNTS,
        component: lazy(() => import("../../views/system/discounts")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_EXPENSES,
        component: lazy(() => import("../../views/system/expenses")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY_GROUPS,
        component: lazy(() => import("../../views/system/inventory/groups")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY_ITEMS,
        component: lazy(() => import("../../views/system/inventory/StockItemsForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY_PRODUCT,
        component: lazy(() => import("../../views/system/inventory/ProductForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY,
        component: lazy(() => import("../../views/system/inventory")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_MARKETING,
        component: lazy(() => import("../../views/system/marketing")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_PROMOTIONS_CREATE,
        component: lazy(() => import("../../views/system/promotions/create")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_PROMOTIONS,
        component: lazy(() => import("../../views/system/promotions")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES_SUMMARY,
        component: lazy(() => import("../../views/system/surveys/manual/Summary")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES_RESPONSES,
        component: lazy(() => import("../../views/system/surveys/questionnaire/Responses")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES_QUESTIONNAIRE,
        component: lazy(() => import("../../views/system/surveys/questionnaire/Questionnaire")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES,
        component: lazy(() => import("../../views/system/surveys")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SERVICES_GROUPS,
        component: lazy(() => import("../../views/system/services/groups")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SERVICES_SERVICE,
        component: lazy(() => import("../../views/system/services/ServiceForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SERVICES,
        component: lazy(() => import("../../views/system/services")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SETUP,
        component: lazy(() => import("../../views/system/setup")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SURVEYS,
        component: lazy(() => import("../../views/system/surveys")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_USERS,
        component: lazy(() => import("../../views/system/users")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM,
        component: lazy(() => import("../../views/system")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_ERROR,
        component: lazy(() => import("../../views/Error")),
        layout: "BlankLayout"
    }
]
