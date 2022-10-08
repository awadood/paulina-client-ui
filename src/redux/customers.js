import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { CUSTOMERS, CUSTOMER_GROUPS } from "./endpoints"

const customerSlice = createSlice({
    name: "customers",

    initialState: {
        data: [],
        groups: {
            data: [],
            lastFetch: null
        },
        lastFetch: null
    },

    reducers: {
        customersReceived: (customers, action) => {
            customers.data = action.payload.responseData
            customers.lastFetch = Date.now()
        },

        customerCreated: (customers, action) => {
            customers.data.splice(0, 0, action.payload.responseData)
        },

        customerUpdated: (customers, action) => {
            const index = customers.data.findIndex((customer) => {
                return customer.id === action.payload.responseData.id
            })

            customers.data[index] = { ...action.payload.responseData }
        },

        customerDeleted: (customers, action) => {
            const index = customers.data.findIndex((customer) => {
                return customer.id === action.payload.requestPayload
            })

            customers.data.splice(index, 1)
        },

        customerGroupsReceived: (customers, action) => {
            customers.groups.data = action.payload.responseData
            customers.groups.lastFetch = Date.now()
        },

        customerGroupCreated: (customers, action) => {
            customers.groups.data.splice(0, 0, action.payload.responseData)
        },

        customerGroupUpdated: (customers, action) => {
            const index = customers.groups.data.findIndex((customerGroup) => {
                return customerGroup.id === action.payload.responseData.id
            })

            console.log("updated customer group")
            console.log(index)
            console.log(action)
            customers.groups.data[index] = { ...action.payload.responseData }
        },

        customerGroupDeleted: (customers, action) => {
            const index = customers.groups.data.findIndex((customerGroup) => {
                return customerGroup.id === action.payload.requestPayload
            })

            customers.groups.data.splice(index, 1)
        }
    }
})

export default customerSlice.reducer

export const {
    customersReceived,
    customerCreated,
    customerFound,
    customerUpdated,
    customerDeleted,
    customerGroupsReceived,
    customerGroupCreated,
    customerGroupUpdated,
    customerGroupDeleted
} = customerSlice.actions

//-- Action Creators

export const loadCustomers = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMERS,
            onSuccess: { actions: [customersReceived.type] },
            lastFetch: getState().customers.lastFetch
        })
    )
}

export const createCustomer = (customer, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMERS,
            method: "post",
            data: customer,
            onSuccess: { actions: [customerCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findCustomer = (customerId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMERS + "/" + customerId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateCustomer = (customer, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMERS + "/" + customer.id, //eslint-disable-line
            method: "put",
            data: customer,
            onSuccess: { actions: [customerUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteCustomer = (customerId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMERS + "/" + customerId, //eslint-disable-line
            method: "delete",
            data: customerId,
            onSuccess: { actions: [customerDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadCustomerGroups = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMER_GROUPS,
            onSuccess: { actions: [customerGroupsReceived.type] },
            lastFetch: getState().customers.groups.lastFetch
        })
    )
}

export const createCustomerGroup = (customerGroup, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMER_GROUPS,
            method: "post",
            data: customerGroup,
            onSuccess: { actions: [customerGroupCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateCustomerGroup = (customerGroup, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMER_GROUPS + "/" + customerGroup.id, //eslint-disable-line
            method: "put",
            data: customerGroup,
            onSuccess: { actions: [customerGroupUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteCustomerGroup = (customerGroupId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: CUSTOMER_GROUPS + "/" + customerGroupId, //eslint-disable-line
            method: "delete",
            data: customerGroupId,
            onSuccess: { actions: [customerGroupDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
