// ** React Imports
import { Calendar, Views, momentLocalizer } from "react-big-calendar"
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop"
import { useCallback, useEffect, useState } from "react"
import moment from "moment"

//** Source Imports
import EventModal from "./EventModal"
import Appointment, { blankAppointment } from "./Appointment"
import eventsData from "./events"
import resourceMap, { findResourceName } from "./resources"

// ** Styles
import "@styles/react/apps/app-calendar.scss"
import "react-big-calendar/lib/css/react-big-calendar.css"
import "react-big-calendar/lib/addons/dragAndDrop/styles.css"
import "./scheduler.scss"

const Scheduler = withDragAndDrop(Calendar)

const Roster = () => {
    // ** states
    const [events, setEvents] = useState(eventsData)
    const [selectedEvent, setSelectedEvent] = useState({ ...blankAppointment })
    const [formModal, setFormModal] = useState(false)
    const [view, setView] = useState(Views.DAY)
    const onView = useCallback((newView) => setView(newView), [setView])

    const now = moment().isAfter(moment("01:00", "hh:mm")) ? moment().subtract(45, "minutes").toDate() : moment().startOf("hour").toDate()

    // ** using this to assign new class to event wrapper based on any prop
    const getEventCustomProps = (event) => {
        if (view === "agenda") return {}

        if (event.current_service_status === "SCHEDULED") {
            return { className: "bg-scheduled" }
        } else if (event.current_service_status === "ONGOING") {
            return { className: "bg-ongoing" }
        } else if (event.current_service_status === "CLIENT_NOT_APPEARED") {
            return { className: "bg-client-not-appeared" }
        } else if (event.current_service_status === "COMPLETED") {
            return { className: "bg-completed" }
        } else if (event.current_service_status === "CANCELED") {
            return { className: "bg-canceled" }
        } else {
            return {}
        }
    }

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
        setSelectedEvent({ ...event })
        setFormModal(true)
    }

    // ** handle resize and drop event
    const handleResizeAndDrop = (resizeAndDropEvent) => {
        console.log("resize and drop")
        console.log(resizeAndDropEvent)
        const selectedEventId = resizeAndDropEvent.event.appointment_service_id
        const updatedEvents = events.map((event) => {
            if (event.appointment_service_id === selectedEventId) {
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
        const updatedEventId = updatedEvent.appointment_service_id
        const updatedEvents = events.map((event) => {
            if (event.appointment_service_id === updatedEventId) {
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
                    view={view}
                    onView={onView}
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
                    eventPropGetter={getEventCustomProps}
                    scrollToTime={now}
                    showMultiDayTimes={false}
                />
            </div>
            <EventModal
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
