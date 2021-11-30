import { createSlice } from "@reduxjs/toolkit"

const toastSlice = createSlice({
    name: "toasts",

    initialState: [],

    reducers: {
        toastAdded: (toasts, action) => {
            toasts.push(action.payload)
        },

        toastRemoved: (toasts, action) => {
            return toasts.filter((toast) => toast.id !== action.payload.id)
        }
    }
})

export default toastSlice.reducer

export const { toastAdded, toastRemoved } = toastSlice.actions

//-- Action Creators

/*prettier-ignore */
export const createToast = ({ id, title, message, icon, color, type, options }) => (dispatch, getState) => {
/*prettier-ignore-end */

    dispatch(
        toastAdded({ id, title, message, icon, color, type, options })
    )
}

/*prettier-ignore */
export const removeToast = (id) => (dispatch, getState) => {
/*prettier-ignore-end */
    dispatch(toastRemoved({id}))
}
