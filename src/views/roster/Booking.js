// ** React Imports
import { useEffect, Fragment, useState } from "react"
import { connect } from "react-redux"
import InputNumber from "rc-input-number"
import Select from "react-select"
import { useFormik } from "formik"
import Flatpickr from "react-flatpickr"
import AsyncSelectCreatable from "react-select/async-creatable"
import moment from "moment"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { AlertCircle, Minus, Plus } from "react-feather"
import { PopoverBody, PopoverHeader, UncontrolledPopover } from "reactstrap"

// ** Source Imports

// ** Styles Imports

export default function BookingEvent({ event }) {
    return (
        <div className="custom-event" id="booking_event">
            <div className="event-title">{event.customer_name}</div>
            <div className="event-title">{event.service_name}</div>
        </div>
    )
}

export const blankBooking = {
    id: 0,
    agenda_date: "",
    employee_preferred: false,
    start_time: "",
    end_time: "",
    reserved_duration: 0,
    payment_status: "",
    employee_id: 0,
    employee_name: "",
    service_id: 0,
    service_name: "",
    booking_id: 0,
    walked_in: false,
    customer_id: 0,
    customer_name: "",
    contact_number: "",
    current_service_status: "",
    statuses: [
        {
            code: "SCHEDULED"
        }
    ]
}
