import React from "react"

export default function MyEvent({ event }) {
    return (
        <div className="custom-event">
            <div className="event-title">{event.title}</div>
            <div className="event-example">{event.exampleField}</div>
        </div>
    )
}
