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
        <Fragment>
            <div className="custom-event" id="booking_event">
                <div className="event-title">{event.customer_name}</div>
                <div className="event-title">{event.service_name}</div>
            </div>
            <UncontrolledPopover trigger="hover" placement="top" target="booking_event">
                <PopoverHeader>Hover Trigger</PopoverHeader>
                <PopoverBody>Add full details of the booking</PopoverBody>
            </UncontrolledPopover>
        </Fragment>
    )
}

export const blankBooking = {
    booking_id: 0,
    customer_id: 0,
    customer_name: "",
    contact_number: "",
    notes: "",
    service_id: 0,
    service_name: "service name",
    walked_in: false,
    employee_preferred: false,
    reserved_duration: 0,
    start_time: "",
    end_time: "",
    employee_id: 0,
    employee_name: "",
    appointment_service_id: 0,
    current_service_status: "",
    payment_status: ""
}
