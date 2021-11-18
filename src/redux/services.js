import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./paulinaActions"
import { LIST_SERVICE_GROUPS, LIST_SERVICES } from "../utility/endpoints"

const serviceSlice = createSlice({
    name: "services",

    initialState: {
        data: [],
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
        }
    }
})

export default serviceSlice.reducer

export const { servicesRequested, servicesReceived } = serviceSlice.actions

//-- Action Creators

export const loadServices = () => apiCallBegan({ url: LIST_SERVICES, onStart: servicesRequested.type, onSuccess: servicesReceived.type })
