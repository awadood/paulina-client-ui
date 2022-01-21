// ** React Imports
import { Calendar, Views, momentLocalizer } from "react-big-calendar"
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop"
import { Fragment, useState, useEffect } from "react"
import { Row, Col } from "reactstrap"
import { useSelector, useDispatch } from "react-redux"

import { useRTL } from "@hooks/useRTL"
import EventSidebar from "./EventSidebar"
import eventsData from "./events"
import moment from "moment"

import resourceMap from "./resources"
import Appointment from "./Appointment"

// ** Styles
import "@styles/react/apps/app-calendar.scss"
import "react-big-calendar/lib/css/react-big-calendar.css"
import "react-big-calendar/lib/addons/dragAndDrop/styles.css"
import "./scheduler.css"

// ** CalendarColors
const calendarsColor = {
    Business: "primary",
    Holiday: "success",
    Personal: "danger",
    Family: "warning",
    ETC: "info"
}

const Scheduler = withDragAndDrop(Calendar)

const CalendarComponent = () => {
    // ** states
    const [events, setEvents] = useState(eventsData)
    const [selectedEvent, setSelectedEvent] = useState({})
    const [eventSidebarOpen, setEventSidebarOpen] = useState(false),
        // [leftSidebarOpen, setLeftSidebarOpen] = useState(false),
        [calendarApi, setCalendarApi] = useState(null)
    // ** Hooks
    const [isRtl, setIsRtl] = useRTL()

    // ** Variables
    const dispatch = useDispatch()
    const store = useSelector((state) => state.calendar)
    const now = moment().isAfter(moment("01:00", "hh:mm")) ? moment().subtract(1, "hours").toDate() : moment().startOf("hour").toDate()

    // ** using this to assign new class to event wrapper based on any prop
    const getEventCustomProps = (event) => {
        if (event.exampleField === "Example Text 1") {
            return {
                className: "event-delay"
            }
        }
        return {}
    }

    // ** Scroll to Current Timeline
    // useEffect(() => {
    //     function scrollToCTLine() {
    //         try {
    //             const CTLine = document.querySelector(".rbc-current-time-indicator")
    //             window.scrollTo(0, CTLine.offsetTop)
    //         } catch (err) {
    //             setTimeout(() => {
    //                 scrollToCTLine()
    //             }, 100)
    //         }
    //     }
    //     scrollToCTLine()
    // }, [])

    // ** AddEventSidebar Toggle Function
    const handleEventSidebar = () => {
        if (eventSidebarOpen) setSelectedEvent({})
        setEventSidebarOpen(!eventSidebarOpen)
    }

    // ** Set New On Slot Select
    const handleSlotSelect = (info) => {
        const eventInfo = {
            id: Math.floor(Math.random() * 10000),
            title: "",
            start: info.start,
            end: info.end,
            resourceId: info.resourceId,
            action: "add"
        }
        setSelectedEvent(eventInfo)
        handleEventSidebar()
    }

    // ** add Event handler
    const addEvent = (appointment) => {
        const newEvents = events.slice()
        newEvents.push({
            ...appointment
        })
        setEvents(newEvents)
        handleEventSidebar()
    }

    // ** edit event
    const editEvent = (updatedEvent) => {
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
        handleEventSidebar()
    }

    // ** handle resize and drop event
    const handleResizeAndDrop = (resizeAndDropEvent) => {
        const selectedEventId = resizeAndDropEvent.event.id
        const updatedEvents = events.map((event) => {
            if (event.id === selectedEventId) {
                return {
                    ...event,
                    resourceId: resizeAndDropEvent.resourceId,
                    start: resizeAndDropEvent.start,
                    end: resizeAndDropEvent.end
                }
            }
            return event
        })
        setEvents([...updatedEvents])
    }

    // ** handle Event Select
    const handleEventSelect = (event) => {
        setSelectedEvent({
            ...event,
            action: "edit"
        })
        handleEventSidebar()
    }
    // ** LeftSidebar Toggle Function
    // const toggleSidebar = (val) => setLeftSidebarOpen(val)

    // ** Blank Event Object
    const blankEvent = {
        title: "",
        start: "",
        end: "",
        allDay: false,
        url: "",
        extendedProps: {
            calendar: "",
            guests: [],
            location: "",
            description: ""
        }
    }

    // ** refetchEvents
    const refetchEvents = () => {
        if (calendarApi !== null) {
            //calendarApi.refetchEvents()
        }
    }

    // ** Fetch Events On Mount
    useEffect(() => {
        //dispatch()
    }, [])

    return (
        <Row noGutters className="app-calendar overflow-hidden border">
            <Col className="position-relative sh">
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
                    resources={resourceMap}
                    resourceIdAccessor="resourceId"
                    resourceTitleAccessor="resourceTitle"
                    components={{
                        event: Appointment
                    }}
                    scrollToTime={now}
                    eventPropGetter={getEventCustomProps}
                    showMultiDayTimes={false}
                />
            </Col>
            <EventSidebar
                {...{
                    open: eventSidebarOpen,
                    handleEventSidebar,
                    addEvent,
                    editEvent,
                    ...selectedEvent
                }}
            />
        </Row>
    )
}

export default CalendarComponent
