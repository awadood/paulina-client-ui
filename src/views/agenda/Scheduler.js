import React from "react"
import { Calendar, Views } from "react-big-calendar"
import localizer from "react-big-calendar/lib/localizers/globalize"
import globalize from "globalize"
import resourceMap from "./resources"
import "react-big-calendar/lib/css/react-big-calendar.css"
import "react-big-calendar/lib/addons/dragAndDrop/styles.css"
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop"
import MyEvent from "./Event"

const globalizeLocalizer = localizer(globalize)
const FullCalendar = withDragAndDrop(Calendar)

// ** using this to assign new class to event wrapper based on any prop
const getEventCustomProps = (event) => {
    if (event.exampleField === "Example Text 1") {
        return {
            className: "event-delay"
        }
    }
    return {}
}

const Scheduler = ({ handleEventSelect, handleSlotSelect, handleResizeAndDrop, events }) => {
    return (
        <FullCalendar
            resizable
            selectable
            onEventResize={handleResizeAndDrop}
            onEventDrop={handleResizeAndDrop}
            onSelectSlot={handleSlotSelect}
            onSelectEvent={handleEventSelect}
            events={events}
            localizer={globalizeLocalizer}
            defaultView={Views.DAY}
            views={[Views.DAY]}
            step={5}
            timeslots={3}
            defaultDate={new Date()}
            resources={resourceMap}
            resourceIdAccessor="resourceId"
            resourceTitleAccessor="resourceTitle"
            components={{
                event: MyEvent
            }}
            scrollToTime={new Date()}
            eventPropGetter={getEventCustomProps}
        />
    )
}

export default Scheduler
