// ** React Imports

// ** MUI Import
import Grid from '@mui/material/Grid'

// ** Soruce Imports
import ApexChartWrapper from 'src/@core/styles/libs/react-apexcharts'
import TransactionsHorizontal from 'src/pages/dashboard/TransactionsHorizontal'
import Absentees from 'src/pages/dashboard/Absentees'
import ImportantDates from 'src/pages/dashboard/ImportantDates'
import OngoingPromotions from 'src/pages/dashboard/OngoingPromotions'
import Sales from 'src/pages/dashboard/Sales'

const Dashboard = () => {
    return (
        <ApexChartWrapper>
            <Grid container spacing={6}>
                <Grid item xs={12}>
                    <TransactionsHorizontal />
                </Grid>
                <Grid item xs={12} md={4}>
                    <ImportantDates />
                </Grid>
                <Grid item xs={12} md={4}>
                    <OngoingPromotions />
                </Grid>
                <Grid item xs={12} md={4}>
                    <Absentees />
                </Grid>
                <Grid item xs={12}>
                    <Sales />
                </Grid>
            </Grid>
        </ApexChartWrapper>
    )
}

export default Dashboard
