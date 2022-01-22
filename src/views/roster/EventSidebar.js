// ** React Imports
import { useState, Fragment } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import Flatpickr from "react-flatpickr"
import { Editor } from "react-draft-wysiwyg"
import { X, Star, Trash } from "react-feather"
import { EditorState, ContentState } from "draft-js"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap"

// ** Source Import
import { createToast } from "@store/toasts"
import { createExpense, updateExpense } from "@store/expenses"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"
import { isObjEmpty, selectThemeColors } from "@utils"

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
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            description: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm }) => {
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (props.selectedEvent) {
                props.updateExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            } else {
                props.createExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            }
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

    return (
        <Modal
            isOpen={props.formModal}
            toggle={() => props.setFormModal(!props.formModal)}
            contentClassName="p-0"
            modalClassName="modal-slide-in sidebar-todo-modal"
        >
            <Form className="todo-modal" onSubmit={formik.handleSubmit}>
                <ModalHeader>{"Appointment / Walk-in"}</ModalHeader>
                <ModalBody className="flex-grow-1 pb-sm-0 pb-3">
                    <FormGroup className="mt-1">
                        <Label for="name">
                            <FormattedMessage id="lb_r_customer_name" /> <span className="text-danger">*</span>
                        </Label>
                        <Input
                            id="customer_name"
                            placeholder={intl.formatMessage({ id: "ph_r_customer_name" })}
                            className={formik.errors && formik.errors.customer_name && "is-invalid"}
                            {...formik.getFieldProps("customer_name")}
                        />
                        <FormFeedback>{formik.touched.customer_name && formik.errors.customer_name}</FormFeedback>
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
                                    className={formik.errors && formik.errors.start_time ? invalid : valid}
                                />
                                <FormFeedback>{formik.errors && formik.errors.start_time}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col sm={6}>
                            <FormGroup>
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
                            </FormGroup>
                        </Col>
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

export default EventSidebar
