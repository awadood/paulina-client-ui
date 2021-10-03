import { lazy } from "react"

// ** Document title
const TemplateTitle = "%s - Vuexy React Admin Template"

// ** Default Route
const DefaultRoute = "/dashboard"

// ** Merge Routes
const Routes = [
    {
        path: DefaultRoute,
        component: lazy(() => import("../../views/dashboard")),
        meta: { action: "dashboard", resource: "dashboard" }
    },
    {
        path: "/agenda",
        component: lazy(() => import("../../views/agenda")),
        meta: { action: "agenda", resource: "agenda" }
    },
    {
        path: "/sales",
        component: lazy(() => import("../../views/sales")),
        meta: { action: "sales", resource: "sales" }
    },
    {
        path: "/attendance",
        component: lazy(() => import("../../views/attendance")),
        meta: { action: "attendance", resource: "attendance" }
    },
    {
        path: "/expenses",
        component: lazy(() => import("../../views/expenses")),
        meta: { action: "expenses", resource: "expenses" }
    },
    {
        path: "/reports",
        component: lazy(() => import("../../views/reports")),
        meta: { action: "reports", resource: "reports" }
    },
    {
        path: "/calendar",
        component: lazy(() => import("../../views/calendar")),
        meta: { action: "calendar", resource: "calendar" }
    },
    {
        path: "/accounts",
        component: lazy(() => import("../../views/accounts")),
        meta: { action: "accounts", resource: "accounts" }
    },
    {
        path: "/employees",
        component: lazy(() => import("../../views/employees")),
        meta: { action: "employees", resource: "employees" }
    },
    {
        path: "/system",
        component: lazy(() => import("../../views/system")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/error",
        component: lazy(() => import("../../views/Error")),
        layout: "BlankLayout"
    }
]

export { DefaultRoute, TemplateTitle, Routes }
