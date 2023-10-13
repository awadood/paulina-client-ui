import { createSlice } from '@reduxjs/toolkit'

import { apiCallBegan } from 'src/store/app/api'
import { PROMOTIONS } from 'src/store/endpoints'

const promotionSlice = createSlice({
    name: 'promotions',

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        promotionsReceived: (promotions, action) => {
            promotions.data = action.payload.responseData
            promotions.lastFetch = Date.now()
        },

        promotionCreated: (promotions, action) => {
            promotions.data.splice(0, 0, action.payload.responseData)
        },

        promotionUpdated: (promotions, action) => {
            const index = promotions.data.findIndex(promotion => {
                return promotion.id === action.payload.responseData.id
            })

            promotions.data[index] = { ...action.payload.responseData }
        },

        promotionDeleted: (promotions, action) => {
            const index = promotions.data.findIndex(promotion => {
                return promotion.id === action.payload.requestPayload
            })

            promotions.data.splice(index, 1)
        }
    }
})

export default promotionSlice.reducer

export const { promotionsReceived, promotionCreated, promotionUpdated, promotionDeleted } = promotionSlice.actions

//-- Action Creators

export const loadPromotions = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: PROMOTIONS,
            onSuccess: { actions: [promotionsReceived.type] },
            lastFetch: getState().promotions.lastFetch
        })
    )
}

export const createPromotion = (promotion, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: PROMOTIONS,
            method: 'post',
            data: promotion,
            onSuccess: { actions: [promotionCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findPromotion = (promotionId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${PROMOTIONS}/${promotionId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updatePromotion = (promotion, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${PROMOTIONS}/${promotion.id}`,
            method: 'put',
            data: promotion,
            onSuccess: { actions: [promotionUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updatePromotionPatch = (promotion, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${PROMOTIONS}/${promotion.id}`,
            method: 'patch',
            data: promotion,
            onSuccess: { actions: [promotionUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deletePromotion = (promotionId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${PROMOTIONS}/${promotionId}`,
            method: 'delete',
            data: promotionId,
            onSuccess: { actions: [promotionDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
