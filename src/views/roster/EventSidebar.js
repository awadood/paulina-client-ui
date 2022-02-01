// ** React Imports
import { useEffect, useState, Fragment } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import Flatpickr from "react-flatpickr"
import { Editor } from "react-draft-wysiwyg"
import { X, Star, Trash } from "react-feather"
import { EditorState, ContentState } from "draft-js"
import { Link } from "react-router-dom"
import AsyncCreatableSelect from "react-select/async-creatable"
import moment from "moment"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, CustomInput, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap"

// ** Source Import
import NumberInput from "@components/number-input"
import { createToast } from "@store/toasts"
import { CUSTOMERS_SEARCH, SERVICES_SEARCH } from "@store/endpoints"
import { loadEmployees } from "@store/employees"
import { loadServices, loadServiceGroups } from "@store/services"
import { loadCustomerGroups } from "@store/customers"
import { createExpense, updateExpense } from "@store/expenses"
import Api from "@src/utility/Api"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"
import { isObjEmpty, selectThemeColors, getCurrency } from "@utils"

// ** Styles Imports
import "@styles/react/libs/editor/editor.scss"
import "@styles/react/libs/react-select/_react-select.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"

yup.setLocale(MESSAGES)

const invalid = "form-control is-invalid flatpickr-input"
const valid = "form-control flatpickr-input"

