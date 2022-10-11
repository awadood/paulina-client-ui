import React from "react"

export default function Appointment({ event }) {
    return (
        <div className="custom-event">
            <div className="event-title">{event.customer_name}</div>
            <div className="event-title">{event.service_name}</div>
        </div>
    )
}

export const blankAppointment = {
    appointment_id: 0,
    customer_id: 0,
    customer_name: "",
    contact_number: "",
    notes: "",
    service_id: 0,
    service_name: "service name",
    walked_in: false,
    employee_preferred: false,
    reserved_duration: 0,
    start_time: "",
    end_time: "",
    employee_id: 0,
    employee_name: "",
    appointment_service_id: 0,
    current_service_status: "",
    payment_status: ""
}
