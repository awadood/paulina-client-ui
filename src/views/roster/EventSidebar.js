// ** React Imports
import { useEffect, Fragment, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import InputNumber from "rc-input-number"
import Select from "react-select"
import { useFormik } from "formik"
import Flatpickr from "react-flatpickr"
import { Link } from "react-router-dom"
import AsyncSelectCreatable from "react-select/async-creatable"
import moment from "moment"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Minus, Plus } from "react-feather"
import { Button, ButtonGroup, Col, Form, FormFeedback, Input, Label, Offcanvas, OffcanvasHeader, OffcanvasBody, Row } from "reactstrap"

// ** Source Import
import { SmallSpinner } from "@src/views/util/spinner"
import { CUSTOMERS_SEARCH } from "@store/endpoints"
import { loadEmployees } from "@store/employees"
import { loadServices } from "@store/services"
import { loadCustomerGroups } from "@store/customers"
import httpClient from "@src/utility/Api"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_SERVICES } from "@src/router/routes/Modules"
import { getCurrency, isObjEmpty } from "@utils"
import { blankAppointment, MODE_EDIT, MODE_NEW, MODE_SERVICE } from "./Appointment"

// ** Styles Imports
import "@styles/react/libs/editor/editor.scss"
import "@styles/react/libs/react-select/_react-select.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"

yup.setLocale(MESSAGES)

