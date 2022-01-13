// ** React Imports
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, Spinner } from "reactstrap"

// ** Source Import
import { createToast } from "@store/toasts"
import { createExpense, updateExpense } from "@store/expenses"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, expense, expenses, createExpense, updateExpense, setSearchValue } = props
const ExpenseModalForm = (props) => {
    const intl = useIntl()
    let formikResetForm = null

    const handleCreateOrUpdateExpense = ({ payload, response }) => {
        let messageId = "msg_created"
        if (props.expense) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
        props.setFormModal(!props.formModal)
        props.setSearchValue("")
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.expense ? props.expense : { name: "", description: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            description: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, {setErrors, resetForm}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (props.expense) {
                props.updateExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            } else {
                props.createExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_active_continued" }) },
        { value: false, label: intl.formatMessage({ id: "lb_active_discontinued" }) }
    ]

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered">
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <FormGroup className="mt-1">
                        <Label for="name">
                            <FormattedMessage id="lb_title" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={intl.formatMessage({ id: "ph_e_name" })}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </FormGroup>

                    <FormGroup className="mt-1">
                        <Label for="description">
                            <FormattedMessage id="lb_e_description" />
                        </Label>
                        <Input
                            id="description"
                            type="textarea"
                            rows="3"
                            placeholder={intl.formatMessage({ id: "ph_e_description" })}
                            className={formik.errors && formik.errors.description && "is-invalid"}
                            {...formik.getFieldProps("description")}
                        />
                        {formik.touched.description && formik.errors.description ? (
                            <FormFeedback>{formik.errors.description}</FormFeedback>
                        ) : null}
                    </FormGroup>

                    {props.expense && (
                        <FormGroup>
                            <Label for="active">
                                <FormattedMessage id="lb_e_active" />
                            </Label>
                            <Select
                                id="active"
                                className="react-select"
                                classNamePrefix="select"
                                value={statusOptions.find((active) => active.value === formik.values.active)}
                                options={statusOptions}
                                isClearable={false}
                                onChange={(active) => {
                                    formik.setFieldValue("active", active.value)
                                }}
                            />
                        </FormGroup>
                    )}

                    <FormGroup>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button.Ripple color="primary" type="submit" disabled={props.api.loading}>
                                {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                <FormattedMessage id="btn_save" />
                            </Button.Ripple>
                        </Col>
                    </FormGroup>
                </ModalBody>
            </Form>
        </Modal>
    )
}

const mapStateToProps = (state) => ({
    expenses: state.expenses,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createExpense: (payload, successHandler, errorHandler) => dispatch(createExpense(payload, successHandler, errorHandler)),
    updateExpense: (payload, successHandler, errorHandler) => dispatch(updateExpense(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(ExpenseModalForm)
