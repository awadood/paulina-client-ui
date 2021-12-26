// ** Redux Imports
import { combineReducers } from "redux"

// ** Reducers Imports
import layout from "../reducers/layout"
import navbar from "../reducers/navbar"
import auth from "../auth"
import api from "../api"
import customers from "../customers"
import dateTypes from "../date-types"
import discounts from "../discounts"
import documentTypes from "../document-types"
import expenses from "../expenses"
import employees from "../employees"
import inventory from "../inventory"
import marketing from "../marketing"
import promotions from "../promotions"
import questionnaires from "../questionnaires"
import schedules from "../schedules"
import services from "../services"
import users from "../users"
import toasts from "../toasts"

const rootReducer = combineReducers({
    navbar,
    layout,
    auth,
    api,
    customers,
    dateTypes,
    discounts,
    documentTypes,
    employees,
    expenses,
    inventory,
    marketing,
    promotions,
    questionnaires,
    schedules,
    services,
    users,
    toasts
})

export default rootReducer
