// ** React Imports
import { useEffect } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useFormik } from "formik"
import Flatpickr from "react-flatpickr"
import { Link } from "react-router-dom"
import AsyncSelectCreatable from "react-select/async-creatable"
import moment from "moment"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { X } from "react-feather"
import { Button, Col, Form, FormFeedback, Input, Label, Modal, ModalBody, Row } from "reactstrap"

// ** Source Import
//import NumberInput from "@components/number-input"
import { CUSTOMERS_SEARCH } from "@store/endpoints"
import { loadEmployees } from "@store/employees"
import { loadServices } from "@store/services"
import { loadCustomerGroups } from "@store/customers"
import httpClient from "@src/utility/Api"
import { MESSAGES } from "@src/utility/validation"
import { ROUTE_SYSTEM_SERVICES } from "@src/router/routes/Modules"
import { getCurrency } from "@utils"

// ** Styles Imports
import "@styles/react/libs/editor/editor.scss"
import "@styles/react/libs/react-select/_react-select.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"

yup.setLocale(MESSAGES)

const invalid = "form-control is-invalid"
const valid = "form-control"

const EventSidebar = (props) => {
    // ** Props
    //const { formModal, setFormModal, createToast, appointment, appointments, createAppointment, updateAppointment} = props
    // const [customerInfoNeeded, setCustomerInfoNeeded] = useState()
    const { t } = useTranslation()

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.selectedEvent,

        validationSchema: yup.object().shape({
            //customer_name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            start_time: yup.date().required(),
            end_time: yup.date().required()
        }),
        onSubmit: (values /*, { setErrors, resetForm }*/) => {
            console.log(values)
            // const handleValidationErrors = ({ payload, error }) => {
            //     if (error.status === 422) setErrors(error.data.errors)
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
    const handleSidebarOpened = () => {
        console.log(props)
        // const { selectedTask } = store
        // if (!isObjEmpty(selectedTask)) {
        //     setTitle(selectedTask.title)
        //     setCompleted(selectedTask.isCompleted)
        //     setImportant(selectedTask.isImportant)
        //     setAssignee([
        //         {
        //             value: selectedTask.assignee.fullName,
        //             label: selectedTask.assignee.fullName,
        //             img: selectedTask.assignee.avatar
        //         }
        //     ])
        //     setDueDate(selectedTask.dueDate)
        //     if (typeof selectedTask.description === "string") {
        //         setDesc(EditorState.createWithContent(ContentState.createFromText(selectedTask.description)))
        //     } else {
        //         const obj = selectedTask.description._immutable.currentContent.blockMap
        //         const property = Object.keys(obj).map((val, key) => val)
        //         setDesc(EditorState.createWithContent(ContentState.createFromText(obj[property].text)))
        //     }
        //     if (selectedTask.tags.length) {
        //         const tags = []
        //         selectedTask.tags.map((tag) => {
        //             tags.push({ value: tag, label: capitalize(tag) })
        //         })
        //         setTags(tags)
        //     }
        // }
    }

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
        <Modal
            isOpen={props.formModal}
            contentClassName="p-0"
            modalClassName="modal-slide-in sidebar-todo-modal"
            backdrop="static"
            onOpened={handleSidebarOpened}
        >
            <div className="modal-header d-flex align-items-center justify-content-between mb-1">
                <h5 className="modal-title">{"Appointment / Walk-in"}</h5>
                <Button color="flat-none" className="p-0" onClick={() => props.setFormModal(!props.formModal)}>
                    <X className="fw-normal mt-25" size={16} />
                </Button>
            </div>
            <ModalBody className="flex-grow-1 pb-sm-0 pb-3">
                <Form onSubmit={formik.handleSubmit}>
                    <div className="mb-2 form-check form-check-inline">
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
                    <div className="mb-2 form-check form-check-inline">
                        <Input
                            id="employee_preferred"
                            type="checkbox"
                            checked={formik.values.employee_preferred}
                            onChange={(e) => formik.setFieldValue("employee_preferred", e.target.checked)}
                        />
                        <Label for="employee_preferred" className="form-check-label">
                            {t("lb_r_employee_preferred")}
                        </Label>
                    </div>
                    <div className="mb-2">
                        <Label for="customer_id">
                            <Trans i18nKey="lb_r_customer" /> <span className="text-danger">*</span>
                        </Label>
                        <AsyncSelectCreatable
                            id="customer_id"
                            className="react-select"
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            loadOptions={customerOptions}
                            isClearable={true}
                            onChange={(customer) => handleCustomerSelected(customer)}
                        />
                    </div>

                    {formik.values.amount_receivable && (
                        <p className="text-primary">
                            <Trans i18nKey="lb_r_amount_receivable" /> {getCurrency()}4500.
                        </p>
                    )}

                    {formik.values.amount_payable && (
                        <p className="text-primary">
                            <Trans i18nKey="lb_r_amount_payable" /> {getCurrency()}4500.
                        </p>
                    )}

                    {formik.values.customer_notes && (
                        <div className="mb-2">
                            <Label for="customer_notes">
                                <Trans i18nKey="lb_r_customer_notes" />
                            </Label>
                            <Input
                                id="customer_notes"
                                placeholder={t("ph_r_customer_notes")}
                                className={formik.errors && formik.errors.customer_notes && "is-invalid"}
                                {...formik.getFieldProps("customer_notes")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.customer_notes}</FormFeedback>
                        </div>
                    )}

                    <div className="mb-2">
                        <Label for="customer_group_id">
                            <Trans i18nKey="lb_r_customer_group" /> <span className="text-danger">*</span>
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
                    </div>

                    {!formik.values.customer_id && (
                        <div className="mb-2">
                            <Input
                                id="customer_name"
                                placeholder={t("ph_r_customer_name")}
                                className={formik.errors && formik.errors.customer_name && "is-invalid"}
                                {...formik.getFieldProps("customer_name")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.customer_name}</FormFeedback>
                        </div>
                    )}

                    {!formik.values.customer_id && (
                        <div className="mb-2">
                            <Input
                                id="email"
                                placeholder={t("ph_r_email")}
                                className={formik.errors && formik.errors.email && "is-invalid"}
                                {...formik.getFieldProps("email")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.email}</FormFeedback>
                        </div>
                    )}
                    <Row>
                        <Col sm={6}>
                            {!formik.values.profession && (
                                <div className="mb-2">
                                    <Input
                                        id="profession"
                                        placeholder={t("ph_r_profession")}
                                        className={formik.errors && formik.errors.profession && "is-invalid"}
                                        {...formik.getFieldProps("profession")}
                                    />
                                    <FormFeedback>{formik.errors && formik.errors.profession}</FormFeedback>
                                </div>
                            )}
                        </Col>
                        <Col sm={6}>
                            {!formik.values.dob && (
                                <div className="mb-2">
                                    <Flatpickr
                                        id="dob"
                                        placeholder={t("lb_r_dob")}
                                        value={formik.values.dob ? formik.values.dob : ""}
                                        options={{ altInput: true, altFormat: "F j", dateFormat: "Y-m-d" }}
                                        onChange={(dob) => dob && formik.setFieldValue("dob", dob)}
                                        className={formik.errors && formik.errors.dob ? invalid : valid}
                                    />
                                    <FormFeedback>{formik.errors && formik.errors.dob}</FormFeedback>
                                </div>
                            )}
                        </Col>
                    </Row>

                    {formik.values.conditions && (
                        <div className="mb-2">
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
                    )}

                    <div className="mb-2">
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
                            className="react-select"
                            classNamePrefix="select"
                            value={serviceOptions.find((option) => option.value === formik.values.service_id)}
                            options={serviceOptions}
                            isClearable={false}
                            onChange={(option) => {
                                formik.setFieldValue("service_id", option.value || "")
                            }}
                        />
                    </div>
                    <Row>
                        <Col sm={6}>
                            <div className="mb-2">
                                <Label className="form-label" for="start_time">
                                    <Trans i18nKey="lb_r_start_time" /> <span className="text-danger">*</span>
                                </Label>
                                <Flatpickr
                                    id="start_time"
                                    value={formik.values.start_time ? formik.values.start_time : ""}
                                    options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                    onChange={(time) => time && formik.setFieldValue("start_time", time)}
                                    className={formik.errors && formik.errors.start_time ? `booking ${invalid}` : `${valid} booking`}
                                />
                                <FormFeedback>{formik.errors && formik.errors.start_time}</FormFeedback>
                            </div>
                        </Col>
                        <Col sm={6}>
                            {/* <div className="mb-2">
                                <Label className="form-label" for="end_time">
                                    <Trans i18nKey="lb_r_end_time" /> <span className="text-danger">*</span>
                                </Label>
                                <Flatpickr
                                    id="end_time"
                                    value={formik.values.end_time ? formik.values.end_time : ""}
                                    options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                    onChange={(time) => time && formik.setFieldValue("end_time", time)}
                                    className={formik.errors && formik.errors.end_time ? invalid : valid}
                                />
                                <FormFeedback>{formik.errors && formik.errors.end_time}</FormFeedback>
                            </div> */}
                            <div className="mb-2">
                                <Label className="form-label" for="duration">
                                    <Trans i18nKey="lb_r_duration" /> <span className="text-danger">*</span>
                                </Label>
                                <Input id="reserved_duration" className="w-100" min={5} step={5} value={formik.values.reserved_duration} />
                            </div>
                        </Col>
                        <Col sm={6}></Col>
                    </Row>

                    <div className="my-1">
                        {/* <Button color="primary" type="submit" disabled={props.api.loading}>
                            {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                            <Trans i18nKey="btn_save" />
                        </Button> */}
                        <Button color="primary" type="submit">
                            <Trans i18nKey="btn_save" />
                        </Button>
                        <Button color="primary" className="ml-1" onClick={() => props.setFormModal(false)} outline>
                            <Trans i18nKey="btn_cancel" />
                        </Button>
                    </div>
                </Form>
            </ModalBody>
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
    loadEmployees: () => dispatch(loadEmployees())
})

export default connect(mapStateToProps, mapDispatchToProps)(EventSidebar)
