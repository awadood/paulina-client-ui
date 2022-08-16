// ** React Imports
import { Calendar, Views, momentLocalizer } from "react-big-calendar"
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop"
import { useState, useEffect } from "react"
import moment from "moment"

//** Source Imports
import EventSidebar from "./EventSidebar"
import Appointment, { blankAppointment, MODE_EDIT } from "./Appointment"
import eventsData from "./events"
import resourceMap, { findResourceName } from "./resources"

// ** Styles
import "@styles/react/apps/app-calendar.scss"
import "react-big-calendar/lib/css/react-big-calendar.css"
import "react-big-calendar/lib/addons/dragAndDrop/styles.css"
import "./scheduler.scss"

// ** CalendarColors
// const calendarsColor = {
//     Business: "primary",
//     Holiday: "success",
//     Personal: "danger",
//     Family: "warning",
//     ETC: "info"
// }

const Scheduler = withDragAndDrop(Calendar)

const Roster = () => {
    // ** states
    const [events, setEvents] = useState(eventsData)
    const [selectedEvent, setSelectedEvent] = useState({})
    const [formModal, setFormModal] = useState(false)

    const now = moment().isAfter(moment("01:00", "hh:mm")) ? moment().subtract(45, "minutes").toDate() : moment().startOf("hour").toDate()

    // ** using this to assign new class to event wrapper based on any prop
    const getEventCustomProps = (event) => (event.employee_id === "Example Text 1" ? { className: "event-delay" } : {})

    // ** Set New On Slot Select
    const handleSlotSelect = (slotInfo) => {
        console.log(slotInfo)
        const eventInfo = {
            ...blankAppointment,
            start_time: slotInfo.start,
            end_time: slotInfo.end,
            reserved_duration: moment(slotInfo.end).diff(moment(slotInfo.start), "minutes"),
            employee_id: slotInfo.resourceId,
            employee_name: findResourceName(slotInfo.resourceId)
        }
        setSelectedEvent(eventInfo)
        setFormModal(true)
    }

    // ** handle Event Select
    const handleEventSelect = (event) => {
        setSelectedEvent({ ...event, canvas_mode: MODE_EDIT })
        setFormModal(true)
    }

    // ** handle resize and drop event
    const handleResizeAndDrop = (resizeAndDropEvent) => {
        console.log("resize and drop")
        console.log(resizeAndDropEvent)
        const selectedEventId = resizeAndDropEvent.event.id
        const updatedEvents = events.map((event) => {
            if (event.id === selectedEventId) {
                return {
                    ...event,
                    employee_id: resizeAndDropEvent.resourceId,
                    start_time: resizeAndDropEvent.start,
                    end_time: resizeAndDropEvent.end
                }
            }
            return event
        })
        setEvents([...updatedEvents])
    }

    // ** add Event handler
    const addEvent = (appointment) => {
        const newEvents = events.slice()
        newEvents.push({
            ...appointment
        })
        setEvents(newEvents)
        setFormModal(false)
    }

    // ** edit event
    const editEvent = (updatedEvent) => {
        console.log("edit Event")
        console.log(updatedEvent)
        const updatedEventId = updatedEvent.id
        const updatedEvents = events.map((event) => {
            if (event.id === updatedEventId) {
                return {
                    ...event,
                    ...updatedEvent
                }
            }
            return event
        })
        setEvents([...updatedEvents])
        setFormModal(false)
    }

    // ** Fetch Events On Mount
    useEffect(() => {
        //dispatch()
    }, [])

    return (
        <div>
            <div className="position-relative sh">
                <Scheduler
                    resizable
                    selectable
                    onEventResize={handleResizeAndDrop}
                    onEventDrop={handleResizeAndDrop}
                    onSelectSlot={handleSlotSelect}
                    onSelectEvent={handleEventSelect}
                    events={events}
                    localizer={momentLocalizer(moment)}
                    defaultView={Views.DAY}
                    views={[Views.DAY, Views.AGENDA]}
                    step={5}
                    timeslots={3}
                    defaultDate={now}
                    startAccessor="start_time"
                    endAccessor="end_time"
                    resourceAccessor="employee_id"
                    resources={resourceMap}
                    resourceIdAccessor="id"
                    resourceTitleAccessor="calling_name"
                    components={{
                        event: Appointment
                    }}
                    scrollToTime={now}
                    eventPropGetter={getEventCustomProps}
                    showMultiDayTimes={false}
                />
            </div>
            <EventSidebar
                {...{
                    formModal,
                    setFormModal,
                    selectedEvent,
                    addEvent,
                    editEvent
                }}
            />
        </div>
    )
}

export default Roster
