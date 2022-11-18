// ** React Imports
import { useCallback, useEffect, useState } from "react"
import { Calendar, Views, momentLocalizer } from "react-big-calendar"
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop"
import { connect } from "react-redux"
import moment from "moment"

//** Source Imports
import { eventClassName } from "./constants"
import EventModal from "./EventModal"
import Holiday from "./Holiday"
import BookingEvent, { blankBooking } from "./Booking"
import { loadEvents, loadResources, updateSlotAndResource, loadSchedule } from "@store/agenda"
import { loadServices } from "@store/services"

// ** Styles
import "@styles/react/apps/app-calendar.scss"
import "react-big-calendar/lib/css/react-big-calendar.css"
import "react-big-calendar/lib/addons/dragAndDrop/styles.css"
import "./scheduler.scss"

const Scheduler = withDragAndDrop(Calendar)

const Roster = (props) => {
    // ** states
    const [selectedEvent, setSelectedEvent] = useState({ ...blankBooking })
    const [formModal, setFormModal] = useState(false)
    const [view, setView] = useState(Views.DAY)
    const onView = useCallback((newView) => setView(newView), [setView])
    const [date, setDate] = useState(moment().toDate())
    const onNavigate = useCallback((newDate) => setDate(newDate), [setDate])

    const now = moment().isAfter(moment("01:00", "hh:mm")) ? moment().subtract(45, "minutes").toDate() : moment().startOf("hour").toDate()

    // ** using this to assign new class to event wrapper based on any prop
    const getEventCustomProps = (event) => {
        if (view === "day") {
            return { className: eventClassName[event.current_service_status] || {} }
        }

        return {}
    }

    // ** Set New On Slot Select
    const handleSlotSelect = (slotInfo) => {
        const eventInfo = {
            ...blankBooking,
            agenda_date: moment(date).format("YYYY-MM-DD"),
            start_time: slotInfo.start,
            end_time: slotInfo.end,
            reserved_duration: moment(slotInfo.end).diff(moment(slotInfo.start), "minutes"),
            employee_id: slotInfo.resourceId,
            employee_name: props.resources.find((resource) => resource.id === slotInfo.resourceId)?.name || ""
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
        const updatedData = {
            employee_id: resizeAndDropEvent.resourceId,
            start_time: moment(resizeAndDropEvent.start).format("HH:mm:ss"),
            end_time: moment(resizeAndDropEvent.end).format("HH:mm:ss"),
            reserved_duration: moment(resizeAndDropEvent.end).diff(moment(resizeAndDropEvent.start), "minutes")
        }

        props.updateSlotAndResource(resizeAndDropEvent.event.id, updatedData)
    }

    // ** Fetch Events On Mount
    useEffect(() => {
        props.loadResources()
        props.loadEvents(moment(date).format("YYYY-MM-DD"))
        props.loadSchedule(moment(date).format("YYYY-MM-DD"))
        props.loadServices()
    }, [date])

    return (
        <div>
            {props.schedule.selector === "HOLIDAY" && <Holiday />}

            {props.schedule.selector !== "HOLIDAY" && (
                <div className="position-relative sh">
                    <Scheduler
                        resizable
                        selectable
                        onEventResize={handleResizeAndDrop}
                        onEventDrop={handleResizeAndDrop}
                        onSelectSlot={handleSlotSelect}
                        onSelectEvent={handleEventSelect}
                        events={props.events}
                        localizer={momentLocalizer(moment)}
                        defaultView={Views.DAY}
                        views={[Views.DAY, Views.AGENDA]}
                        view={view}
                        onView={onView}
                        onNavigate={onNavigate}
                        step={5}
                        timeslots={3}
                        defaultDate={now}
                        startAccessor="start_time"
                        endAccessor="end_time"
                        resourceAccessor="employee_id"
                        resources={props.resources}
                        resourceIdAccessor="id"
                        resourceTitleAccessor="name"
                        components={{
                            event: BookingEvent
                        }}
                        eventPropGetter={getEventCustomProps}
                        scrollToTime={now}
                        showMultiDayTimes={false}
                    />
                </div>
            )}

            <EventModal
                {...{
                    formModal,
                    setFormModal,
                    selectedEvent
                }}
            />
        </div>
    )
}

const mapStateToProps = (state) => ({
    services: state.services,
    resources: state.agenda.resources.data,
    events: state.agenda.events.data,
    schedule: state.agenda.schedule,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadServices: () => dispatch(loadServices()),
    loadResources: () => dispatch(loadResources()),
    loadEvents: (agendaDate) => dispatch(loadEvents(agendaDate)),
    loadSchedule: (agendaDate) => dispatch(loadSchedule(agendaDate)),
    updateSlotAndResource: (eventId, updatedData) => dispatch(updateSlotAndResource(eventId, updatedData))
})

export default connect(mapStateToProps, mapDispatchToProps)(Roster)
