// ** React Imports

// ** MUI Imports
import { Box, Typography } from '@mui/material'

// ** Source Imports
import { paymentStatuses } from './constants'
import CustomChip from 'src/@core/components/mui/chip'

// ** Styles Imports

export default function BookingEvent({ event }) {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', fontSize: '0.8rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                <span>{event.customer_name}</span>
                {[paymentStatuses.UNPAID, paymentStatuses.REFUNDED].includes(event.payment_status) && (
                    <span className='bk-payment-status'>{event.payment_status}</span>
                )}
            </Box>
            <span>{event.service_name}</span>
        </Box>
    )
}

export const blankBooking = {
    id: 0,
    tx_date: null,
    voucher_number: null,
    agenda_date: '',
    walked_in: false,
    employee_preferred: false,
    start_time: '',
    end_time: '',
    reserved_duration: 0,
    current_state: '',
    payment_status: paymentStatuses.UNPAID,
    bill_id: 0,
    employee_id: 0,
    employee_name: '',
    service_id: null,
    service_name: '',
    income_source_code: '',
    retail_price: 0,
    final_price: 0,
    customer_id: null,
    customer_name: '',
    contact_number: '',
    customer_group_id: 0,
    conditions: '',
    customer_notes: '',
    statuses: [
        {
            state_code: 'SCHEDULED'
        }
    ],
    amount_receivable: 0,
    amount_payable: 0
}
