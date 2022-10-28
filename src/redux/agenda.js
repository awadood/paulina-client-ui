import { createSlice } from "@reduxjs/toolkit"
import moment from "moment"

import { apiCallBegan } from "./api"
import { SPECIALISTS, BOOKING_SERVICES } from "./endpoints"

const agendaSlice = createSlice({
    name: "agenda",

    initialState: {
        resources: {
            data: [],
            lastFetch: null
        },
        events: {
            data: [],
            lastFetch: null
        },
        lastFetch: null
    },

    reducers: {
        resourcesReceived: (agenda, action) => {
            agenda.resources.data = action.payload.responseData
            agenda.resources.lastFetch = Date.now()
        },

        eventsReceived: (agenda, action) => {
            const updatedEvents = action.payload.responseData.map((event) => {
                return {
                    ...event,
                    start_time: moment(event.start_time, "HH:mm:ss").toDate(),
                    end_time: moment(event.end_time, "HH:mm:ss").toDate()
                }
            })
            agenda.events.data = updatedEvents
        }
    }
})

export default agendaSlice.reducer

export const { resourcesReceived, eventsReceived } = agendaSlice.actions

//-- Action Creators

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

export const loadEvents = (agendaDate, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: BOOKING_SERVICES,
            data: { params: { agenda_date: agendaDate } },
            onSuccess: { actions: [eventsReceived.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
