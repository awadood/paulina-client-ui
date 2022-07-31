import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { DISCOUNTS } from "./endpoints"

const discountSlice = createSlice({
    name: "discounts",

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        discountsReceived: (discounts, action) => {
            discounts.data = action.payload.responseData
            discounts.lastFetch = Date.now()
        },

        discountCreated: (discounts, action) => {
            discounts.data.splice(0, 0, action.payload.responseData)
        },

        discountUpdated: (discounts, action) => {
            const index = discounts.data.findIndex((discount) => {
                return discount.id === action.payload.responseData.id
            })

            discounts.data[index] = { ...action.payload.responseData }
        },

        discountDeleted: (discounts, action) => {
            const index = discounts.data.findIndex((discount) => {
                return discount.id === action.payload.requestPayload
            })

            discounts.data.splice(index, 1)
        }
    }
})

export default discountSlice.reducer

export const { discountsReceived, discountCreated, discountFound, discountUpdated, discountDeleted } = discountSlice.actions

//-- Action Creators

export const loadDiscounts = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: DISCOUNTS,
            onSuccess: { actions: [discountsReceived.type] },
            lastFetch: getState().discounts.lastFetch
        })
    )
}

export const createDiscount = (discount, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DISCOUNTS,
            method: "post",
            data: discount,
            onSuccess: { actions: [discountCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findDiscount = (discountId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DISCOUNTS + "/" + discountId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateDiscount = (discount, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DISCOUNTS + "/" + discount.id, //eslint-disable-line
            method: "put",
            data: discount,
            onSuccess: { actions: [discountUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteDiscount = (discountId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DISCOUNTS + "/" + discountId, //eslint-disable-line
            method: "delete",
            data: discountId,
            onSuccess: { actions: [discountDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
