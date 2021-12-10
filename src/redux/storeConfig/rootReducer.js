// ** Redux Imports
import { combineReducers } from "redux"

// ** Reducers Imports
import layout from "../reducers/layout"
import navbar from "../reducers/navbar"
import auth from "../auth"
import api from "../api"
import businessHours from "../business-hours"
import customers from "../customers"
import dateTypes from "../date-types"
import discounts from "../discounts"
import documentTypes from "../document-types"
import expenses from "../expenses"
import inventory from "../inventory"
import marketing from "../marketing"
import promotions from "../promotions"
import questionnaires from "../questionnaires"
import services from "../services"
import setup from "../setup"
import users from "../users"
import toasts from "../toasts"

const rootReducer = combineReducers({
    navbar,
    layout,
    auth,
    api,
    businessHours,
    customers,
    dateTypes,
    discounts,
    documentTypes,
    expenses,
    inventory,
    marketing,
    promotions,
    questionnaires,
    services,
    setup,
    users,
    toasts
})

export default rootReducer
