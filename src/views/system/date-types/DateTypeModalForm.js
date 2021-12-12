// ** React Imports
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, Spinner } from "reactstrap"

// ** Source Import
import { createToast } from "@store/toasts"
import { createDateType, updateDateType } from "@store/date-types"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, dateType, dateTypes, createDateType, updateDateType, setSearchValue } = props
const DateTypeModalForm = (props) => {
    const intl = useIntl()
    let formikResetForm = null

    const handleCreateOrUpdateDateType = ({ payload, response }) => {
        let messageId = "msg_created"
        if (props.dateType) {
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
        initialValues: props.dateType ? props.dateType : { title: "" },

        validationSchema: yup.object().shape({
            title: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, {setErrors, resetForm}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (props.dateType) {
                props.updateDateType(values, handleCreateOrUpdateDateType, handleValidationErrors)
            } else {
                props.createDateType(values, handleCreateOrUpdateDateType, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_active_continued" }) },
        { value: false, label: intl.formatMessage({ id: "lb_active_discontinued" }) }
    ]

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered modal-sm">
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <FormGroup className="mt-1">
                        <Label for="name">
                            <FormattedMessage id="lb_title" />
                        </Label>
                        <Input
                            id="title"
                            placeholder={intl.formatMessage({ id: "ph_date_title" })}
                            className={formik.errors && formik.errors.title && "is-invalid"}
                            {...formik.getFieldProps("title")}
                        />
                        {formik.touched.title && formik.errors.title ? <FormFeedback>{formik.errors.title}</FormFeedback> : null}
                    </FormGroup>

                    {props.dateType && (
                        <FormGroup>
                            <Label for="active">
                                <FormattedMessage id="lb_date_active" />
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
    dateTypes: state.dateTypes,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createDateType: (payload, successHandler, errorHandler) => dispatch(createDateType(payload, successHandler, errorHandler)),
    updateDateType: (payload, successHandler, errorHandler) => dispatch(updateDateType(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(DateTypeModalForm)
