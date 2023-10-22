// ** React Imports
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

// ** Extensions Imports
import moment from 'moment'
import { Calendar, Views, momentLocalizer } from 'react-big-calendar'
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop'

//** Source Imports
import BookingEvent, { blankBooking } from './Booking'
import { eventClassName } from './constants'
import EventModal from './EventModal'
import Holiday from './Holiday'
import { loadEvents, loadResources, updateSlotAndResource, loadSchedule } from 'src/store/app/agenda'
import { loadUserConfig } from 'src/store/app/auth'
import { loadServices } from 'src/store/app/services'
import { loadTaxes } from 'src/store/app/taxes'

// ** Styles
import 'react-big-calendar/lib/css/react-big-calendar.css'
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css'

const DATE_FORMAT = 'YYYY-MM-DD'
const LENGTH = 30 // the agenda view date prop + length (in number of days) = end date
const STEP = 5 // the selectable time increments in the day view
const Scheduler = withDragAndDrop(Calendar)

const Roster = () => {
    // ** states
    const events = useSelector(state => state.agenda.events.data)
    const resources = useSelector(state => state.agenda.resources.data)
    const schedule = useSelector(state => state.agenda.schedule)
    const timeSlotLength = useSelector(state => state.auth.user.config.TIME_SLOT_LENGTH)
    const [view, setView] = useState(Views.DAY)
    const [date, setDate] = useState(moment().toDate())
    const [selectedEvent, setSelectedEvent] = useState({ ...blankBooking })
    const [formModal, setFormModal] = useState(false)
    const onView = useCallback(newView => setView(newView), [setView])
    const onNavigate = useCallback(newDate => setDate(newDate), [setDate])
    const dispatch = useDispatch()
    const formats = useMemo(
        () => ({
            dayHeaderFormat: aDate => moment(aDate).format('dddd MMM Do'),
            agendaHeaderFormat: ({ start, end }) => moment(start).format('MMM Do') + ' - ' + moment(end).format('MMM Do')
        }),
        []
    )

    const now = (moment().isAfter(moment('01:00', 'hh:mm')) ? moment().subtract(45, 'minutes') : moment().startOf('hour')).toDate()

    // ** using this to assign new class to event wrapper based on any prop
    const getEventCustomProps = event => (view === 'day' ? { className: eventClassName[event.current_state] || {} } : {})

    // ** Set New On Slot Select
    const handleSlotSelect = slotInfo => {
        const eventInfo = {
            ...blankBooking,
            agenda_date: moment(date).format(DATE_FORMAT),
            start_time: slotInfo.start,
            end_time: slotInfo.end,
            reserved_duration: moment(slotInfo.end).diff(moment(slotInfo.start), 'minutes'),
            employee_id: slotInfo.resourceId,
            employee_name: resources.find(resource => resource.id === slotInfo.resourceId)?.name || ''
        }
        setSelectedEvent(eventInfo)
        setFormModal(true)
    }

    // ** handle Event Select
    const handleEventSelect = event => {
        setFormModal(true)
        setSelectedEvent({ ...event })
    }

    // ** handle resize and drop event
    const handleResizeAndDrop = resizeAndDropEvent => {
        const updatedData = {
            employee_id: resizeAndDropEvent.resourceId,
            start_time: moment(resizeAndDropEvent.start).format('HH:mm:ss'),
            end_time: moment(resizeAndDropEvent.end).format('HH:mm:ss'),
            reserved_duration: moment(resizeAndDropEvent.end).diff(moment(resizeAndDropEvent.start), 'minutes')
        }

        dispatch(updateSlotAndResource(resizeAndDropEvent.event.id, updatedData))
    }

    // ** Fetch Events On Mount
    useEffect(() => {
        dispatch(loadUserConfig())
        dispatch(loadResources())
        dispatch(loadEvents(moment(date).format(DATE_FORMAT)))
        dispatch(loadSchedule(moment(date).format(DATE_FORMAT)))
        dispatch(loadServices())
        dispatch(loadTaxes())
    }, [date])

    return (
        <div>
            {schedule.selector === 'HOLIDAY' && <Holiday />}

            {schedule.selector !== 'HOLIDAY' && timeSlotLength && (
                <div className='sh'>
                    <Scheduler
                        selectable
                        onEventResize={handleResizeAndDrop}
                        onEventDrop={handleResizeAndDrop}
                        onSelectSlot={handleSlotSelect}
                        onSelectEvent={handleEventSelect}
                        onNavigate={onNavigate}
                        onView={onView}
                        views={[Views.DAY, Views.AGENDA]}
                        view={view}
                        events={events}
                        localizer={momentLocalizer(moment)}
                        formats={formats}
                        date={date}
                        length={LENGTH}
                        step={STEP}
                        timeslots={+timeSlotLength / STEP}
                        scrollToTime={now}
                        showMultiDayTimes={false}
                        startAccessor='start_time'
                        endAccessor='end_time'
                        resources={resources}
                        resourceAccessor='employee_id'
                        resourceIdAccessor='id'
                        resourceTitleAccessor='name'
                        components={{ event: BookingEvent }}
                        eventPropGetter={getEventCustomProps}
                    />
                </div>
            )}

            <EventModal {...{ formModal, setFormModal, selectedEvent }} />
        </div>
    )
}

export default Roster
