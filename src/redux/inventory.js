import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { INVENTORY, INVENTORY_GROUPS, INVENTORY_ITEMS } from "./endpoints"

const inventorySlice = createSlice({
    name: "inventory",

    initialState: {
        data: [],
        groups: {
            data: [],
            lastFetch: null
        },
        lastFetch: null
    },

    reducers: {
        productsReceived: (products, action) => {
            products.data = action.payload.responseData
            products.lastFetch = Date.now()
        },

        productCreated: (products, action) => {
            products.data.splice(0, 0, action.payload.responseData)
        },

        productUpdated: (products, action) => {
            const index = products.data.findIndex((product) => {
                return product.id === action.payload.responseData.id
            })

            products.data[index] = { ...action.payload.responseData }
        },

        productDeleted: (products, action) => {
            const index = products.data.findIndex((product) => {
                return product.id === action.payload.requestPayload
            })

            products.data.splice(index, 1)
        },

        productGroupsReceived: (products, action) => {
            products.groups.data = action.payload.responseData
            products.groups.lastFetch = Date.now()
        },

        productGroupCreated: (products, action) => {
            products.groups.data.splice(0, 0, action.payload.responseData)
        },

        productGroupUpdated: (products, action) => {
            const index = products.groups.data.findIndex((productGroup) => {
                return productGroup.id === action.payload.responseData.id
            })

            products.groups.data[index] = { ...action.payload.responseData }
        },

        productGroupDeleted: (products, action) => {
            const index = products.groups.data.findIndex((productGroup) => {
                return productGroup.id === action.payload.requestPayload
            })

            products.groups.data.splice(index, 1)
        },

        itemsAdded: (products, action) => {
            const index = products.data.findIndex((product) => {
                return product.id === action.payload.responseData.id
            })

            products.data[index].notify_stock_quantity = action.payload.notify_stock_quantity
            products.data[index].cost_price = action.payload.cost_price
            products.data[index].retail_price = action.payload.retail_price
            products.data[index].sales_commission = action.payload.sales_commission
            products.data[index].notes = action.payload.notes
        }
    }
})

export default inventorySlice.reducer

export const {
    productsReceived,
    productCreated,
    productFound,
    productUpdated,
    productDeleted,
    productGroupsReceived,
    productGroupCreated,
    productGroupUpdated,
    productGroupDeleted,
    itemsAdded
} = inventorySlice.actions

//-- Action Creators

export const loadProducts = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY,
            onSuccess: { actions: [productsReceived.type] },
            lastFetch: getState().inventory.lastFetch
        })
    )
}

export const createProduct = (product, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY,
            method: "post",
            data: product,
            onSuccess: { actions: [productCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findProduct = (productId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY + "/" + productId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateProduct = (product, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY + "/" + product.id, //eslint-disable-line
            method: "put",
            data: product,
            onSuccess: { actions: [productUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteProduct = (productId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY + "/" + productId, //eslint-disable-line
            method: "delete",
            data: productId,
            onSuccess: { actions: [productDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadProductGroups = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY_GROUPS,
            onSuccess: { actions: [productGroupsReceived.type] },
            lastFetch: getState().inventory.groups.lastFetch
        })
    )
}

export const createProductGroup = (productGroup, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY_GROUPS,
            method: "post",
            data: productGroup,
            onSuccess: { actions: [productGroupCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateProductGroup = (productGroup, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY_GROUPS + "/" + productGroup.id, //eslint-disable-line
            method: "put",
            data: productGroup,
            onSuccess: { actions: [productGroupUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteProductGroup = (productGroupId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY_GROUPS + "/" + productGroupId, //eslint-disable-line
            method: "delete",
            data: productGroupId,
            onSuccess: { actions: [productGroupDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const addItems = (productGroup, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: INVENTORY_ITEMS,
            method: "post",
            data: productGroup,
            onSuccess: { actions: [productGroupCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
