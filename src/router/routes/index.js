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
        path: "/system/business-hours/schedule/:sid",
        component: lazy(() => import("../../views/system/business-hours/ScheduleFormEdit")),
        meta: { action: "system", resource: "system", exact: true },
        exact: true
    },
    {
        path: "/system/business-hours/schedule",
        component: lazy(() => import("../../views/system/business-hours/ScheduleForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/business-hours",
        component: lazy(() => import("../../views/system/business-hours")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/dates",
        component: lazy(() => import("../../views/system/dates")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/document-types",
        component: lazy(() => import("../../views/system/document-types")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/discounts/definition",
        component: lazy(() => import("../../views/system/discounts/DiscountForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/discounts",
        component: lazy(() => import("../../views/system/discounts")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/expenses",
        component: lazy(() => import("../../views/system/expenses")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/inventory/groups",
        component: lazy(() => import("../../views/system/inventory/groups")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/inventory/product/:productId",
        component: lazy(() => import("../../views/system/inventory/StockItemsForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/inventory/product",
        component: lazy(() => import("../../views/system/inventory/ProductForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/inventory",
        component: lazy(() => import("../../views/system/inventory")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/marketing",
        component: lazy(() => import("../../views/system/marketing")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/promotions/create",
        component: lazy(() => import("../../views/system/promotions/create")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/promotions",
        component: lazy(() => import("../../views/system/promotions")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/questionnaires/summaries/:summaryId",
        component: lazy(() => import("../../views/system/surveys/manual/Summary")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/questionnaires/:questionnaireId/responses",
        component: lazy(() => import("../../views/system/surveys/questionnaire/Responses")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/questionnaires/:questionnaireId",
        component: lazy(() => import("../../views/system/surveys/questionnaire/Questionnaire")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/questionnaires",
        component: lazy(() => import("../../views/system/surveys")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/services/groups",
        component: lazy(() => import("../../views/system/services/groups")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/services/definition",
        component: lazy(() => import("../../views/system/services/ServiceForm")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/services",
        component: lazy(() => import("../../views/system/services")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/setup",
        component: lazy(() => import("../../views/system/setup")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/surveys",
        component: lazy(() => import("../../views/system/surveys")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/users/roles",
        component: lazy(() => import("../../views/system/users/roles")),
        meta: { action: "system", resource: "system" }
    },
    {
        path: "/system/users",
        component: lazy(() => import("../../views/system/users")),
        meta: { action: "system", resource: "system" }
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
