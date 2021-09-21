// ** UseJWT import to get config
import useJwt from "@src/auth/jwt/useJwt"

const USER_LOGGED_IN = "userLoggedIn"
const USER_LOGGED_OUT = "userLoggedOut"

const config = useJwt.jwtConfig

// **  Initial State
const initialState = {
    userData: {}
}

// -- ACTIONS

export const userLoggedIn = (userData) => {
    return {
        type: USER_LOGGED_IN,
        data: userData,
        config
        //[config.storageTokenKeyName]: data[config.storageTokenKeyName],
        //[config.storageRefreshTokenKeyName]: data[config.storageRefreshTokenKeyName]
    }
}

export const userLoggedOut = () => {
    return {
        type: USER_LOGGED_OUT,
        [config.storageTokenKeyName]: null,
        [config.storageRefreshTokenKeyName]: null
    }
}

// -- Reducers

const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case USER_LOGGED_IN:
            return {
                ...state,
                userData: action.data,
                [action.config.storageTokenKeyName]:
                    action[action.config.storageTokenKeyName],
                [action.config.storageRefreshTokenKeyName]:
                    action[action.config.storageRefreshTokenKeyName]
            }
        case USER_LOGGED_OUT:
            const obj = { ...action }
            delete obj.type
            return { ...state, userData: {}, ...obj }
        default:
            return state
    }
}

export default authReducer
