import React from "react"

export default function Appointment({ event }) {
    return (
        <div className="custom-event">
            <div className="event-title">{event.customer_name}</div>
        </div>
    )
}

export const MODE_NEW = "create new appointment"
export const MODE_EDIT = "update an existing appointment"
export const MODE_SERVICE = "Add a new service in existing appointment"

export const blankAppointment = {
    appointment_id: 0,
    customer_id: 0,
    customer_name: "",
    contact_number: "",
    conditions: "",
    service_id: 0,
    walked_in: false,
    employee_preferred: false,
    reserved_duration: 0,
    start_time: "",
    end_time: "",
    employee_id: 0,
    employee_name: "",
    canvas_mode: MODE_NEW
    // email: "",
    // customer_group_id: 0,
    // customer_group_name: "",
    // customer_notes: "",
    // profession: "",
    // dob: ""
}
