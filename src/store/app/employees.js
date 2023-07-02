import { createSlice } from '@reduxjs/toolkit'

import { apiCallBegan } from 'src/store/app/api'
import { EMPLOYEES } from 'src/store/endpoints'

const employeeSlice = createSlice({
    name: 'employees',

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
            const index = employees.data.findIndex(employee => {
                return employee.id === action.payload.responseData.id
            })

            employees.data[index] = { ...action.payload.responseData }
        },

        employeeDeleted: (employees, action) => {
            const index = employees.data.findIndex(employee => {
                return employee.id === action.payload.requestPayload
            })

            employees.data.splice(index, 1)
        }
    }
})

export default employeeSlice.reducer

export const { employeesReceived, employeeCreated, employeeFound, employeeUpdated, employeeDeleted } = employeeSlice.actions

//-- Action Creators

//TODO what to do with departments
export const loadDepartments = () => (dispatch, getState) => {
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

export const createEmployee = (employee, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EMPLOYEES,
            method: 'post',
            data: employee,
            onSuccess: { actions: [employeeCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findEmployee = (employeeId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${EMPLOYEES}/${employeeId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateEmployee = (employee, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${EMPLOYEES}/${employee.id}`,
            method: 'put',
            data: employee,
            onSuccess: { actions: [employeeUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteEmployee = (employeeId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${EMPLOYEES}/${employeeId}`,
            method: 'delete',
            data: employeeId,
            onSuccess: { actions: [employeeDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
