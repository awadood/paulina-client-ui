// ** Redux Imports
import { combineReducers } from "redux"

// ** Reducers Imports
import layout from "../reducers/layout"
import navbar from "../reducers/navbar"
import auth from "../auth"
//import promotions from "../promotions"
import services from "../services"
import toasts from "../toasts"

const rootReducer = combineReducers({
    navbar,
    layout,
    auth,
    //promotions,
    services,
    toasts
})

export default rootReducer
