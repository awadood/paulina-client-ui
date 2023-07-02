import { createSlice } from '@reduxjs/toolkit'

import { apiCallBegan } from 'src/store/app/api'
import {
    LOGIN,
    LOGOUT,
    USER_PROFILE,
    TIME_SLOT_LENGTH,
    CREDIT_CARD_RATE,
    DEBIT_CARD_RATE,
    GST_RATE,
    VAT_RATE,
    MONTH_CLOSING_DATE,
    FISCAL_YEAR_START_MONTH,
    CURRENCY,
    TIME_ZONE,
    COLOR_CODE,
    DEPARTMENTS,
    DESIGNATIONS
} from 'src/store/endpoints'

const authSlice = createSlice({
    name: 'auth',

    initialState: {
        user: {
            ability: [],
            permissions: [],
            client: {},
            config: {},
            data: {},
            departments: [],
            designations: [],
            taxes: []
        },
        lastFetch: null
    },

    reducers: {
        userLoggedIn: (auth, action) => {
            //TODO should use spread operator. update config object if a single config value is updated
            auth.user.ability = action.payload.responseData.ability
            auth.user.permissions = action.payload.responseData.permissions
            auth.user.client = action.payload.responseData.client
            auth.user.config = action.payload.responseData.config
            auth.user.taxes = action.payload.responseData.taxes
            auth.user.data = action.payload.responseData.user
            auth.user.lastFetch = Date.now()
        },

        userLoggedOut: auth => {
            auth.user = {}
        },

        departmentsRecieved: (auth, action) => {
            auth.user.departments = action.payload.responseData
        },

        designationsRecieved: (auth, action) => {
            auth.user.designations = action.payload.responseData
        },

        taxesRecieved: (auth, action) => {
            auth.user.taxes = action.payload.responseData.taxes
        }
    }
})

export default authSlice.reducer

export const { userLoggedIn, userLoggedOut, departmentsRecieved, designationsRecieved, taxesRecieved } = authSlice.actions

//-- Action Creators

export const login = (credentials, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: LOGIN,
            method: 'post',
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

export const loadDepartments = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: DEPARTMENTS,
            onSuccess: { actions: [departmentsRecieved.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadDesignations = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: DESIGNATIONS,
            onSuccess: { actions: [designationsRecieved.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadTaxes = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: TAXES,
            onSuccess: { actions: [taxesRecieved.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const logout = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: LOGOUT,
            method: 'post',
            onSuccess: { actions: [userLoggedOut.type] },
            onError: { actions: [userLoggedOut.type] }
        })
    )
}

export const updateCoreConfig = (code, value, successHandler, errorHandler) => (dispatch, getState) => {
    let endpoint = null
    if (code === 'time_slot_length') {
        endpoint = TIME_SLOT_LENGTH
    } else if (code === 'credit_card_rate') {
        endpoint = CREDIT_CARD_RATE
    } else if (code === 'debit_card_rate') {
        endpoint = DEBIT_CARD_RATE
    } else if (code === 'gst_rate') {
        endpoint = GST_RATE
    } else if (code === 'vat_rate') {
        endpoint = VAT_RATE
    } else if (code === 'month_closing_date') {
        endpoint = MONTH_CLOSING_DATE
    } else if (code === 'fiscal_year_start_month') {
        endpoint = FISCAL_YEAR_START_MONTH
    } else if (code === 'currency') {
        endpoint = CURRENCY
    } else if (code === 'time_zone') {
        endpoint = TIME_ZONE
    } else if (code === 'color_code') {
        endpoint = COLOR_CODE
    }
    dispatch(
        apiCallBegan({
            url: endpoint,
            method: 'post',
            data: { config_code: code, config_value: value },
            onSuccess: { actions: [], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
