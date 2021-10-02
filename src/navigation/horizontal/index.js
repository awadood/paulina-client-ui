import { Activity, Calendar, CheckCircle, DollarSign, FileText, Monitor, PieChart, Settings, TrendingUp, Users } from "react-feather"

export default [
    {
        id: "dashboard",
        title: "Dashboard",
        icon: <Monitor size={20} />,
        navLink: "/dashboard"
    },
    {
        id: "agenda",
        title: "Agenda",
        icon: <Activity size={20} />,
        navLink: "/agenda"
    },
    {
        id: "sales",
        title: "Sales",
        icon: <DollarSign size={20} />,
        navLink: "/sales"
    },
    {
        id: "attendance",
        title: "Attendance",
        icon: <CheckCircle size={20} />,
        navLink: "/attendance"
    },
    {
        id: "expenses",
        title: "Expenses",
        icon: <FileText size={20} />,
        navLink: "/expenses"
    },
    {
        id: "reports",
        title: "Reports",
        icon: <PieChart size={20} />,
        navLink: "/reports"
    },
    {
        id: "calendar",
        title: "Calendar",
        icon: <Calendar size={20} />,
        navLink: "/calendar"
    },
    {
        id: "accounts",
        title: "Accounts",
        icon: <TrendingUp size={20} />,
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
        title: "System",
        icon: <Settings size={20} />,
        navLink: "/system"
    }
]
