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
        path: "/second-page",
        component: lazy(() => import("../../views/SecondPage")),
        meta: {
            action: "read",
            resource: "secondpage"
        }
    },
    {
        path: "/error",
        component: lazy(() => import("../../views/Error")),
        layout: "BlankLayout"
    }
]

export { DefaultRoute, TemplateTitle, Routes }
