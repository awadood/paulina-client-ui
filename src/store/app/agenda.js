import { createSlice } from '@reduxjs/toolkit'
import moment from 'moment'

import { apiCallBegan } from 'src/store/app/api'
import {
    BILLS,
    BILLS_BILLABLES,
    BILLS_CALC_PROMOTION,
    BILLS_CANCEL,
    BILLS_REFUND,
    BOOKINGS,
    BOOKINGS_STATE,
    BOOKINGS_TIME_SLOT,
    SCHEDULES,
    SPECIALISTS
} from 'src/store/endpoints'

const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss'

const agendaSlice = createSlice({
    name: 'agenda',

    initialState: {
        resources: {
            data: [],
            lastFetch: null
        },
        events: {
            data: [],
            lastFetch: null
        },
        billables: [],
        schedule: {
            id: 0,
            title: null,
            effective_from: null,
            effective_to: null,
            day_name: null,
            active: null,
            selector: null,
            work_hours: [],
            lastFetch: null
        },
        lastFetch: null
    },

    reducers: {
        resourcesReceived: (agenda, action) => {
            agenda.resources.data = action.payload.responseData
            agenda.resources.lastFetch = Date.now()
        },

        scheduleReceived: (agenda, action) => {
            agenda.schedule = { ...action.payload.responseData }
            agenda.schedule.lastFetch = Date.now()
        },

        eventsReceived: (agenda, action) => {
            const updatedEvents = action.payload.responseData.map(event => {
                return {
                    ...event,
                    start_time: moment(`${event.agenda_date} ${event.start_time}`, DATETIME_FORMAT).toDate(),
                    end_time: moment(`${event.agenda_date} ${event.end_time}`, DATETIME_FORMAT).toDate()
                }
            })
            agenda.events.data = updatedEvents
        },

        eventCreated: (agenda, action) => {
            const agendaDate = action.payload.responseData.agenda_date
            const start = action.payload.responseData.start_time
            const end = action.payload.responseData.end_time
            agenda.events.data.push({
                ...action.payload.responseData,
                start_time: moment(`${agendaDate} ${start}`, DATETIME_FORMAT).toDate(),
                end_time: moment(`${agendaDate} ${end}`, DATETIME_FORMAT).toDate()
            })
        },

        eventUpdated: (agenda, action) => {
            const index = agenda.events.data.findIndex(event => {
                return event.id === action.payload.responseData.id
            })

            const agendaDate = action.payload.responseData.agenda_date
            const start = action.payload.responseData.start_time
            const end = action.payload.responseData.end_time
            agenda.events.data[index] = {
                ...action.payload.responseData,
                start_time: moment(`${agendaDate} ${start}`, DATETIME_FORMAT).toDate(),
                end_time: moment(`${agendaDate} ${end}`, DATETIME_FORMAT).toDate()
            }
        },

        eventDeleted: (agenda, action) => {
            const index = agenda.events.data.findIndex(event => {
                return event.id === action.payload.requestPayload
            })

            agenda.events.data.splice(index, 1)
        },

        bookingStateChanged: (agenda, action) => {
            const index = agenda.events.data.findIndex(event => {
                return event.id === action.payload.requestPayload.id
            })

            if (index >= 0) agenda.events.data[index].current_state = action.payload.requestPayload.state_code
        }
    }
})

export default agendaSlice.reducer

export const { resourcesReceived, scheduleReceived, eventsReceived, eventCreated, eventUpdated, eventDeleted, bookingStateChanged } =
    agendaSlice.actions

/*
|--------------------------------------------------------------------------
| Action Creators - load resources, agenda date's schedule
|--------------------------------------------------------------------------
*/
export const loadResources = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SPECIALISTS,
            onSuccess: { actions: [resourcesReceived.type], callback: successHandler },
            onError: { callback: errorHandler },
            lastFetch: getState().agenda.resources.lastFetch
        })
    )
}

export const loadSchedule = (agendaDate, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${SCHEDULES}/date`,
            data: { params: { agenda_date: agendaDate } },
            onSuccess: { actions: [scheduleReceived.type], callback: successHandler },
            onError: { callback: errorHandler },
            lastFetch: getState().agenda.schedule.lastFetch
        })
    )
}

/*
|--------------------------------------------------------------------------
| Action Creators - load, create, find, update, delete events
|--------------------------------------------------------------------------
*/

export const loadEvents = (agendaDate, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: BOOKINGS,
            data: { params: { agenda_date: agendaDate } },
            onSuccess: { actions: [eventsReceived.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const createEvent = (event, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: BOOKINGS,
            method: 'post',
            data: event,
            onSuccess: { actions: [eventCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findEvent = (eventId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BOOKINGS}/${eventId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateEvent = (event, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BOOKINGS}/${event.id}`,
            method: 'put',
            data: event,
            onSuccess: { actions: [eventUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteEvent = (eventId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BOOKINGS}/${eventId}`,
            method: 'delete',
            data: eventId,
            onSuccess: { actions: [eventDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateBookingState = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BOOKINGS_STATE}/${payload.id}`,
            method: 'put',
            data: payload,
            onSuccess: { actions: [bookingStateChanged.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateSlotAndResource = (eventId, payload) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BOOKINGS_TIME_SLOT}/${eventId}`,
            method: 'put',
            data: payload,
            onSuccess: { actions: [eventUpdated.type] }
        })
    )
}

/*
|--------------------------------------------------------------------------
| Action Creators - Billing - load, create, refund
|--------------------------------------------------------------------------
*/

export const loadBillableBookings = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS_BILLABLES}/${payload.agendaDate}/${payload.customerId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const calculatePromotion = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: BILLS_CALC_PROMOTION,
            method: 'post',
            data: payload,
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const createBill = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS}`,
            method: 'post',
            data: payload,
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const cancelBill = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS_CANCEL}/${payload.id}`,
            method: 'post',
            data: { reason: payload.reason },
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findBill = (billId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS}/${billId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const refundBooking = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS_REFUND}`,
            method: 'post',
            data: payload,
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
