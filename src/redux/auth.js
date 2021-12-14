import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { LOGIN, LOGOUT, USER_PROFILE } from "./endpoints"

const authSlice = createSlice({
    name: "auth",

    initialState: {
        user: {},
        lastFetch: null
    },

    reducers: {
        userLoggedIn: (auth, action) => {
            auth.user = action.payload.responseData.user
        },

        userLoggedOut: (auth, action) => {
            auth.user = {}
        }
    }
})

export default authSlice.reducer

export const { userLoggedIn, userLoggedOut } = authSlice.actions

//-- Action Creators

export const login = (credentials, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: LOGIN,
            method: "post",
            data: credentials,
            onSuccess: { actions: [userLoggedIn.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadProfile = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: USER_PROFILE,
            onSuccess: { actions: [userLoggedIn.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const logout = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: LOGOUT,
            method: "post",
            onSuccess: { actions: [userLoggedOut.type] },
            onError: { actions: [userLoggedOut.type] }
        })
    )
}
