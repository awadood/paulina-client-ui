// ** Redux Imports
import { combineReducers } from "redux"

// ** Reducers Imports
import authReducer from "../auth"
import navbar from "./navbar"
import layout from "./layout"

const rootReducer = combineReducers({
    authReducer,
    navbar,
    layout
})

export default rootReducer
