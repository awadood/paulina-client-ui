import { FormattedMessage } from "react-intl"
import { Activity, BookOpen, Calendar, CheckCircle, DollarSign, FileText, Monitor, PieChart, Settings, Smile, Users } from "react-feather"

export default [
    {
        id: "dashboard",
        title: <FormattedMessage id="dashboard" />,
        icon: <Monitor size={20} />,
        navLink: "/dashboard"
    },
    {
        id: "roster",
        title: <FormattedMessage id="roster" />,
        icon: <Activity size={20} />,
        navLink: "/roster"
    },
    {
        id: "sales",
        title: <FormattedMessage id="sales" />,
        icon: <DollarSign size={20} />,
        navLink: "/sales"
    },
    {
        id: "attendance",
        title: <FormattedMessage id="attendance" />,
        icon: <CheckCircle size={20} />,
        navLink: "/attendance"
    },
    {
        id: "expenses",
        title: <FormattedMessage id="expenses" />,
        icon: <FileText size={20} />,
        navLink: "/expenses"
    },
    {
        id: "reports",
        title: <FormattedMessage id="reports" />,
        icon: <PieChart size={20} />,
        navLink: "/reports"
    },
    {
        id: "calendar",
        title: <FormattedMessage id="calendar" />,
        icon: <Calendar size={20} />,
        navLink: "/calendar"
    },
    {
        id: "accounts",
        title: <FormattedMessage id="accounts" />,
        icon: <BookOpen size={20} />,
        navLink: "/accounts"
    },
    {
        id: "customers",
        title: <FormattedMessage id="customers" />,
        icon: <Users size={20} />,
        navLink: "/customers"
    },
    {
        id: "employees",
        title: <FormattedMessage id="employees" />,
        icon: <Smile size={20} />,
        navLink: "/employees"
    },
    {
        id: "system",
        title: <FormattedMessage id="system" />,
        icon: <Settings size={20} />,
        navLink: "/system"
    }
]
