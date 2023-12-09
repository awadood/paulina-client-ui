import { createSlice } from '@reduxjs/toolkit'
import moment from 'moment'

import { apiCallBegan } from 'src/store/app/api'
import { BILLS, BILLS_OPEN, BILLS_CANCELED, BILLS_RECENT } from 'src/store/endpoints'

const SalesSlice = createSlice({
    name: 'sales',

    initialState: {
        bills: {
            data: [],
            canceled: {
                data: [],
                lastFetch: null
            },
            closed: {
                data: [],
                lastFetch: null
            },
            open: {
                data: [],
                lastFetch: null
            },
            lastFetch: null
        }
    },

    reducers: {
        canceledBillsReceived: (sales, action) => {
            sales.bills.canceled.data = action.payload.responseData
            sales.bills.canceled.lastFetch = Date.now()
        },

        closedBillsReceived: (sales, action) => {
            sales.bills.closed.data = action.payload.responseData
            sales.bills.closed.lastFetch = Date.now()
        },

        openBillsReceived: (sales, action) => {
            sales.bills.open.data = action.payload.responseData
            sales.bills.open.lastFetch = Date.now()
        }
    }
})

export default SalesSlice.reducer

export const { canceledBillsReceived, closedBillsReceived, openBillsReceived } = SalesSlice.actions

/*
|--------------------------------------------------------------------------
| Action Creators - load, create, find, update, delete bills
|--------------------------------------------------------------------------
*/

export const loadBills = (isClosed, successHandler, errorHandler) => (dispatch, getState) => {
    const action = isClosed ? closedBillsReceived : isClosed === false ? openBillsReceived : canceledBillsReceived
    const url = isClosed ? BILLS_RECENT : isClosed === false ? BILLS_OPEN : BILLS_CANCELED
    dispatch(
        apiCallBegan({
            url,
            onSuccess: { actions: [action.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
