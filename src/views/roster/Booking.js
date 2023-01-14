// ** React Imports
import { Badge } from "reactstrap"

// ** Source Imports
import { paymentStatuses } from "./constants"

// ** Styles Imports

export default function BookingEvent({ event }) {
    return (
        <div className="custom-event" id="booking_event">
            <div className="event-title">
                {event.customer_name}

                {[paymentStatuses.UNPAID, paymentStatuses.REFUNDED].includes(event.payment_status) && (
                    <Badge className="float-end payment-status" color="dark" pill>
                        {event.payment_status}
                    </Badge>
                )}
            </div>
            <div className="event-title">{event.service_name}</div>
        </div>
    )
}

export const blankBooking = {
    id: 0,
    tx_date: null,
    voucher_number: null,
    agenda_date: "",
    walked_in: false,
    employee_preferred: false,
    start_time: "",
    end_time: "",
    reserved_duration: 0,
    current_state: "",
    payment_status: "",
    employee_id: 0,
    employee_name: "",
    service_id: 0,
    service_name: "",
    income_source_code: "",
    retail_price: 0,
    final_price: 0,
    customer_id: 0,
    customer_name: "",
    contact_number: "",
    customer_group_id: 0,
    conditions: "",
    customer_notes: "",
    statuses: [
        {
            state_code: "SCHEDULED"
        }
    ],
    amount_receivable: 0,
    amount_payable: 0
}
