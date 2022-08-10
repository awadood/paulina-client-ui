import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { USERS, USER_ROLES } from "./endpoints"

const userSlice = createSlice({
    name: "users",

    initialState: {
        data: [],
        roles: {
            data: [],
            lastFetch: null
        },
        lastFetch: null
    },

    reducers: {
        usersReceived: (users, action) => {
            users.data = action.payload.responseData
            users.lastFetch = Date.now()
        },

        userCreated: (users, action) => {
            users.data.splice(0, 0, action.payload.responseData)
        },

        userUpdated: (users, action) => {
            const index = users.data.findIndex((user) => {
                return user.id === action.payload.responseData.id
            })

            users.data[index] = { ...action.payload.responseData }
        },

        userDeleted: (users, action) => {
            const index = users.data.findIndex((user) => {
                return user.id === action.payload.requestPayload
            })

            users.data.splice(index, 1)
        },

        rolesReceived: (users, action) => {
            users.roles.data = action.payload.responseData
            users.roles.lastFetch = Date.now()
        },

        roleCreated: (users, action) => {
            users.roles.data.splice(0, 0, action.payload.responseData)
        },

        roleUpdated: (users, action) => {
            const index = users.roles.data.findIndex((role) => {
                return role.id === action.payload.responseData.id
            })

            users.roles.data[index] = { ...action.payload.responseData }
        },

        roleDeleted: (users, action) => {
            const index = users.roles.data.findIndex((role) => {
                return role.id === action.payload.requestPayload
            })

            users.roles.data.splice(index, 1)
        }
    }
})

export default userSlice.reducer

export const { usersReceived, userCreated, userFound, userUpdated, userDeleted, rolesReceived, roleCreated, roleUpdated, roleDeleted } =
    userSlice.actions

//-- Action Creators

export const loadUsers = (successHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: USERS,
            onSuccess: { actions: [usersReceived.type], callback: successHandler },
            lastFetch: getState().users.lastFetch
        })
    )
}

export const createUser = (user, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: USERS + "/" + user.employee_id + "/" + user.role_id, //eslint-disable-line
            method: "post",
            data: user,
            onSuccess: { actions: [userCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findUser = (userId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: USERS + "/" + userId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateUser = (user, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: USERS + "/" + user.id, //eslint-disable-line
            method: "put",
            data: user,
            onSuccess: { actions: [userUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteUser = (userId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: USERS + "/" + userId, //eslint-disable-line
            method: "delete",
            data: userId,
            onSuccess: { actions: [userDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const loadRoles = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: USER_ROLES,
            onSuccess: { actions: [rolesReceived.type] },
            lastFetch: getState().users.roles.lastFetch
        })
    )
}

export const createRole = (role, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: USER_ROLES,
            method: "post",
            data: role,
            onSuccess: { actions: [roleCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateRole = (role, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: USER_ROLES + "/" + role.id, //eslint-disable-line
            method: "put",
            data: role,
            onSuccess: { actions: [roleUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteRole = (roleId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: USER_ROLES + "/" + roleId, //eslint-disable-line
            method: "delete",
            data: roleId,
            onSuccess: { actions: [roleDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
