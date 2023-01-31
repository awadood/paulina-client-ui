// ** MUI Imports
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'

// ** Source Imports
import CardStatsSquare from 'src/@core/components/card-statistics/card-stats-square'

const data = [
    {
        stats: '9,800',
        title: 'Sales',
        avatarColor: 'error',
        icon: 'bi:cash-coin'
    },
    {
        stats: '34',
        title: 'Bookings',
        avatarColor: 'success',
        icon: 'teenyicons:appointments-outline'
    },
    {
        stats: '23',
        title: 'Services',
        avatarColor: 'primary',
        icon: 'map:beauty-salon'
    },
    {
        stats: '8,549',
        title: 'Products',
        avatarColor: 'info',
        icon: 'fluent-mdl2:product-list'
    },
    {
        stats: '1,423',
        title: 'Cash Refunds',
        avatarColor: 'error',
        icon: 'mdi:cash-refund'
    },
    {
        stats: '$120',
        title: 'Expense',
        avatarColor: 'success',
        icon: 'game-icons:expense'
    }
]

const renderStats = () => {
    return data.map((item, index) => (
        <Grid item xs={6} md={2} key={index}>
            <CardStatsSquare {...item} />
        </Grid>
    ))
}

const TransactionsHorizontal = () => {
    return (
        <Grid container spacing={6}>
            {renderStats()}
        </Grid>
    )
}

export default TransactionsHorizontal
