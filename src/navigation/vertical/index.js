import { Activity, BookOpen, Calendar, CheckCircle, DollarSign, FileText, Monitor, PieChart, Settings, Users } from "react-feather"

export default [
    {
        id: "dashboard",
        title: "dashboard",
        icon: <Monitor size={20} />,
        navLink: "/dashboard"
    },
    {
        id: "agenda",
        title: "agenda",
        icon: <Activity size={20} />,
        navLink: "/agenda"
    },
    {
        id: "sales",
        title: "sales",
        icon: <DollarSign size={20} />,
        navLink: "/sales"
    },
    {
        id: "attendance",
        title: "attendance",
        icon: <CheckCircle size={20} />,
        navLink: "/attendance"
    },
    {
        id: "expenses",
        title: "expenses",
        icon: <FileText size={20} />,
        navLink: "/expenses"
    },
    {
        id: "reports",
        title: "reports",
        icon: <PieChart size={20} />,
        navLink: "/reports"
    },
    {
        id: "calendar",
        title: "calendar",
        icon: <Calendar size={20} />,
        navLink: "/calendar"
    },
    {
        id: "accounts",
        title: "accounts",
        icon: <BookOpen size={20} />,
        navLink: "/accounts"
    },
    {
        id: "employees",
        title: "employees",
        icon: <Users size={20} />,
        navLink: "/employees"
    },
    {
        id: "system",
        title: "system",
        icon: <Settings size={20} />,
        navLink: "/system"
    }
]
