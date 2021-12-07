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

        loadingGroupsStarted: (services, action) => {
            services.loading = true
        },

        loadingGroupsCompleted: (services, action) => {
            services.loading = false
        },

        serviceGroupsReceived: (services, action) => {
            services.groups.data = action.payload.responseData
            services.groups.lastFetch = Date.now()
        },

        serviceGroupCreated: (services, action) => {
            services.groups.data.splice(0, 0, action.payload.responseData)
        },

        serviceGroupUpdated: (services, action) => {
            const index = services.groups.data.findIndex((serviceGroup) => {
                return serviceGroup.id === action.payload.responseData.id
            })

            services.groups.data[index] = { ...action.payload.responseData }
            services.groups.loading = false
        },

        serviceGroupDeleted: (services, action) => {
            const index = services.groups.data.findIndex((serviceGroup) => {
                return serviceGroup.id === action.payload.requestPayload
            })

            services.groups.data.splice(index, 1)
            services.groups.loading = false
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
    loadingGroupsStarted,
    loadingGroupsCompleted,
    serviceGroupsReceived,
    serviceGroupCreated,
    serviceGroupUpdated,
    serviceGroupDeleted
} = serviceSlice.actions

//-- Action Creators

export const loadServices = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICES,
            onStart: loadingStarted.type,
            onSuccess: { actions: [servicesReceived.type, loadingCompleted.type] },
            lastFetch: getState().services.lastFetch
        })
    )
}

export const loadServiceGroups = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS,
            onStart: loadingGroupsStarted.type,
            onSuccess: { actions: [serviceGroupsReceived.type, loadingGroupsCompleted.type] },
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

export const createServiceGroup = (serviceGroup, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS,
            method: "post",
            data: serviceGroup,
            onStart: loadingGroupsStarted.type,
            onSuccess: { actions: [serviceGroupCreated.type, loadingGroupsCompleted.type], callback: successHandler },
            onError: { actions: [loadingGroupsCompleted.type], callback: errorHandler }
        })
    )
}

export const updateServiceGroup = (serviceGroup, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS + "/" + serviceGroup.id, //eslint-disable-line
            method: "put",
            data: serviceGroup,
            onStart: loadingGroupsStarted.type,
            onSuccess: { actions: [serviceGroupUpdated.type], callback: successHandler },
            onError: { actions: [loadingGroupsCompleted.type], callback: errorHandler }
        })
    )
}

export const deleteServiceGroup = (serviceGroupId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS + "/" + serviceGroupId, //eslint-disable-line
            method: "delete",
            data: serviceGroupId,
            onStart: loadingGroupsStarted.type,
            onSuccess: { actions: [serviceGroupDeleted.type], callback: successHandler },
            onError: { actions: [loadingGroupsCompleted.type], callback: errorHandler }
        })
    )
}
