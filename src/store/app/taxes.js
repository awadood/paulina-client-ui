import { createSlice } from '@reduxjs/toolkit'

import { apiCallBegan } from 'src/store/app/api'
import { TAX_CLASSES, TAXES } from 'src/store/endpoints'

const taxSlice = createSlice({
    name: 'taxes',

    initialState: {
        data: [],
        classes: {
            data: [],
            lastFetch: null
        },
        lastFetch: null
    },

    reducers: {
        taxesReceived: (taxes, action) => {
            taxes.data = action.payload.responseData
            taxes.lastFetch = Date.now()
        },

        taxCreated: (taxes, action) => {
            taxes.data.splice(0, 0, action.payload.responseData)
        },

        taxUpdated: (taxes, action) => {
            const index = taxes.data.findIndex(tax => {
                return tax.id === action.payload.responseData.id
            })

            taxes.data[index] = { ...action.payload.responseData }
        },

        taxDeleted: (taxes, action) => {
            const index = taxes.data.findIndex(tax => {
                return tax.id === action.payload.requestPayload
            })

            taxes.data.splice(index, 1)
        },

        taxClassesReceived: (taxes, action) => {
            taxes.classes.data = action.payload.responseData
            taxes.classes.lastFetch = Date.now()
        }
    }
})

export default taxSlice.reducer

export const { taxesReceived, taxCreated, taxFound, taxUpdated, taxDeleted, taxClassesReceived } = taxSlice.actions

//-- Action Creators

export const loadTaxes = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: TAXES,
            onSuccess: { actions: [taxesReceived.type], callback: successHandler },
            onError: { callback: errorHandler },
            lastFetch: getState().taxes.lastFetch
        })
    )
}

export const createTax = (tax, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: TAXES,
            method: 'post',
            data: tax,
            onSuccess: { actions: [taxCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findTax = (taxId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${TAXES}/${taxId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateTax = (tax, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${TAXES}/${tax.id}`,
            method: 'put',
            data: tax,
            onSuccess: { actions: [taxUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteTax = (taxId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${TAXES}/${taxId}`,
            method: 'delete',
            data: taxId,
            onSuccess: { actions: [taxDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadTaxClasses = (successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: TAX_CLASSES,
            onSuccess: { actions: [taxClassesReceived.type], callback: successHandler },
            onError: { callback: errorHandler },
            lastFetch: getState().taxes.classes.lastFetch
        })
    )
}
