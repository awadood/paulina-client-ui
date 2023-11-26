import { createSlice } from '@reduxjs/toolkit'
import moment from 'moment'

import { apiCallBegan } from 'src/store/app/api'
import { BILLS } from 'src/store/endpoints'

const SalesSlice = createSlice({
    name: 'sales',

    initialState: {
        bills: {
            data: [],
            lastFetch: null
        }
    },

    reducers: {
        billsReceived: (agenda, action) => {
            agenda.resources.data = action.payload.responseData
            agenda.resources.lastFetch = Date.now()
        },

        billCreated: (agenda, action) => {
            const agendaDate = action.payload.responseData.agenda_date
            const start = action.payload.responseData.start_time
            const end = action.payload.responseData.end_time
            agenda.bills.data.push({
                ...action.payload.responseData,
                start_time: moment(`${agendaDate} ${start}`, DATETIME_FORMAT).toDate(),
                end_time: moment(`${agendaDate} ${end}`, DATETIME_FORMAT).toDate()
            })
        },

        billUpdated: (agenda, action) => {
            const index = agenda.bills.data.findIndex(bill => {
                return bill.id === action.payload.responseData.id
            })

            const agendaDate = action.payload.responseData.agenda_date
            const start = action.payload.responseData.start_time
            const end = action.payload.responseData.end_time
            agenda.bills.data[index] = {
                ...action.payload.responseData,
                start_time: moment(`${agendaDate} ${start}`, DATETIME_FORMAT).toDate(),
                end_time: moment(`${agendaDate} ${end}`, DATETIME_FORMAT).toDate()
            }
        },

        billDeleted: (agenda, action) => {
            const index = agenda.bills.data.findIndex(bill => {
                return bill.id === action.payload.requestPayload
            })

            agenda.bills.data.splice(index, 1)
        }
    }
})

export default SalesSlice.reducer

export const { billsReceived, billCreated, billUpdated, billDeleted } = SalesSlice.actions

/*
|--------------------------------------------------------------------------
| Action Creators - load, create, find, update, delete bills
|--------------------------------------------------------------------------
*/

export const loadBills = (agendaDate, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: BILLS,
            data: { params: { agenda_date: agendaDate } },
            onSuccess: { actions: [billsReceived.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const createBill = (bill, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: BILLS,
            method: 'post',
            data: bill,
            onSuccess: { actions: [billCreated.type], callback: successHandler },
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

export const updateBill = (bill, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS}/${bill.id}`,
            method: 'put',
            data: bill,
            onSuccess: { actions: [billUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteBill = (billId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${BILLS}/${billId}`,
            method: 'delete',
            data: billId,
            onSuccess: { actions: [billDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
