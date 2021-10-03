// ** React Imports
import { Fragment, useState, useEffect } from "react"

// ** Third Party Components
import { Row, Col } from "reactstrap"

// ** Calendar App Component Imports
import Calendar from "./Calendar"

// ** Custom Hooks
import { useRTL } from "@hooks/useRTL"

// ** Store & Actions
import { useSelector, useDispatch } from "react-redux"

// ** Styles
import "@styles/react/apps/app-calendar.scss"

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
    const [addSidebarOpen, setAddSidebarOpen] = useState(false),
        [leftSidebarOpen, setLeftSidebarOpen] = useState(false),
        [calendarApi, setCalendarApi] = useState(null)

    // ** Hooks
    const [isRtl, setIsRtl] = useRTL()

    // ** AddEventSidebar Toggle Function
    const handleAddEventSidebar = () => setAddSidebarOpen(!addSidebarOpen)

    // ** LeftSidebar Toggle Function
    const toggleSidebar = (val) => setLeftSidebarOpen(val)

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
                        <Calendar
                            isRtl={isRtl}
                            store={store}
                            dispatch={dispatch}
                            blankEvent={blankEvent}
                            calendarApi={calendarApi}
                            calendarsColor={calendarsColor}
                            setCalendarApi={setCalendarApi}
                            handleAddEventSidebar={handleAddEventSidebar}
                        />
                    </Col>
                </Row>
            </div>
        </Fragment>
    )
}

export default CalendarComponent
