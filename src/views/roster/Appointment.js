import React from "react"

export default function Appointment({ event }) {
    return (
        <div className="custom-event">
            <div className="event-title">{event.customer_name}</div>
        </div>
    )
}
