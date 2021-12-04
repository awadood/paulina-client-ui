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
        servicesRequested: (services, action) => {
            services.loading = true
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

        serviceFound: (services, action) => {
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
    servicesRequested,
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
            onStart: servicesRequested.type,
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

export const createService = (service, callback) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES,
            method: "post",
            data: service,
            onStart: servicesRequested.type,
            onSuccess: { actions: [serviceCreated.type] },
            callback
        })
    )
}

export const findService = (serviceId, callback) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + serviceId, //eslint-disable-line
            method: "get",
            onStart: servicesRequested.type,
            onSuccess: { actions: [serviceFound.type] },
            callback
        })
    )
}

export const updateService = (service, callback) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + service.id, //eslint-disable-line
            method: "put",
            data: service,
            onStart: servicesRequested.type,
            onSuccess: { actions: [serviceUpdated.type] },
            callback
        })
    )
}

export const deleteService = (serviceId, callback) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + serviceId, //eslint-disable-line
            method: "delete",
            data: serviceId,
            onStart: servicesRequested.type,
            onSuccess: { actions: [serviceDeleted.type] },
            callback
        })
    )
}
