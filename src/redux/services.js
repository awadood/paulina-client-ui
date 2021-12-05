import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan, apiCallFailed } from "./action-creators"
import { SERVICES, SERVICE_GROUPS } from "./endpoints"

const serviceSlice = createSlice({
    name: "services",

    initialState: {
        data: [],
        groups: {
            data: [],
            loading: false,
            lastFetch: null
        },
        loading: false,
        lastFetch: null
    },

    reducers: {
        loadingStarted: (services, action) => {
            services.loading = true
        },

        loadingCompleted: (services, action) => {
            services.loading = false
        },

        servicesReceived: (services, action) => {
            services.data = action.payload.responseData
            services.loading = false
            services.lastFetch = Date.now()
        },

        serviceCreated: (services, action) => {
            services.data.splice(0, 0, action.payload.responseData)
            services.loading = false
        },

        serviceUpdated: (services, action) => {
            const index = services.data.findIndex((service) => {
                return service.id === action.payload.responseData.id
            })

            services.data[index] = { ...action.payload.responseData }
            services.loading = false
        },

        serviceDeleted: (services, action) => {
            const index = services.data.findIndex((service) => {
                return service.id === action.payload.requestPayload
            })

            services.data.splice(index, 1)
            services.loading = false
        },

        serviceGroupsRequested: (services, action) => {
            services.groups.loading = true
        },

        serviceGroupsReceived: (services, action) => {
            services.groups.data = action.payload.responseData
            services.groups.loading = false
            services.groups.lastFetch = Date.now()
        },

        serviceGroupCreated: (services, action) => {
            console.log(action)
            services.data.push(action.payload.responseData)
            services.loading = false
        }
    }
})

export default serviceSlice.reducer

export const {
    loadingStarted,
    loadingCompleted,
    servicesReceived,
    serviceCreated,
    serviceFound,
    serviceUpdated,
    serviceDeleted,
    serviceGroupsRequested,
    serviceGroupsReceived,
    serviceGroupCreated
} = serviceSlice.actions

//-- Action Creators

export const loadServices = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES,
            onStart: loadingStarted.type,
            onSuccess: { actions: [servicesReceived.type] },
            lastFetch: getState().services.lastFetch
        })
    )
}

export const loadServiceGroups = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS,
            onStart: serviceGroupsRequested.type,
            onSuccess: { actions: [serviceGroupsReceived.type] },
            lastFetch: getState().services.groups.lastFetch
        })
    )
}

export const createService = (service, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES,
            method: "post",
            data: service,
            onStart: loadingStarted.type,
            onSuccess: { actions: [serviceCreated.type], callback: successHandler },
            onError: { actions: [loadingCompleted.type], callback: errorHandler }
        })
    )
}

export const findService = (serviceId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + serviceId, //eslint-disable-line
            method: "get",
            onStart: loadingStarted.type,
            onSuccess: { actions: [loadingCompleted.type], callback: successHandler },
            onError: { actions: [loadingCompleted.type], callback: errorHandler }
        })
    )
}

export const updateService = (service, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + service.id, //eslint-disable-line
            method: "put",
            data: service,
            onStart: loadingStarted.type,
            onSuccess: { actions: [serviceUpdated.type], callback: successHandler },
            onError: { actions: [loadingCompleted.type], callback: errorHandler }
        })
    )
}

export const deleteService = (serviceId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + serviceId, //eslint-disable-line
            method: "delete",
            data: serviceId,
            onStart: loadingStarted.type,
            onSuccess: { actions: [serviceDeleted.type], callback: successHandler },
            onError: { actions: [loadingCompleted.type], callback: errorHandler }
        })
    )
}
