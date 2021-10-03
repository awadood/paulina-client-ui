// ** UseJWT import to get config
import useJwt from "@src/auth/jwt/useJwt"

const APT_CREATED = "appointmentCreated"

// **  Initial State
const initialState = {
    userData: {}
}

// -- ACTIONS

export const appointmentCreated = (userData) => {
    return {
        type: USER_LOGGED_IN,
        data: userData
    }
}

// -- Reducers

const calendarReducer = (state = initialState, action) => {
    switch (action.type) {
        case APT_CREATED:
            return {
                ...state,
                userData: action.data,
                [action.config.storageTokenKeyName]: action[action.config.storageTokenKeyName],
                [action.config.storageRefreshTokenKeyName]: action[action.config.storageRefreshTokenKeyName]
            }
        default:
            return state
    }
}

export default calendarReducer
