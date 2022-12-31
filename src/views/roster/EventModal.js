// ** React Imports
import { Fragment, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import InputNumber from "rc-input-number"
import Select from "react-select"
import { useFormik } from "formik"
import Flatpickr from "react-flatpickr"
import AsyncSelectCreatable from "react-select/async-creatable"
import moment from "moment"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Minus, Plus } from "react-feather"
import { Alert, Button, Col, FormFeedback, Input, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Imports
import { colorPayment, statuses, paymentStatuses } from "./constants"
import BillModal from "./BillModal"
import CustomerModal from "./CustomerModal"
import ServiceModal from "./ServiceModal"
import RefundModal from "./RefundModal"
import httpClient from "@src/utility/Api"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { SmallSpinner } from "@src/views/util/spinner"
import { createEvent, updateEvent, updateBookingState } from "@store/agenda"
import { CUSTOMERS_SEARCH } from "@store/endpoints"
import { getCurrency } from "@utils"

// ** Styles Imports
import "@styles/react/libs/react-select/_react-select.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"

yup.setLocale(MESSAGES)

const EventModal = (props) => {
    const { formModal, setFormModal, selectedEvent, services, resources, api } = { ...props }
    const { t } = useTranslation()
    const [billModal, setBillModal] = useState(false)
    const [customerModal, setCustomerModal] = useState(false)
    const [serviceModal, setServiceModal] = useState(false)
    const [refundModal, setRefundModal] = useState(false)
    const [createBillClicked, setCreateBillClicked] = useState(false)
    const [selectedCustomer, setSelectedCustomer] = useState()
    const [selectedService, setSelectedService] = useState()
    const MySwal = withReactContent(Swal)

    const formik = useFormik({
        enableReinitialize: true,
        validateOnChange: false,
        validateOnBlur: false,
        initialValues: { ...selectedEvent },

        validationSchema: yup.object().shape({
            contact_number: yup.string().required().min(STR_MIN_LENGTH),
            customer_name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            start_time: yup.date().required(),
            service_id: yup.number().positive("Required").required()
        }),
        onSubmit: (values, { setErrors, setSubmitting }) => {
            const startTime = moment(Array.isArray(values.start_time) ? values.start_time[0] : values.start_time)
            const payload = {
                ...values,
                start_time: startTime.format("HH:mm:ss"),
                end_time: startTime.add(values.reserved_duration, "minutes").format("HH:mm:ss"),
                id: values.id || null,
                current_state: values.id ? values.current_state : null
            }

            const handleSubmittedForm = ({ response }) => {
                if (response) toast.success(t(`msg_${selectedEvent.id > 0 ? "upd" : "cre"}ated`))

                setFormModal(false)
                if (createBillClicked) {
                    setCreateBillClicked(false)
                    setBillModal(true)
                }
                setSubmitting(false)
            }

            if (
                selectedEvent.service_id === payload.service_id &&
                selectedEvent.reserved_duration === payload.reserved_duration &&
                moment(selectedEvent.start_time).format("HH:mm:ss") === payload.start_time &&
                selectedEvent.conditions === payload.conditions
            ) {
                handleSubmittedForm({ response: null })
            } else {
                const handleValidationErrors = ({ payload, error }) => error.status === 422 && setErrors(error.data.errors)
                const method = payload.id > 0 ? "updateEvent" : "createEvent"
                props[method](payload, handleSubmittedForm, handleValidationErrors)
            }
        }
    })

    const handleBookingStateChanged = (stateCode) => {
        formik.setFieldValue("current_state", stateCode)
        props.updateBookingState({ state_code: stateCode, id: formik.values.id })
    }

    const handleCustomerSelected = (customer) => {
        const updateCustomerInfo = (customerId, contactNumber, customerName, conditions) => {
            formik.setFieldValue("customer_id", customerId)
            formik.setFieldValue("contact_number", contactNumber)
            formik.setFieldValue("customer_name", customerName)
            formik.setFieldValue("conditions", conditions)
        }
        if (!customer || customer.__isNew__) {
            updateCustomerInfo(0, customer ? customer.value : "", "", "")
        } else {
            updateCustomerInfo(customer.value, customer.contact_number, customer.name, customer.conditions)
        }

        setSelectedCustomer(customer)
    }

    const handleServiceSelected = (serviceOption) => {
        setSelectedService(serviceOption)
        const service = services.find((service) => service.id === serviceOption.value)
        formik.setFieldValue("service_id", service?.id || "")
        formik.setFieldValue("reserved_duration", service?.duration)
        if (service) {
            const employee = resources.find((resource) => resource.id === formik.values.employee_id)
            const employeeService = employee.services.find((es) => es.id === service.id)
            if (!employeeService)
                return MySwal.fire({
                    icon: "warning",
                    text: t("msg_employee_service", { employee: formik.values.employee_name, service: service.name }),
                    customClass: {
                        confirmButton: "btn btn-primary"
                    },
                    buttonsStyling: false
                })
        }
    }

    const handleCustomerProfileUpdated = (customer) => {
        setSelectedCustomer({
            value: customer.id,
            label: `${customer.name} ( ${customer.contact_number} )`,
            name: customer.name,
            contact_number: customer.contact_number,
            conditions: customer.conditions,
            group_id: customer.group_id,
            __isNew__: false
        })
        setCustomerModal(false)
        formik.setFieldValue("customer_id", customer.id)
        formik.setFieldValue("customer_name", customer.name)
        formik.setFieldValue("conditions", customer.conditions)
        formik.setFieldValue("customer_notes", customer.notes)
    }

    const customerOptions = async (input) => {
        if (input.length > 3) {
            return httpClient.get(CUSTOMERS_SEARCH, { params: { contact_number: input } }).then(
                (response) => {
                    if (response.data.length > 0) {
                        const customers = []
                        response.data.forEach((customer) => {
                            customers.push({
                                value: customer.id,
                                label: `${customer.name} ( ${customer.contact_number} )`,
                                name: customer.name,
                                contact_number: customer.contact_number,
                                conditions: customer.conditions
                            })
                        })
                        return Promise.resolve(customers)
                    }

                    return Promise.reject(t("lb_r_customer_not_found"))
                },
                (error) => {
                    return Promise.reject(t("lb_r_customer_not_found"))
                }
            )
        } else {
            const existingCustomers = []
            const added = []
            props.events.forEach((event) => {
                if (!added.includes(event.customer_id)) {
                    existingCustomers.push({
                        value: event.customer_id,
                        label: `${event.customer_name} ( ${event.contact_number} )`,
                        name: event.customer_name,
                        contact_number: event.contact_number,
                        conditions: event.conditions
                    })
                    added.push(event.customer_id)
                }
            })
            return Promise.resolve(existingCustomers)
        }
    }

    const unsortedOptions = []
    services.map((service) => {
        unsortedOptions.push({ value: service.id, duration: service.duration, label: `${service.name} [ ${service.duration} min ]` })
    })
    const serviceOptions = unsortedOptions.sort((o1, o2) => o1.label.toLowerCase().localeCompare(o2.label.toLowerCase()))

    const onOpened = () => {
        if (selectedEvent.customer_id > 0) {
            setSelectedCustomer({
                value: selectedEvent.customer_id,
                label: `${selectedEvent.customer_name} ( ${selectedEvent.contact_number} )`,
                name: selectedEvent.customer_name,
                contact_number: selectedEvent.contact_number,
                conditions: selectedEvent.conditions,
                group_id: selectedEvent.customer_group_id,
                __isNew__: false
            })
        } else {
            setSelectedCustomer(null)
        }

        if (selectedEvent.service_id > 0) {
            const service = serviceOptions.find((option) => option.value === selectedEvent.service_id) || null
            setSelectedService({ ...service })
        } else {
            setSelectedService(null)
        }
    }

    return (
        <Fragment>
            <Modal isOpen={formModal} onOpened={onOpened} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered modal-lg">
                <ModalHeader className="bg-transparent" toggle={() => setFormModal(!formModal)}></ModalHeader>
                <ModalBody className="pb-5 px-sm-4 mx-50">
                    <h3 className="address-title text-center mb-3">
                        {`${formik.values.id === 0 ? t("lb_sch_new") : t("lb_sch_update")} ${t("lb_appointment", {
                            employee: formik.values.employee_name
                        })}`}
                    </h3>
                    <Row tag="form" className="gy-1 gx-2" onSubmit={formik.handleSubmit}>
                        {formik.values.id > 0 && (
                            <Col xs={12}>
                                <Row className="custom-options-checkable px-1">
                                    <Col lg={3} sm={6} className="mb-md-0 px-0">
                                        <Input
                                            type="radio"
                                            id={statuses.SCHEDULED}
                                            name="bookingState"
                                            value={statuses.SCHEDULED}
                                            className={`custom-option-item-check-${formik.values.current_state.toLowerCase()}`}
                                            checked={formik.values.current_state === statuses.SCHEDULED}
                                            disabled={formik.values.payment_status === paymentStatuses.REFUNDED}
                                            onChange={(e) => handleBookingStateChanged(e.target.value)}
                                        />
                                        <label className="custom-option-item px-1 py-50 zero-radius" htmlFor={statuses.SCHEDULED}>
                                            <span className="custom-option-item-title h6 fw-bolder mb-0">Scheduled</span>
                                        </label>
                                    </Col>
                                    {statuses.COMPLETED !== formik.values.current_state && (
                                        <Col lg={3} sm={6} className="mb-md-0 px-0">
                                            <Input
                                                type="radio"
                                                id={statuses.ONGOING}
                                                name="bookingState"
                                                value={statuses.ONGOING}
                                                className={`custom-option-item-check-${formik.values.current_state.toLowerCase()}`}
                                                checked={formik.values.current_state === statuses.ONGOING}
                                                disabled={formik.values.payment_status === paymentStatuses.REFUNDED}
                                                onChange={(e) => handleBookingStateChanged(e.target.value)}
                                            />
                                            <label className="custom-option-item px-1 py-50 zero-radius" htmlFor={statuses.ONGOING}>
                                                <span className="custom-option-item-title h6 fw-bolder mb-0">Ongoing</span>
                                            </label>
                                        </Col>
                                    )}
                                    {statuses.ONGOING !== formik.values.current_state && (
                                        <Col lg={3} sm={6} className="mb-md-0 px-0">
                                            <Input
                                                type="radio"
                                                id={statuses.NO_SHOW_UP}
                                                name="bookingState"
                                                value={statuses.NO_SHOW_UP}
                                                className={`custom-option-item-check-${formik.values.current_state.toLowerCase()}`}
                                                checked={formik.values.current_state === "NO_SHOW_UP"}
                                                disabled={formik.values.payment_status === paymentStatuses.REFUNDED}
                                                onChange={(e) => handleBookingStateChanged(e.target.value)}
                                            />
                                            <label className="custom-option-item px-1 py-50 zero-radius" htmlFor={statuses.NO_SHOW_UP}>
                                                <span className="custom-option-item-title h6 fw-bolder mb-0">No Show-up</span>
                                            </label>
                                        </Col>
                                    )}
                                    {![statuses.SCHEDULED, statuses.NO_SHOW_UP, statuses.CANCELED].includes(formik.values.current_state) && (
                                        <Col lg={3} sm={6} className="mb-md-0 px-0">
                                            <Input
                                                type="radio"
                                                id={statuses.COMPLETED}
                                                name="bookingState"
                                                value={statuses.COMPLETED}
                                                className={`custom-option-item-check-${formik.values.current_state.toLowerCase()}`}
                                                checked={formik.values.current_state === statuses.COMPLETED}
                                                disabled={formik.values.payment_status === paymentStatuses.REFUNDED}
                                                onChange={(e) => handleBookingStateChanged(e.target.value)}
                                            />
                                            <label className="custom-option-item px-1 py-50 zero-radius" htmlFor={statuses.COMPLETED}>
                                                <span className="custom-option-item-title h6 fw-bolder mb-0">Completed</span>
                                            </label>
                                        </Col>
                                    )}
                                    <Col lg={3} sm={6} className="mb-md-0 px-0">
                                        <Input
                                            type="radio"
                                            id={statuses.CANCELED}
                                            name="bookingState"
                                            value={statuses.CANCELED}
                                            className={`custom-option-item-check-${formik.values.current_state.toLowerCase()}`}
                                            checked={formik.values.current_state === statuses.CANCELED}
                                            disabled={formik.values.payment_status === paymentStatuses.REFUNDED}
                                            onChange={(e) => handleBookingStateChanged(e.target.value)}
                                        />
                                        <label className="custom-option-item px-1 py-50 zero-radius" htmlFor={statuses.CANCELED}>
                                            <span className="custom-option-item-title h6 fw-bolder mb-0">Canceled</span>
                                        </label>
                                    </Col>
                                </Row>
                            </Col>
                        )}
                        {formik.values.id > 0 && (
                            <Col xs={12}>
                                <Alert color={colorPayment[formik.values.payment_status] || "success"}>
                                    <div className="alert-body">
                                        <span>{t(`msg_${formik.values.payment_status.toLowerCase()}`)}</span>
                                    </div>
                                </Alert>
                            </Col>
                        )}
                        <Col lg={6} sm={12}>
                            <Input
                                id="walked_in"
                                type="checkbox"
                                checked={formik.values.walked_in}
                                onChange={(e) => formik.setFieldValue("walked_in", e.target.checked)}
                            />
                            <Label for="walked_in" className="form-check-label ms-50">
                                {t("lb_r_walked_in")}
                            </Label>
                        </Col>
                        <Col lg={6} sm={12}>
                            <Input
                                id="employee_preferred"
                                type="checkbox"
                                checked={formik.values.employee_preferred}
                                onChange={(e) => formik.setFieldValue("employee_preferred", e.target.checked)}
                            />
                            <Label for="employee_preferred" className="form-check-label ms-50">
                                <Trans i18nKey={"lb_r_employee_preferred"} />
                                <span className="fw-bolder">{formik.values.employee_name}</span>
                            </Label>
                        </Col>
                        <Col lg={6} sm={12}>
                            <Label for="customer_id">
                                <Trans i18nKey="lb_r_customer" /> <span className="text-danger">*</span>
                            </Label>
                            <AsyncSelectCreatable
                                id="customer_id"
                                className={`react-select ${formik.errors?.customer_id && "is-invalid"}`}
                                classNamePrefix="select"
                                loadOptions={customerOptions}
                                placeholder={"Type mobile number"}
                                value={selectedCustomer}
                                isClearable={true}
                                isDisabled={formik.values.id > 0}
                                onChange={(customer) => handleCustomerSelected(customer)}
                                cacheOptions
                                defaultOptions
                            />
                            <FormFeedback>{formik.errors && formik.errors.customer_id}</FormFeedback>
                        </Col>
                        <Col lg={6} sm={12}>
                            <div className="d-flex justify-content-between">
                                <div>
                                    <Label for="customer_name">
                                        <Trans i18nKey="lb_r_customer_name" /> <span className="text-danger">*</span>
                                    </Label>
                                </div>
                                <div>
                                    <Button onClick={() => setCustomerModal(true)} color="flat-primary" className="modal-btn">
                                        <Trans i18nKey="lb_r_customer_info" />
                                    </Button>
                                </div>
                            </div>

                            <Input
                                id="customer_name"
                                placeholder={t("ph_r_customer_name")}
                                className={formik.errors && formik.errors.customer_name && "is-invalid"}
                                disabled={formik.values.id > 0}
                                {...formik.getFieldProps("customer_name")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.customer_name}</FormFeedback>
                        </Col>
                        {formik.values.amount_receivable > 0 && (
                            <Col xs={12}>
                                <div className="text-primary">
                                    <span className="text-danger">**</span>{" "}
                                    <Trans i18nKey="lb_r_amount_receivable" values={{ receivable: `${getCurrency()}4500` }} />
                                </div>
                            </Col>
                        )}

                        {formik.values.amount_payable > 0 && (
                            <Col xs={12}>
                                <div className="text-primary">
                                    <span className="text-danger">**</span>{" "}
                                    <span>
                                        <Trans i18nKey="lb_r_amount_payable" values={{ payable: `${getCurrency()}4500` }} />
                                    </span>
                                </div>
                            </Col>
                        )}

                        {formik.values.customer_notes && (
                            <Col xs={12}>
                                <div className="text-primary">
                                    <span className="text-danger">**</span> {formik.values.customer_notes}
                                </div>
                            </Col>
                        )}
                        <Col xs={12}>
                            <div className="d-flex justify-content-between">
                                <div>
                                    <Label for="service_id">
                                        <Trans i18nKey="lb_r_service" /> <span className="text-danger">*</span>
                                    </Label>
                                </div>
                                <div>
                                    <Button onClick={() => setServiceModal(true)} color="flat-primary" className="modal-btn">
                                        <Trans i18nKey="lb_r_new_service" />
                                    </Button>
                                </div>
                            </div>

                            <Select
                                id="service_id"
                                className={`react-select ${formik.errors?.service_id && "is-invalid"}`}
                                classNamePrefix="select"
                                isDisabled={!(paymentStatuses.UNPAID === formik.values.payment_status)}
                                value={serviceOptions.find((option) => option.value === formik.values.service_id) || null}
                                options={serviceOptions}
                                isClearable={false}
                                onChange={(option) => handleServiceSelected(option)}
                            />
                            <FormFeedback>{formik.errors && formik.errors.service_id}</FormFeedback>
                        </Col>
                        <Col xs={12} md={6}>
                            <Label className="form-label" for="start_time">
                                <Trans i18nKey="lb_r_start_time" /> <span className="text-danger">*</span>
                            </Label>
                            <Flatpickr
                                id="start_time"
                                className="form-control"
                                disabled={paymentStatuses.REFUNDED === formik.values.payment_status}
                                value={formik.values.start_time ? formik.values.start_time : ""}
                                options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                onChange={(time) => time && formik.setFieldValue("start_time", time)}
                            />
                        </Col>
                        <Col xs={12} md={6}>
                            <Label className="form-label" for="duration">
                                <Trans i18nKey="lb_r_duration" />
                                <span className="text-danger">*</span>
                            </Label>
                            {formik.values.service_id > 0 && formik.values.reserved_duration !== selectedService?.duration && (
                                <span className="fw-bold font-small-2 text-warning ms-1 blink">
                                    <Trans i18nKey="lb_r_service_duration" />
                                </span>
                            )}
                            <InputNumber
                                id="reserved_duration"
                                className="input-lg"
                                formatter={() => `${formik.values.reserved_duration} min`}
                                min={5}
                                max={300}
                                step={5}
                                disabled={paymentStatuses.REFUNDED === formik.values.payment_status}
                                upHandler={<Plus />}
                                downHandler={<Minus />}
                                value={formik.values.reserved_duration}
                                onChange={(value) => formik.setFieldValue("reserved_duration", value)}
                            />
                        </Col>
                        <Col xs={12}>
                            <Label for="conditions">
                                <Trans i18nKey="lb_r_customer_conditions" />
                            </Label>
                            <Input
                                id="conditions"
                                type="textarea"
                                disabled={paymentStatuses.REFUNDED === formik.values.payment_status}
                                placeholder={t("ph_r_customer_conditions")}
                                className={formik.errors && formik.errors.conditions && "is-invalid"}
                                {...formik.getFieldProps("conditions")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.conditions}</FormFeedback>
                        </Col>
                        <Col className="text-center" xs={12}>
                            {paymentStatuses.REFUNDED !== formik.values.payment_status && (
                                <Button color="primary" type="submit" className="me-1 mt-2" disabled={api.loading}>
                                    {api.loading && <SmallSpinner />}
                                    <Trans i18nKey="btn_save" />
                                </Button>
                            )}
                            {paymentStatuses.UNPAID === formik.values.payment_status && (
                                <Button
                                    color="primary"
                                    type="submit"
                                    className="me-1 mt-2"
                                    disabled={formik.isSubmitting}
                                    onClick={() => setCreateBillClicked(true)}
                                >
                                    {formik.isSubmitting && <SmallSpinner />}
                                    <Trans i18nKey="btn_make_payment" />
                                </Button>
                            )}
                            {![paymentStatuses.REFUNDED, paymentStatuses.UNPAID].includes(formik.values.payment_status) && (
                                <Button color="primary" className="me-1 mt-2" onClick={() => setRefundModal(true)}>
                                    <Trans i18nKey="btn_refund" />
                                </Button>
                            )}
                            {paymentStatuses.UNPAID !== formik.values.payment_status && (
                                <Button color="primary" className="mt-2">
                                    <Trans i18nKey="btn_view_bill" />
                                </Button>
                            )}
                        </Col>
                    </Row>
                </ModalBody>
            </Modal>

            <ServiceModal setServiceModal={setServiceModal} serviceModal={serviceModal} />

            <CustomerModal
                callback={handleCustomerProfileUpdated}
                setCustomerModal={setCustomerModal}
                customerModal={customerModal}
                selectedEvent={selectedEvent}
                customer={{
                    id: formik.values.customer_id,
                    name: formik.values.customer_name,
                    contact_number: formik.values.contact_number,
                    conditions: formik.values.conditions,
                    notes: formik.values.customer_notes
                }}
            />

            <BillModal
                billModal={billModal}
                setBillModal={setBillModal}
                {...{
                    customerId: selectedCustomer?.value,
                    customerGroupId: selectedCustomer?.group_id,
                    agendaDate: selectedEvent.agenda_date
                }}
            />

            <RefundModal refundModal={refundModal} setRefundModal={setRefundModal} booking={selectedEvent} />
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    resources: state.agenda.resources.data,
    services: state.services.data,
    events: state.agenda.events.data,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createEvent: (payload, successHandler, errorHandler) => dispatch(createEvent(payload, successHandler, errorHandler)),
    updateEvent: (payload, successHandler, errorHandler) => dispatch(updateEvent(payload, successHandler, errorHandler)),
    updateBookingState: (payload) => dispatch(updateBookingState(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(EventModal)
