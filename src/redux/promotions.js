import { createSlice } from "@reduxjs/toolkit"

// import { apiCallBegan } from "./api"
// import { DISCOUNTS } from "./endpoints"

const promotionSlice = createSlice({
    name: "promotions",

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        promotionsReceived: (promotions, action) => {
            promotions.data = action.payload.responseData
            promotions.lastFetch = Date.now()
        }
    }
})

export default promotionSlice.reducer

export const { promotionsReceived } = promotionSlice.actions

//-- Action Creators

export const loadPromotions = () => (/*dispatch , getState*/) => {}
