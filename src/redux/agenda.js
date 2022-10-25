import { createSlice } from "@reduxjs/toolkit"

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
            agenda.events.data = action.payload.responseData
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
            onError: { callback: errorHandler }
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
