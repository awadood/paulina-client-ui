// ** Redux Imports
import { combineReducers } from "redux"

// ** Reducers Imports
import layout from "../reducers/layout"
import navbar from "../reducers/navbar"
import auth from "../auth"
import services from "../services"

const rootReducer = combineReducers({
    navbar,
    layout,
    auth,
    services //make use of combineReducers here to put all the data in entities
})

export default rootReducer
