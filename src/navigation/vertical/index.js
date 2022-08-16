import { BookOpen, Calendar, CheckCircle, Clock, DollarSign, FileText, Monitor, PieChart, Settings, Smile, Users } from "react-feather"

// ** Navigation imports
import apps from "./apps"
import pages from "./pages"
import forms from "./forms"
import tables from "./tables"
import others from "./others"
import charts from "./charts"
import dashboards from "./dashboards"
import uiElements from "./ui-elements"

// ** Merge & Export
export default [
    {
        id: "dashboard",
        title: "dashboard",
        icon: <Monitor size={20} />,
        navLink: "/dashboard",
        action: "dashboard",
        resource: "dashboard"
    },
    {
        id: "roster",
        title: "roster",
        icon: <Clock size={20} />,
        navLink: "/roster",
        action: "roster",
        resource: "roster"
    },
    {
        id: "sales",
        title: "sales",
        icon: <DollarSign size={20} />,
        navLink: "/sales",
        action: "sales",
        resource: "sales"
    },
    {
        id: "attendance",
        title: "attendance",
        icon: <CheckCircle size={20} />,
        navLink: "/attendance",
        action: "attendance",
        resource: "attendance"
    },
    {
        id: "expenses",
        title: "expenses",
        icon: <FileText size={20} />,
        navLink: "/expenses",
        action: "expenses",
        resource: "expenses"
    },
    {
        id: "reports",
        title: "reports",
        icon: <PieChart size={20} />,
        navLink: "/reports",
        action: "reports",
        resource: "reports"
    },
    {
        id: "some_calendar",
        title: "calendar",
        icon: <Calendar size={20} />,
        navLink: "/calendar",
        action: "calendar",
        resource: "calendar"
    },
    {
        id: "accounts",
        title: "accounts",
        icon: <BookOpen size={20} />,
        navLink: "/accounts",
        action: "accounts",
        resource: "accounts"
    },
    {
        id: "customers",
        title: "customers",
        icon: <Users size={20} />,
        navLink: "/customers",
        action: "customers",
        resource: "customers"
    },
    {
        id: "employees",
        title: "employees",
        icon: <Smile size={20} />,
        navLink: "/employees",
        action: "employees",
        resource: "employees"
    },
    {
        id: "system",
        title: "system",
        icon: <Settings size={20} />,
        navLink: "/system",
        action: "system",
        resource: "system"
    },
    ...dashboards,
    ...apps,
    ...pages,
    ...uiElements,
    ...forms,
    ...tables,
    ...charts,
    ...others
]
