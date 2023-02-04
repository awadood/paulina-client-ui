import { useTranslation } from 'react-i18next'

import {
    ROUTE_DASHBOARD,
    ROUTE_ROSTER,
    ROUTE_SALES,
    ROUTE_ATTENDANCE,
    ROUTE_EXPENSES,
    ROUTE_REPORTS,
    ROUTE_CALENDAR,
    ROUTE_ACCOUNTS,
    ROUTE_EMPLOYEES,
    ROUTE_CUSTOMERS,
    ROUTE_SYSTEM
} from 'src/utility/routes'

const navigation = () => {
    const { t } = useTranslation()

    return [
        {
            title: t('dashboard'),
            icon: 'carbon:dashboard',
            path: ROUTE_DASHBOARD
        },
        {
            title: t('roster'),
            icon: 'carbon:event-schedule',
            path: ROUTE_ROSTER
        },
        {
            title: t('sales'),
            icon: 'mdi:point-of-sale',
            path: ROUTE_SALES
        },
        {
            title: t('attendance'),
            icon: 'ph:calendar-check-light',
            path: ROUTE_ATTENDANCE
        },
        {
            title: t('expenses'),
            icon: 'game-icons:expense',
            path: ROUTE_EXPENSES
        },
        {
            title: t('reports'),
            icon: 'mdi:report-bell-curve-cumulative',
            path: ROUTE_REPORTS
        },
        {
            title: t('calendar'),
            icon: 'lucide:calendar-check-2',
            path: ROUTE_CALENDAR
        },
        {
            title: t('accounts'),
            icon: 'material-symbols:balance',
            path: ROUTE_ACCOUNTS
        },
        {
            title: t('employees'),
            icon: 'clarity:employee-group-line',
            path: ROUTE_EMPLOYEES
        },
        {
            title: t('customers'),
            icon: 'mdi:user-network-outline',
            path: ROUTE_CUSTOMERS
        },
        {
            title: t('system'),
            icon: 'material-symbols:settings-outline',
            path: ROUTE_SYSTEM
        }
    ]
}

export default navigation
