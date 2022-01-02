// ** React Imports
import { Fragment, useState, useEffect } from "react"

// ** Third Party Components
import { Row, Col } from "reactstrap"

// ** Calendar App Component Imports
import Scheduler from "./Scheduler"

// ** Custom Hooks
import { useRTL } from "@hooks/useRTL"

// ** Store & Actions
import { useSelector, useDispatch } from "react-redux"
import EventSidebar from "./EventSidebar"
import eventsData from "./events"

// ** Styles
import "@styles/react/apps/app-calendar.scss"
import "./scheduler.css"

// ** CalendarColors
const calendarsColor = {
    Business: "primary",
    Holiday: "success",
    Personal: "danger",
    Family: "warning",
    ETC: "info"
}

const CalendarComponent = () => {
    // ** Variables
    const dispatch = useDispatch()
    const store = useSelector((state) => state.calendar)

    // ** states
    const [events, setEvents] = useState(eventsData)
    const [selectedEvent, setSelectedEvent] = useState({})
    const [eventSidebarOpen, setEventSidebarOpen] = useState(false),
        // [leftSidebarOpen, setLeftSidebarOpen] = useState(false),
        [calendarApi, setCalendarApi] = useState(null)

    // ** Hooks
    const [isRtl, setIsRtl] = useRTL()

    // ** Scroll to Current Timeline
    useEffect(() => {
        function scrollToCTLine() {
            try {
                const CTLine = document.querySelector(".rbc-current-time-indicator")
                window.scrollTo(0, CTLine.offsetTop)
            } catch (err) {
                setTimeout(() => {
                    scrollToCTLine()
                }, 100)
            }
        }
        scrollToCTLine()
    }, [])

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
    const addEvent = (event) => {
        const newEvents = events.slice()
        newEvents.push({
            ...event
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
        <Fragment>
            <div className="app-calendar overflow-hidden border">
                <Row noGutters>
                    <Col className="position-relative">
                        <Scheduler
                            isRtl={isRtl}
                            store={store}
                            dispatch={dispatch}
                            blankEvent={blankEvent}
                            calendarApi={calendarApi}
                            calendarsColor={calendarsColor}
                            setCalendarApi={setCalendarApi}
                            handleEventSidebar={handleEventSidebar}
                            events={events}
                            handleSlotSelect={handleSlotSelect}
                            handleResizeAndDrop={handleResizeAndDrop}
                            handleEventSelect={handleEventSelect}
                        />
                    </Col>
                </Row>
                <EventSidebar
                    {...{
                        open: eventSidebarOpen,
                        handleEventSidebar,
                        addEvent,
                        editEvent,
                        ...selectedEvent
                    }}
                />
            </div>
        </Fragment>
    )
}

export default CalendarComponent
