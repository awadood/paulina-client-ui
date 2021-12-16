import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import {
    CURRENCY,
    FISCAL_YEAR_MONTH,
    MONTH_CLOSING_DATE,
    TIME_SLOT_LENGTH,
    TIME_ZONE,
    COLOR_CODE,
    SPAN_RATE_CC,
    SPAN_RATE_DC,
    GST_RATE,
    VAT_RATE
} from "./endpoints"

const setupSlice = createSlice({
    name: "setup",

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        expensesReceived: (expenses, action) => {
            expenses.data = action.payload.responseData
            expenses.lastFetch = Date.now()
        },

        expenseCreated: (expenses, action) => {
            expenses.data.splice(0, 0, action.payload.responseData)
        },

        expenseUpdated: (expenses, action) => {
            const index = expenses.data.findIndex((expense) => {
                return expense.id === action.payload.responseData.id
            })

            expenses.data[index] = { ...action.payload.responseData }
        },

        expenseDeleted: (expenses, action) => {
            const index = expenses.data.findIndex((expense) => {
                return expense.id === action.payload.requestPayload
            })

            expenses.data.splice(index, 1)
        }
    }
})

export default setupSlice.reducer

export const { expensesReceived, expenseCreated, expenseFound, expenseUpdated, expenseDeleted } = setupSlice.actions

//-- Action Creators

export const loadExpenses = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EXPENSES,
            onSuccess: { actions: [expensesReceived.type] },
            lastFetch: getState().expenses.lastFetch
        })
    )
}

export const createExpense = (expense, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EXPENSES,
            method: "post",
            data: expense,
            onSuccess: { actions: [expenseCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findExpense = (expenseId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EXPENSES + "/" + expenseId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateExpense = (expense, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EXPENSES + "/" + expense.id, //eslint-disable-line
            method: "put",
            data: expense,
            onSuccess: { actions: [expenseUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteExpense = (expenseId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EXPENSES + "/" + expenseId, //eslint-disable-line
            method: "delete",
            data: expenseId,
            onSuccess: { actions: [expenseDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
