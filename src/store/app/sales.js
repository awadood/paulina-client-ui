import { createSlice } from '@reduxjs/toolkit'
import moment from 'moment'

import { apiCallBegan } from 'src/store/app/api'
import { BILLS, BILLS_OPEN, BILLS_CANCEL, BILLS_CANCELED, BILLS_RECENT } from 'src/store/endpoints'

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
        },

        billCanceled: (sales, action) => {
            sales.bills.canceled.data = [{ ...action.payload.responseData }, ...JSON.parse(JSON.stringify(sales.bills.canceled.data))]
            const openBills = JSON.parse(JSON.stringify(sales.bills.open.data))
            const index = openBills.findIndex(bill => bill.id === action.payload.responseData.id)
            if (index >= 0) {
                openBills.splice(index, 1) //remove from open bills
                sales.bills.open.data = [...openBills]
            }
        }
    }
})

export default SalesSlice.reducer

export const { canceledBillsReceived, closedBillsReceived, openBillsReceived, billCanceled } = SalesSlice.actions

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

export const createBill = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS}`,
            method: 'post',
            data: payload,
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const cancelBill = (payload, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS_CANCEL}/${payload.id}`,
            method: 'post',
            data: { reason: payload.reason },
            onSuccess: { actions: [billCanceled.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findBill = (billId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS}/${billId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
