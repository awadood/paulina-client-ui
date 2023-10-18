import { createSlice } from '@reduxjs/toolkit'

import { apiCallBegan } from 'src/store/app/api'
import {
    LOGIN,
    LOGOUT,
    USER_PROFILE,
    USER_CONFIG,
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
    TAXES,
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

        configUpdated: (auth, action) => {
            auth.user.config = { ...auth.user.config, ...action.payload.responseData }
        },

        configReceived: (auth, action) => {
            auth.user.config = { ...action.payload.responseData, lastFetch: Date.now() }
        },

        departmentsReceived: (auth, action) => {
            auth.user.departments = action.payload.responseData
        },

        designationsReceived: (auth, action) => {
            auth.user.designations = action.payload.responseData
        },

        taxesReceived: (auth, action) => {
            auth.user.taxes = action.payload.responseData.taxes
        }
    }
})

export default authSlice.reducer

export const { userLoggedIn, userLoggedOut, configUpdated, configReceived, departmentsReceived, designationsReceived, taxesReceived } =
    authSlice.actions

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

export const loadUserConfig = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: USER_CONFIG,
            onSuccess: { actions: [configReceived.type], callback: successHandler },
            onError: { callback: errorHandler },
            lastFetch: getState().services.lastFetch
        })
    )
}

export const loadDepartments = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: DEPARTMENTS,
            onSuccess: { actions: [departmentsReceived.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadDesignations = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: DESIGNATIONS,
            onSuccess: { actions: [designationsReceived.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadTaxes = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: TAXES,
            onSuccess: { actions: [taxesReceived.type], callback: successHandler },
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
    const endpoints = {
        time_slot_length: TIME_SLOT_LENGTH,
        credit_card_rate: CREDIT_CARD_RATE,
        debit_card_rate: DEBIT_CARD_RATE,
        gst_rate: GST_RATE,
        vat_rate: VAT_RATE,
        month_closing_date: MONTH_CLOSING_DATE,
        fiscal_year_start_month: FISCAL_YEAR_START_MONTH,
        currency: CURRENCY,
        time_zone: TIME_ZONE,
        color_code: COLOR_CODE
    }
    dispatch(
        apiCallBegan({
            url: endpoints[code],
            method: 'post',
            data: { config_code: code, config_value: value },
            onSuccess: { actions: [configUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
