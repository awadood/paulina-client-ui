// ** Redux Imports
import { combineReducers } from "redux"

// ** Reducers Imports
import layout from "../reducers/layout"
import navbar from "../reducers/navbar"
import authReducer from "../auth"
import promotionReducer from "../promotion"

const rootReducer = combineReducers({
    navbar,
    layout,
    authReducer,
    promotionReducer
})

export default rootReducer
