import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { SERVICES, SERVICE_GROUPS } from "./endpoints"

const serviceSlice = createSlice({
    name: "services",

    initialState: {
        data: [],
        groups: {
            data: [],
            lastFetch: null
        },
        lastFetch: null
    },

    reducers: {
        servicesReceived: (services, action) => {
            services.data = action.payload.responseData
            services.lastFetch = Date.now()
        },

        serviceCreated: (services, action) => {
            services.data.splice(0, 0, action.payload.responseData)
        },

        serviceUpdated: (services, action) => {
            const index = services.data.findIndex((service) => {
                return service.id === action.payload.responseData.id
            })

            services.data[index] = { ...action.payload.responseData }
        },

        serviceDeleted: (services, action) => {
            const index = services.data.findIndex((service) => {
                return service.id === action.payload.requestPayload
            })

            services.data.splice(index, 1)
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
        },

        serviceGroupDeleted: (services, action) => {
            const index = services.groups.data.findIndex((serviceGroup) => {
                return serviceGroup.id === action.payload.requestPayload
            })

            services.groups.data.splice(index, 1)
        }
    }
})

export default serviceSlice.reducer

export const {
    servicesReceived,
    serviceCreated,
    serviceFound,
    serviceUpdated,
    serviceDeleted,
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
            onSuccess: { actions: [servicesReceived.type] },
            lastFetch: getState().services.lastFetch
        })
    )
}

export const createService = (service, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SERVICES,
            method: "post",
            data: service,
            onSuccess: { actions: [serviceCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findService = (serviceId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + serviceId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateService = (service, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + service.id, //eslint-disable-line
            method: "put",
            data: service,
            onSuccess: { actions: [serviceUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteService = (serviceId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SERVICES + "/" + serviceId, //eslint-disable-line
            method: "delete",
            data: serviceId,
            onSuccess: { actions: [serviceDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadServiceGroups = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS,
            onSuccess: { actions: [serviceGroupsReceived.type] },
            lastFetch: getState().services.groups.lastFetch
        })
    )
}

export const createServiceGroup = (serviceGroup, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS,
            method: "post",
            data: serviceGroup,
            onSuccess: { actions: [serviceGroupCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateServiceGroup = (serviceGroup, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS + "/" + serviceGroup.id, //eslint-disable-line
            method: "put",
            data: serviceGroup,
            onSuccess: { actions: [serviceGroupUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteServiceGroup = (serviceGroupId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: SERVICE_GROUPS + "/" + serviceGroupId, //eslint-disable-line
            method: "delete",
            data: serviceGroupId,
            onSuccess: { actions: [serviceGroupDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