//{ formModal, setFormModal, createToast, appointment, appointments, createAppointment, updateAppointment, setSearchValue } = props
const EventSidebar = (props) => {
    // ** Props
    //const { formModal, setFormModal, createToast, appointment, appointments, createAppointment, updateAppointment} = props
    const [customerInfoNeeded, setCustomerInfoNeeded] = useState()
    const intl = useIntl()

    const handleCreateOrUpdateExpense = ({ payload, response }) => {
        let messageId = "msg_created"
        if (props.selectedEvent) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
        props.setFormModal(!props.formModal)
        props.setSearchValue("")
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.selectedEvent,

        validationSchema: yup.object().shape({
            //customer_name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            start_time: yup.date().required(),
            end_time: yup.date().required()
        }),
        // validate: (values) => {
        //     const errors = {}
        //     const selectors = [...SELECTORS, "DEFAULT"]
        //     const validationObject = {
        //         title: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
        //         selector: yup.string().oneOf(selectors).required()
        //     }
        //     if (values.selector === "DAY") {
        //         validationObject.day_name = yup.string().oneOf(DAYS).required()
        //     }
        //     if (values.selector === "DATE" || values.selector === "HOLIDAY") {
        //         validationObject.effective = yup.array().min(2)
        //     }
        //     if (values.selector !== "HOLIDAY") {
        //         validationObject.work_hours_0 = yup.object().shape({
        //             start_time: yup.date().required(),
        //             end_time: yup.date().required()
        //         })
        //         if (values.work_hours_1.start_time || values.work_hours_1.end_time) {
        //             validationObject.work_hours_1 = yup.object().shape({
        //                 start_time: yup.date().required(),
        //                 end_time: yup.date().required()
        //             })
        //         }
        //         if (values.work_hours_2.start_time || values.work_hours_2.end_time) {
        //             validationObject.work_hours_2 = yup.object().shape({
        //                 start_time: yup.date().required(),
        //                 end_time: yup.date().required()
        //             })
        //         }
        //     }
        //     const schema = yup.object(validationObject)
        //     try {
        //         schema.validateSync(values, { abortEarly: false })
        //     } catch (err) {
        //         err.inner.forEach((er) => {
        //             errors[er.path] = er.message
        //         })
        //     }
        //     return errors
        // },
        onSubmit: (values, { setErrors, resetForm }) => {
            console.log(values)
            // const handleValidationErrors = ({ payload, error }) => {
            //     if (error.code === 422) setErrors(error.data.errors)
            // }

            // if (!props.selectedEvent.id) {
            //     //props.updateExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            //     console.log("adding")
            //     props.addEvent(values)
            // } else {
            //     //props.createExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            //     console.log("editing")
            //     props.editEvent(values)
            // }
        }
    })

    // ** Function to run when sidebar opens
    // const handleSidebarOpened = () => {
    //     const { selectedTask } = store
    //     if (!isObjEmpty(selectedTask)) {
    //         setTitle(selectedTask.title)
    //         setCompleted(selectedTask.isCompleted)
    //         setImportant(selectedTask.isImportant)
    //         setAssignee([
    //             {
    //                 value: selectedTask.assignee.fullName,
    //                 label: selectedTask.assignee.fullName,
    //                 img: selectedTask.assignee.avatar
    //             }
    //         ])
    //         setDueDate(selectedTask.dueDate)
    //         if (typeof selectedTask.description === "string") {
    //             setDesc(EditorState.createWithContent(ContentState.createFromText(selectedTask.description)))
    //         } else {
    //             const obj = selectedTask.description._immutable.currentContent.blockMap
    //             const property = Object.keys(obj).map((val, key) => val)

    //             setDesc(EditorState.createWithContent(ContentState.createFromText(obj[property].text)))
    //         }

    //         if (selectedTask.tags.length) {
    //             const tags = []
    //             selectedTask.tags.map((tag) => {
    //                 tags.push({ value: tag, label: capitalize(tag) })
    //             })
    //             setTags(tags)
    //         }
    //     }
    // }

    // ** Function to run when sidebar closes
    // const handleSidebarClosed = () => {
    //     setTags([])
    //     setDesc("")
    //     setTitle("")
    //     setAssignee({ value: "pheobe", label: "Pheobe Buffay", img: img1 })
    //     setCompleted(false)
    //     setImportant(false)
    //     setDueDate(new Date())
    //     dispatch(selectTask({}))
    // }

    const handleCustomerSelected = (customer) => {
        console.log(customer)
        if (!customer) return

        formik.setFieldValue("customer_id", customer.__isNew__ ? "" : customer.value || "")
        formik.setFieldValue("contact_number", customer.__isNew__ ? "" : customer.contact_number || "")
        formik.setFieldValue("customer_name", customer.__isNew__ ? "" : customer.name || "")

        if (customer.__isNew__) return

        formik.setFieldValue("conditions", customer.conditions || "")
        formik.setFieldValue("profession", customer.profession || "")
        formik.setFieldValue("dob", customer.dob || "")
        formik.setFieldValue("email", customer.email || "")
        formik.setFieldValue("customer_group_id", customer.group_id || "")
        formik.setFieldValue("customer_group_name", customer.group_name || "")
        formik.setFieldValue("customer_notes", customer.notes || "")

        console.log(formik.errors)
    }

    const customerOptions = async (input) => {
        const rejected = Promise.reject("No Customer Found")
        if (input.length > 3) {
            return Api.get(CUSTOMERS_SEARCH, { contact_number: input }).then(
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
                (error) => rejected
            )
        } else {
            return rejected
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

    return (
        <Modal isOpen={props.formModal} contentClassName="p-0" modalClassName="modal-slide-in sidebar-todo-modal" backdrop="static">
            <Form className="todo-modal" onSubmit={formik.handleSubmit}>
                <ModalHeader>{"Appointment / Walk-in"}</ModalHeader>
                <ModalBody className="flex-grow-1 pb-sm-0 pb-3 pt-1">
                    <FormGroup>
                        <CustomInput
                            inline
                            type="checkbox"
                            id="walked_in"
                            label={intl.formatMessage({ id: "lb_r_walked_in" })}
                            checked={formik.values.walked_in}
                            onChange={(e) => formik.setFieldValue("walked_in", e.target.checked)}
                        />
                    </FormGroup>
                    <FormGroup>
                        <CustomInput
                            type="checkbox"
                            id="employee_preferred"
                            label={intl.formatMessage({ id: "lb_r_employee_preferred" })}
                            checked={formik.values.employee_preferred}
                            onChange={(e) => formik.setFieldValue("employee_preferred", e.target.checked)}
                        />
                    </FormGroup>
                    <FormGroup>
                        <Label for="customer_id">
                            <FormattedMessage id="lb_r_customer" /> <span className="text-danger">*</span>
                        </Label>
                        <AsyncCreatableSelect
                            id="customer_id"
                            className="react-select"
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            loadOptions={customerOptions}
                            isClearable={true}
                            onChange={(customer) => handleCustomerSelected(customer)}
                        />
                    </FormGroup>

                    {formik.values.amount_receivable && (
                        <p className="text-primary">
                            <FormattedMessage id="lb_r_amount_receivable" /> {getCurrency()}4500.
                        </p>
                    )}

                    {formik.values.amount_payable && (
                        <p className="text-primary">
                            <FormattedMessage id="lb_r_amount_payable" /> {getCurrency()}4500.
                        </p>
                    )}

                    {formik.values.customer_notes && (
                        <FormGroup>
                            <Label for="customer_notes">
                                <FormattedMessage id="lb_r_customer_notes" />
                            </Label>
                            <Input
                                id="customer_notes"
                                placeholder={intl.formatMessage({ id: "ph_r_customer_notes" })}
                                className={formik.errors && formik.errors.customer_notes && "is-invalid"}
                                {...formik.getFieldProps("customer_notes")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.customer_notes}</FormFeedback>
                        </FormGroup>
                    )}

                    <FormGroup>
                        <Label for="customer_group_id">
                            <FormattedMessage id="lb_r_customer_group" /> <span className="text-danger">*</span>
                        </Label>
                        <Select
                            id="customer_group_id"
                            className="react-select"
                            classNamePrefix="select"
                            value={customerGroupOptions.find((option) => option.value === formik.values.customer_group_id)}
                            options={customerGroupOptions}
                            isClearable={false}
                            onChange={(option) => {
                                formik.setFieldValue("customer_group_id", option.value || "")
                            }}
                        />
                    </FormGroup>

                    {!formik.values.customer_id && (
                        <FormGroup>
                            <Input
                                id="customer_name"
                                placeholder={intl.formatMessage({ id: "ph_r_customer_name" })}
                                className={formik.errors && formik.errors.customer_name && "is-invalid"}
                                {...formik.getFieldProps("customer_name")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.customer_name}</FormFeedback>
                        </FormGroup>
                    )}

                    {!formik.values.customer_id && (
                        <FormGroup>
                            <Input
                                id="email"
                                placeholder={intl.formatMessage({ id: "ph_r_email" })}
                                className={formik.errors && formik.errors.email && "is-invalid"}
                                {...formik.getFieldProps("email")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.email}</FormFeedback>
                        </FormGroup>
                    )}
                    <Row>
                        <Col sm={6}>
                            {!formik.values.profession && (
                                <FormGroup>
                                    <Input
                                        id="profession"
                                        placeholder={intl.formatMessage({ id: "ph_r_profession" })}
                                        className={formik.errors && formik.errors.profession && "is-invalid"}
                                        {...formik.getFieldProps("profession")}
                                    />
                                    <FormFeedback>{formik.errors && formik.errors.profession}</FormFeedback>
                                </FormGroup>
                            )}
                        </Col>
                        <Col sm={6}>
                            {!formik.values.dob && (
                                <FormGroup>
                                    <Flatpickr
                                        id="dob"
                                        placeholder={intl.formatMessage({ id: "lb_r_dob" })}
                                        value={formik.values.dob ? formik.values.dob : ""}
                                        options={{ dateFormat: "Y-m-d", altFormat: "F j" }}
                                        onChange={(dob) => dob && formik.setFieldValue("dob", dob)}
                                        className={formik.errors && formik.errors.dob ? invalid : valid}
                                    />
                                    <FormFeedback>{formik.errors && formik.errors.dob}</FormFeedback>
                                </FormGroup>
                            )}
                        </Col>
                    </Row>

                    {formik.values.conditions && (
                        <FormGroup>
                            <Label for="conditions">
                                <FormattedMessage id="lb_r_conditions" />
                            </Label>
                            <Input
                                id="conditions"
                                type="textarea"
                                placeholder={intl.formatMessage({ id: "ph_r_conditions" })}
                                className={formik.errors && formik.errors.conditions && "is-invalid"}
                                {...formik.getFieldProps("conditions")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.conditions}</FormFeedback>
                        </FormGroup>
                    )}

                    <FormGroup>
                        <div className="d-flex justify-content-between">
                            <div>
                                <Label for="service_id">
                                    <FormattedMessage id="lb_r_service" /> <span className="text-danger">*</span>
                                </Label>
                            </div>
                            <div>
                                <Link to="#" className="col-form-label-sm">
                                    <FormattedMessage id="lb_r_new_service" />
                                </Link>
                            </div>
                        </div>

                        <Select
                            id="service_id"
                            className="react-select"
                            classNamePrefix="select"
                            value={serviceOptions.find((option) => option.value === formik.values.service_id)}
                            options={serviceOptions}
                            isClearable={false}
                            onChange={(option) => {
                                formik.setFieldValue("service_id", option.value || "")
                            }}
                        />
                    </FormGroup>
                    <Row>
                        <Col sm={6}>
                            <FormGroup>
                                <Label className="form-label" for="start_time">
                                    <FormattedMessage id="lb_r_start_time" /> <span className="text-danger">*</span>
                                </Label>
                                <Flatpickr
                                    id="start_time"
                                    value={formik.values.start_time ? formik.values.start_time : ""}
                                    options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                    onChange={(time) => time && formik.setFieldValue("start_time", time)}
                                    className="booking"
                                    className={formik.errors && formik.errors.start_time ? invalid : `${valid} booking`}
                                />
                                <FormFeedback>{formik.errors && formik.errors.start_time}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col sm={6}>
                            {/* <FormGroup>
                                <Label className="form-label" for="end_time">
                                    <FormattedMessage id="lb_r_end_time" /> <span className="text-danger">*</span>
                                </Label>
                                <Flatpickr
                                    id="end_time"
                                    value={formik.values.end_time ? formik.values.end_time : ""}
                                    options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                    onChange={(time) => time && formik.setFieldValue("end_time", time)}
                                    className={formik.errors && formik.errors.end_time ? invalid : valid}
                                />
                                <FormFeedback>{formik.errors && formik.errors.end_time}</FormFeedback>
                            </FormGroup> */}
                            <FormGroup>
                                <Label className="form-label" for="duration">
                                    <FormattedMessage id="lb_r_duration" /> <span className="text-danger">*</span>
                                </Label>
                                <NumberInput id="reserved_duration" className="w-100" min={5} step={5} value={formik.values.reserved_duration} />
                            </FormGroup>
                        </Col>
                        <Col sm={6}></Col>
                    </Row>

                    <FormGroup className="my-1">
                        {/* <Button.Ripple color="primary" type="submit" disabled={props.api.loading}>
                            {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                            <FormattedMessage id="btn_save" />
                        </Button.Ripple> */}
                        <Button.Ripple color="primary" type="submit">
                            <FormattedMessage id="btn_save" />
                        </Button.Ripple>
                        <Button.Ripple color="primary" className="ml-1" onClick={() => props.setFormModal(false)} outline>
                            <FormattedMessage id="btn_cancel" />
                        </Button.Ripple>
                    </FormGroup>
                </ModalBody>
            </Form>
        </Modal>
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
    loadEmployees: () => dispatch(loadEmployees()),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(EventSidebar)
