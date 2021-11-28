import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan, apiCallFailed } from "./action-creators"
import { CREATE_SERVICE, LIST_SERVICES, LIST_SERVICE_GROUPS } from "./endpoints"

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
            services.data = action.payload
            services.loading = false
            services.lastFetch = Date.now()
        },

        serviceCreated: (services, action) => {
            action.payload.serial = services.data.length + 1
            services.data.unshift(action.payload)
            services.loading = false
        },

        serviceGroupsRequested: (services, action) => {
            services.groups.loading = true
        },

        serviceGroupsReceived: (services, action) => {
            services.groups.data = action.payload
            services.groups.loading = false
            services.groups.lastFetch = Date.now()
        },

        serviceGroupCreated: (services, action) => {
            console.log(action)
            services.data.push(action.payload)
            services.loading = false
        },

        serviceGroupCreatedToDelete: (services, action) => {
            services.data.push(action.payload)
            services.loading = false
        }
    }
})

export default serviceSlice.reducer

export const {
    servicesRequested,
    servicesReceived,
    serviceCreated,
    serviceGroupsRequested,
    serviceGroupsReceived,
    serviceGroupCreated,
    serviceGroupCreatedToDelete
} = serviceSlice.actions

//-- Action Creators

export const loadServices = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: LIST_SERVICES,
            onStart: [servicesRequested.type],
            onSuccess: { actions: [servicesReceived.type] },
            lastFetch: getState().services.lastFetch
        })
    )
}

export const loadServiceGroups = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: LIST_SERVICE_GROUPS,
            onStart: serviceGroupsRequested.type,
            onSuccess: { actions: [serviceGroupsReceived.type] },
            lastFetch: getState().services.groups.lastFetch
        })
    )
}

export const createService = (service, callback) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: CREATE_SERVICE,
            method: "post",
            data: service,
            onStart: servicesRequested.type,
            onSuccess: { actions: [serviceCreated.type], toasts: [{ title: "Service has been created" }] },
            callback
        })
    )
}
