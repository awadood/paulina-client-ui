import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { EMPLOYEES } from "./endpoints"

const employeeSlice = createSlice({
    name: "employees",

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        employeesReceived: (employees, action) => {
            employees.data = action.payload.responseData
            employees.lastFetch = Date.now()
        },

        employeeCreated: (employees, action) => {
            employees.data.splice(0, 0, action.payload.responseData)
        },

        employeeUpdated: (employees, action) => {
            const index = employees.data.findIndex((employee) => {
                return employee.id === action.payload.responseData.id
            })

            employees.data[index] = { ...action.payload.responseData }
        },

        employeeDeleted: (employees, action) => {
            const index = employees.data.findIndex((employee) => {
                return employee.id === action.payload.requestPayload
            })

            employees.data.splice(index, 1)
        }
    }
})

export default employeeSlice.reducer

export const { employeesReceived, employeeCreated, employeeFound, employeeUpdated, employeeDeleted } = employeeSlice.actions

//-- Action Creators

export const loadDepartments = () => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: EMPLOYEES,
            onSuccess: { actions: [employeesReceived.type] },
            lastFetch: getState().employees.lastFetch
        })
    )
}

export const loadEmployees = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EMPLOYEES,
            onSuccess: { actions: [employeesReceived.type] },
            lastFetch: getState().employees.lastFetch
        })
    )
}

export const createEmployee = (employee, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: EMPLOYEES,
            method: "post",
            data: employee,
            onSuccess: { actions: [employeeCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findEmployee = (employeeId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: EMPLOYEES + "/" + employeeId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateEmployee = (employee, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: EMPLOYEES + "/" + employee.id, //eslint-disable-line
            method: "put",
            data: employee,
            onSuccess: { actions: [employeeUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteEmployee = (employeeId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: EMPLOYEES + "/" + employeeId, //eslint-disable-line
            method: "delete",
            data: employeeId,
            onSuccess: { actions: [employeeDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
