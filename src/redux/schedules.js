import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { SCHEDULES } from "./endpoints"

const scheduleSlice = createSlice({
    name: "schedules",

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        schedulesReceived: (schedules, action) => {
            schedules.data = action.payload.responseData
            schedules.lastFetch = Date.now()
        },

        scheduleCreated: (schedules, action) => {
            schedules.data.splice(0, 0, action.payload.responseData)
        },

        scheduleUpdated: (schedules, action) => {
            const index = schedules.data.findIndex((schedule) => {
                return schedule.id === action.payload.responseData.id
            })

            schedules.data[index] = { ...action.payload.responseData }
        },

        scheduleDeleted: (schedules, action) => {
            const index = schedules.data.findIndex((schedule) => {
                return schedule.id === action.payload.requestPayload
            })

            schedules.data.splice(index, 1)
        }
    }
})

export default scheduleSlice.reducer

export const { schedulesReceived, scheduleCreated, scheduleFound, scheduleUpdated, scheduleDeleted } = scheduleSlice.actions

//-- Action Creators

export const loadSchedules = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SCHEDULES,
            onSuccess: { actions: [schedulesReceived.type] },
            lastFetch: getState().schedules.lastFetch
        })
    )
}

export const createSchedule = (schedule, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SCHEDULES,
            method: "post",
            data: schedule,
            onSuccess: { actions: [scheduleCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findSchedule = (scheduleId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SCHEDULES + "/" + scheduleId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateSchedule = (schedule, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SCHEDULES + "/" + schedule.id, //eslint-disable-line
            method: "put",
            data: schedule,
            onSuccess: { actions: [scheduleUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteSchedule = (scheduleId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SCHEDULES + "/" + scheduleId, //eslint-disable-line
            method: "delete",
            data: scheduleId,
            onSuccess: { actions: [scheduleDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