// ** Props { addEvent, api, customerGroups, editEvent, employees, formModal, loadCustomerGroups, loadEmployees, loadServices, selectedEvent, services, setFormModal }
const EventSidebar = (props) => {
    const { t } = useTranslation()
    const [existingCustomer, setExistingCustomer] = useState()

    const formik = useFormik({
        enableReinitialize: true,
        validateOnChange: false,
        validateOnBlur: false,
        initialValues: isObjEmpty(props.selectedEvent) ? blankAppointment : props.selectedEvent,

        validationSchema: yup.object().shape({
            customer_id: yup.number().positive("Required").required(),
            contact_number: yup.string().required().min(STR_MIN_LENGTH),
            customer_name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            start_time: yup.date().required(),
            end_time: yup.date().required(),
            service_id: yup.number().positive("Required").required()
        }),
        onSubmit: (values /*, { setErrors, resetForm }*/) => {
            const payload = { ...values }
            payload.end_time = moment(payload.start_time).add(payload.reserved_duration, "minutes").toDate()
            console.log(payload)
            if (payload.canvas_mode === MODE_NEW) {
                props.addEvent(payload)
            } else if (payload.canvas_mode === MODE_EDIT) {
                props.editEvent(payload)
            } else {
                //need to decide
            }
        }
    })

    const handleCustomerSelected = (customer) => {
        const updateCustomerInfo = (customerId, contactNumber, customerName, conditions) => {
            formik.setFieldValue("customer_id", customerId)
            formik.setFieldValue("contact_number", contactNumber)
            formik.setFieldValue("customer_name", customerName)
            formik.setFieldValue("conditions", conditions)
        }

        if (!customer) {
            updateCustomerInfo(0, "", "", "")
            return
        }

        updateCustomerInfo(
            customer.__isNew__ ? 0 : customer.value || 0,
            customer.__isNew__ ? customer.value : customer.contact_number || "",
            customer.__isNew__ ? "" : customer.name || "",
            customer.__isNew__ ? "" : customer.conditions || ""
        )
    }

    const customerOptions = async (input) => {
        const rejected = Promise.reject("No Customer Found")
        if (input.length > 3) {
            return httpClient.get(CUSTOMERS_SEARCH, { params: { contact_number: input } }).then(
                (response) => {
                    if (response.data.length > 0) {
                        const customers = []
                        response.data.forEach((customer) => {
                            customers.push({
                                value: customer.id,
                                label: customer.name + " (" + customer.contact_number + ")", //eslint-disable-line
                                name: customer.name,
                                contact_number: customer.contact_number,
                                can_make_appointment: customer.can_make_appointment,
                                conditions: customer.conditions,
                                profession: customer.profession,
                                dob: moment(customer.dob, "YYYY-MM-DD").toDate(),
                                email: customer.email,
                                notes: customer.notes,
                                group_id: customer.group_id,
                                group_name: customer.group_name
                            })
                        })
                        return Promise.resolve(customers)
                    }

                    return rejected
                },
                (error) => {
                    return rejected
                }
            )
        } else {
            return rejected
        }
    }

    const handleOffcanvasClosed = () => {
        setExistingCustomer(undefined)
    }

    const handleOffcanvasOpened = () => {
        const contactNumber = props?.selectedEvent?.contact_number
        if (contactNumber) {
            setExistingCustomer({ __isNew__: false, value: contactNumber, label: contactNumber })
        }
    }

    const serviceOptions = []
    props.services.data.map((service) => {
        serviceOptions.push({ value: service.id, label: service.name })
    })

    const customerGroupOptions = []
    props.customerGroups.data.map((group) => {
        customerGroupOptions.push({ value: group.id, label: group.name })
    })

    const employeeOptions = []
    props.employees.data.map((employee) => {
        employeeOptions.push({ value: employee.id, label: employee.calling_name })
    })

    useEffect(() => {
        props.loadEmployees()
        props.loadServices()
        props.loadCustomerGroups()
    }, [])

    const [cSelected, setCSelected] = useState([1])
    const [rSelected, setRSelected] = useState(1)

    const onCheckboxBtnClick = (selected) => {
        const index = cSelected.indexOf(selected)
        if (index < 0) {
            cSelected.push(selected)
        } else {
            cSelected.splice(index, 1)
        }
        setCSelected([...cSelected])
    }

    return (
        <Fragment>
            <Offcanvas backdrop={true} isOpen={props.formModal} onOpened={handleOffcanvasOpened} onClosed={handleOffcanvasClosed}>
                <OffcanvasHeader toggle={() => props.setFormModal(!props.formModal)}>{t("lb_appointment")}</OffcanvasHeader>
                <OffcanvasBody>
                    <Row>
                        <Col md="12" lg="12">
                            <ButtonGroup className="mb-1">
                                <Button color="danger" onClick={() => onCheckboxBtnClick(1)} active={cSelected.includes(1)}>
                                    Active
                                </Button>
                                <Button color="warning" onClick={() => onCheckboxBtnClick(2)} active={cSelected.includes(2)}>
                                    Checkbox
                                </Button>
                                <Button color="info" onClick={() => onCheckboxBtnClick(3)} active={cSelected.includes(3)}>
                                    One
                                </Button>
                            </ButtonGroup>
                            <p className="mb-1 mb-lg-0">Selected: {JSON.stringify(cSelected)}</p>
                        </Col>
                        <Col md="12" lg="12">
                            <ButtonGroup className="mb-1">
                                <Button color="danger" onClick={() => setRSelected(1)} active={rSelected === 1} outline>
                                    Active
                                </Button>
                                <Button color="warning" onClick={() => setRSelected(2)} active={rSelected === 2} outline>
                                    Radio
                                </Button>
                                <Button color="info" onClick={() => setRSelected(3)} active={rSelected === 3} outline>
                                    Radio
                                </Button>
                            </ButtonGroup>
                            <p>Selected: {rSelected}</p>
                        </Col>
                    </Row>
                    <Form onSubmit={formik.handleSubmit}>
                        <div className="mb-1 form-check form-check-inline">
                            <Input
                                id="walked_in"
                                type="checkbox"
                                checked={formik.values.walked_in}
                                onChange={(e) => formik.setFieldValue("walked_in", e.target.checked)}
                            />
                            <Label for="walked_in" className="form-check-label">
                                {t("lb_r_walked_in")}
                            </Label>
                        </div>
                        <div className="mb-1 form-check form-check-inline">
                            <Input
                                id="employee_preferred"
                                type="checkbox"
                                checked={formik.values.employee_preferred}
                                onChange={(e) => formik.setFieldValue("employee_preferred", e.target.checked)}
                            />
                            <Label for="employee_preferred" className="form-check-label">
                                <Trans i18nKey={"lb_r_employee_preferred"} />
                                <span className="fw-bolder">{formik.values.employee_name}</span>
                            </Label>
                        </div>
                        <div className="mb-1">
                            <Label for="customer_id">
                                <Trans i18nKey="lb_r_customer" /> <span className="text-danger">*</span>
                            </Label>
                            <AsyncSelectCreatable
                                id="customer_id"
                                className={`react-select ${formik.errors?.customer_id && "is-invalid"}`}
                                classNamePrefix="select"
                                loadOptions={customerOptions}
                                placeholder={"Type mobile number"}
                                value={existingCustomer}
                                isClearable={true}
                                onChange={(customer) => handleCustomerSelected(customer)}
                                cacheOptions
                                defaultOptions
                            />
                        </div>

                        {formik.values.amount_receivable && (
                            <p className="text-primary">
                                <span className="text-danger">**</span>{" "}
                                <Trans i18nKey="lb_r_amount_receivable" values={{ receivable: `${getCurrency()}4500` }} />
                            </p>
                        )}

                        {formik.values.amount_payable && (
                            <p className="text-primary">
                                <span className="text-danger">**</span>{" "}
                                <Trans i18nKey="lb_r_amount_payable" values={{ payable: `${getCurrency()}4500` }} />
                            </p>
                        )}

                        {formik.values.customer_notes && (
                            <p className="text-primary">
                                <span className="text-danger">**</span> {formik.values.customer_notes}
                            </p>
                        )}

                        <div className="mb-1">
                            <Label for="customer_name">
                                <Trans i18nKey="lb_r_customer_name" /> <span className="text-danger">*</span>
                            </Label>
                            <Input
                                id="customer_name"
                                placeholder={t("ph_r_customer_name")}
                                className={formik.errors && formik.errors.customer_name && "is-invalid"}
                                {...formik.getFieldProps("customer_name")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.customer_name}</FormFeedback>
                        </div>

                        <div className="mb-1">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <Label for="service_id">
                                        <Trans i18nKey="lb_r_service" /> <span className="text-danger">*</span>
                                    </Label>
                                </div>
                                <div>
                                    <Link to={`${ROUTE_SYSTEM_SERVICES}/0`} className="col-form-label-sm">
                                        <Trans i18nKey="lb_r_new_service" />
                                    </Link>
                                </div>
                            </div>

                            <Select
                                id="service_id"
                                className={`react-select ${formik.errors?.service_id && "is-invalid"}`}
                                classNamePrefix="select"
                                value={serviceOptions.find((option) => option.value === formik.values.service_id)}
                                options={serviceOptions}
                                isClearable={false}
                                onChange={(option) => {
                                    formik.setFieldValue("service_id", option.value || "")
                                }}
                            />
                            <FormFeedback>{formik.errors && formik.errors.service_id}</FormFeedback>
                        </div>

                        <div className="mb-1">
                            <Label for="conditions">
                                <Trans i18nKey="lb_r_conditions" />
                            </Label>
                            <Input
                                id="conditions"
                                type="textarea"
                                placeholder={t("ph_r_conditions")}
                                className={formik.errors && formik.errors.conditions && "is-invalid"}
                                {...formik.getFieldProps("conditions")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.conditions}</FormFeedback>
                        </div>
                        <Row className="mb-1 me-25">
                            <Col sm={6}>
                                <Label className="form-label" for="start_time">
                                    <Trans i18nKey="lb_r_start_time" /> <span className="text-danger">*</span>
                                </Label>
                                <Flatpickr
                                    id="start_time"
                                    className="form-control"
                                    value={formik.values.start_time ? formik.values.start_time : ""}
                                    options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                    onChange={(time) => time && formik.setFieldValue("start_time", time)}
                                />
                            </Col>
                            <Col sm={6}>
                                <Label className="form-label" for="duration">
                                    <Trans i18nKey="lb_r_duration" /> <span className="text-danger">*</span>
                                </Label>
                                <InputNumber
                                    id="reserved_duration"
                                    className="input-lg"
                                    formatter={() => `${formik.values.reserved_duration} min`}
                                    min={5}
                                    max={300}
                                    step={5}
                                    upHandler={<Plus />}
                                    downHandler={<Minus />}
                                    value={formik.values.reserved_duration}
                                    onChange={(value) => formik.setFieldValue("reserved_duration", value)}
                                />
                            </Col>
                        </Row>

                        <div className="mt-3 mb-5 text-center">
                            <hr />
                            <Button color="primary" type="submit" className="me-1" disabled={props.api.loading}>
                                {props.api.loading && <SmallSpinner />}
                                <Trans i18nKey="btn_save" />
                            </Button>
                            <Button color="primary" onClick={() => props.setFormModal(false)} outline>
                                <Trans i18nKey="btn_cancel" />
                            </Button>
                        </div>
                    </Form>
                </OffcanvasBody>
            </Offcanvas>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    services: state.services,
    customerGroups: state.customers.groups,
    employees: state.employees,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadServices: () => dispatch(loadServices()),
    loadCustomerGroups: () => dispatch(loadCustomerGroups()),
    loadEmployees: () => dispatch(loadEmployees())
})

export default connect(mapStateToProps, mapDispatchToProps)(EventSidebar)
