import { useTranslation } from 'react-i18next'

const navigation = () => {
    const { t } = useTranslation()

    return [
        {
            title: t('dashboard'),
            icon: 'carbon:dashboard',
            path: '/dashboard'
        },
        {
            title: t('roster'),
            icon: 'carbon:event-schedule',
            path: '/roster'
        },
        {
            title: t('sales'),
            icon: 'mdi:point-of-sale',
            path: '/sales'
        },
        {
            title: t('attendance'),
            icon: 'ph:calendar-check-light',
            path: '/attendance'
        },
        {
            title: t('expenses'),
            icon: 'game-icons:expense',
            path: '/expenses'
        },
        {
            title: t('reports'),
            icon: 'mdi:report-bell-curve-cumulative',
            path: '/reports'
        },
        {
            title: t('calendar'),
            icon: 'lucide:calendar-check-2',
            path: '/calendar'
        },
        {
            title: t('accounts'),
            icon: 'material-symbols:balance',
            path: 'accounts'
        },
        {
            title: t('employees'),
            icon: 'clarity:employee-group-line',
            path: 'employees'
        },
        {
            title: t('customers'),
            icon: 'mdi:user-network-outline',
            path: 'customers'
        },
        {
            title: t('system'),
            icon: 'material-symbols:settings-outline',
            path: 'system'
        }
    ]
}

export default navigation
