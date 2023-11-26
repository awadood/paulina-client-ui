// ** Toolkit imports
import { configureStore } from '@reduxjs/toolkit'

// ** Reducers
import ApiMiddleware from 'src/store/ApiMiddleware'
import api from 'src/store/app/api'
import auth from 'src/store/app/auth'
import agenda from 'src/store/app/agenda'
import calendar from 'src/store/app/calendar'
import customers from 'src/store/app/customers'
import dateTypes from 'src/store/app/date-types'
import discounts from 'src/store/app/discounts'
import documentTypes from 'src/store/app/document-types'
import expenses from 'src/store/app/expenses'
import employees from 'src/store/app/employees'
import inventory from 'src/store/app/inventory'
import invoice from 'src/store/app/invoice'
import marketing from 'src/store/app/marketing'
import promotions from 'src/store/app/promotions'
import questionnaires from 'src/store/app/questionnaires'
import sales from 'src/store/app/sales'
import schedules from 'src/store/app/schedules'
import services from 'src/store/app/services'
import taxes from 'src/store/app/taxes'
import users from 'src/store/app/users'

export const store = configureStore({
    reducer: {
        api,
        auth,
        agenda,
        calendar,
        customers,
        dateTypes,
        discounts,
        documentTypes,
        expenses,
        employees,
        inventory,
        invoice,
        marketing,
        promotions,
        questionnaires,
        sales,
        schedules,
        services,
        taxes,
        users
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: false
        }).concat(ApiMiddleware)
})
