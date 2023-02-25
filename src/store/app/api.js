import { createSlice } from '@reduxjs/toolkit'

const apiSlice = createSlice({
    name: 'api',

    initialState: {
        loading: false
    },

    reducers: {
        apiCallBegan: (api /*, action*/) => {
            api.loading = true
        },

        apiCallSuccess: (api /*, action*/) => {
            api.loading = false
        },

        apiCallFailed: (api /*, action*/) => {
            api.loading = false
        }
    }
})

export default apiSlice.reducer

export const { apiCallBegan, apiCallSuccess, apiCallFailed } = apiSlice.actions
