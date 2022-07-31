// ** Reducers Imports
import navbar from "./navbar"
import layout from "./layout"
import todo from "@src/views/apps/todo/store"
import chat from "@src/views/apps/chat/store"
import user from "@src/views/apps/user/store"
import email from "@src/views/apps/email/store"
import kanban from "@src/views/apps/kanban/store"
import invoice from "@src/views/apps/invoice/store"
import calendar from "@src/views/apps/calendar/store"
import ecommerce from "@src/views/apps/ecommerce/store"
import dataTables from "@src/views/tables/data-tables/store"
import permissions from "@src/views/apps/roles-permissions/store"
import auth from "./auth"
import api from "./api"
import customers from "./customers"
import dateTypes from "./date-types"
import discounts from "./discounts"
import documentTypes from "./document-types"
import expenses from "./expenses"
import employees from "./employees"
import inventory from "./inventory"
import marketing from "./marketing"
import promotions from "./promotions"
import questionnaires from "./questionnaires"
import schedules from "./schedules"
import services from "./services"
import users from "./users"
import toasts from "./toasts"

const rootReducer = {
    todo,
    chat,
    email,
    user,
    kanban,
    navbar,
    layout,
    invoice,
    calendar,
    ecommerce,
    dataTables,
    permissions,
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
}

export default rootReducer
