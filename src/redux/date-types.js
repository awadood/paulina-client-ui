import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { DATES } from "./endpoints"

const dateTypeSlice = createSlice({
    name: "dateTypes",

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        dateTypesReceived: (dateTypes, action) => {
            dateTypes.data = action.payload.responseData
            dateTypes.lastFetch = Date.now()
        },

        dateTypeCreated: (dateTypes, action) => {
            dateTypes.data.splice(0, 0, action.payload.responseData)
        },

        dateTypeUpdated: (dateTypes, action) => {
            const index = dateTypes.data.findIndex((dateType) => {
                return dateType.id === action.payload.responseData.id
            })

            dateTypes.data[index] = { ...action.payload.responseData }
        },

        dateTypeDeleted: (dateTypes, action) => {
            const index = dateTypes.data.findIndex((dateType) => {
                return dateType.id === action.payload.requestPayload
            })

            dateTypes.data.splice(index, 1)
        }
    }
})

export default dateTypeSlice.reducer

export const { dateTypesReceived, dateTypeCreated, dateTypeFound, dateTypeUpdated, dateTypeDeleted } = dateTypeSlice.actions

//-- Action Creators

export const loadDateTypes = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: DATES,
            onSuccess: { actions: [dateTypesReceived.type] },
            lastFetch: getState().dateTypes.lastFetch
        })
    )
}

export const createDateType = (dateType, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DATES,
            method: "post",
            data: dateType,
            onSuccess: { actions: [dateTypeCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findDateType = (dateTypeId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DATES + "/" + dateTypeId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateDateType = (dateType, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DATES + "/" + dateType.id, //eslint-disable-line
            method: "put",
            data: dateType,
            onSuccess: { actions: [dateTypeUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteDateType = (dateTypeId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DATES + "/" + dateTypeId, //eslint-disable-line
            method: "delete",
            data: dateTypeId,
            onSuccess: { actions: [dateTypeDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
