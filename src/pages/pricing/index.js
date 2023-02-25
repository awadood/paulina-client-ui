// ** React Imports
import { useState } from 'react'

// ** MUI Imports
import Card from '@mui/material/Card'
import { styled } from '@mui/material/styles'
import MuiCardContent from '@mui/material/CardContent'

// ** Third Party Imports
import axios from 'axios'

// ** Demo Imports
import PricingCTA from './PricingCTA'
import PricingTable from './PricingTable'
import PricingPlans from './PricingPlans'
import PricingHeader from './PricingHeader'
import PricingFooter from './PricingFooter'

// ** Styled Components
const CardContent = styled(MuiCardContent)(({ theme }) => ({
    padding: `${theme.spacing(20, 36)} !important`,
    [theme.breakpoints.down('xl')]: {
        padding: `${theme.spacing(20)} !important`
    },
    [theme.breakpoints.down('sm')]: {
        padding: `${theme.spacing(10, 5)} !important`
    }
}))

const Pricing = ({ apiData }) => {
    // ** States
    const [plan, setPlan] = useState('annually')

    const handleChange = e => {
        if (e.target.checked) {
            setPlan('annually')
        } else {
            setPlan('monthly')
        }
    }

    return (
        <Card>
            <CardContent>
                <PricingHeader plan={plan} handleChange={handleChange} />
                <PricingPlans plan={plan} data={apiData.pricingPlans} />
            </CardContent>
            <PricingCTA />
            <CardContent>
                <PricingTable data={apiData} />
            </CardContent>
            <CardContent sx={{ backgroundColor: 'action.hover' }}>
                <PricingFooter data={apiData} />
            </CardContent>
        </Card>
    )
}

export const getStaticProps = async () => {
    const res = await axios.get('/pages/pricing')
    const apiData = res.data

    return {
        props: {
            apiData
        }
    }
}

export default Pricing
