// ** Toolkit imports
import { configureStore } from '@reduxjs/toolkit'

// ** Reducers
import chat from 'src/store/apps/chat'
import user from 'src/store/apps/user'
import email from 'src/store/apps/email'
import invoice from 'src/store/apps/invoice'
import calendar from 'src/store/apps/calendar'
import permissions from 'src/store/apps/permissions'

import ApiMiddleware from 'src/store/ApiMiddleware'
import api from 'src/store/app/api'
import auth from 'src/store/app/auth'
import agenda from 'src/store/app/agenda'
import customers from 'src/store/app/customers'
import dateTypes from 'src/store/app/date-types'
import discounts from 'src/store/app/discounts'
import documentTypes from 'src/store/app/document-types'
import expenses from 'src/store/app/expenses'
import employees from 'src/store/app/employees'
import inventory from 'src/store/app/inventory'
import marketing from 'src/store/app/marketing'
import promotions from 'src/store/app/promotions'
import questionnaires from 'src/store/app/questionnaires'
import schedules from 'src/store/app/schedules'
import services from 'src/store/app/services'
import users from 'src/store/app/users'

export const store = configureStore({
    reducer: {
        user,
        chat,
        email,
        invoice,
        calendar,
        permissions,
        api,
        auth,
        agenda,
        customers,
        dateTypes,
        discounts,
        documentTypes,
        expenses,
        employees,
        inventory,
        marketing,
        promotions,
        questionnaires,
        schedules,
        services,
        users
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: false
        }).concat(ApiMiddleware)
})
