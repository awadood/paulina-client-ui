// ** React Imports
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, Spinner } from "reactstrap"

// ** Source Import
import UILoader from "@components/ui-loader"
import { createToast } from "@store/toasts"
import { createServiceGroup, updateServiceGroup } from "@store/services"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, serviceGroup, serviceGroups, createServiceGroup, updateServiceGroup } = props
const GroupModalForm = (props) => {
    const intl = useIntl()

    const handleCreateOrUpdateServiceGroup = ({ payload, response }) => {
        let messageId = "msg_created"
        if (props.serviceGroup) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
        props.setFormModal(!props.formModal)
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.serviceGroup ? props.serviceGroup : { name: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (props.serviceGroup) {
                props.updateServiceGroup(values, handleCreateOrUpdateServiceGroup, handleValidationErrors)
            } else {
                props.createServiceGroup(values, handleCreateOrUpdateServiceGroup, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_s_active_continued" }) },
        { value: false, label: intl.formatMessage({ id: "lb_s_active_discontinued" }) }
    ]

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered modal-sm">
            <UILoader blocking={props.serviceGroups.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
                <Form onSubmit={formik.handleSubmit}>
                    <ModalBody>
                        <FormGroup className="mt-1">
                            <Label for="name">
                                <FormattedMessage id="lb_name" />
                            </Label>
                            <Input
                                id="name"
                                placeholder={intl.formatMessage({ id: "ph_sg_name" })}
                                className={formik.errors && formik.errors.name && "is-invalid"}
                                {...formik.getFieldProps("name")}
                            />
                            {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                        </FormGroup>

                        {props.serviceGroup && (
                            <FormGroup>
                                <Label for="active">
                                    <FormattedMessage id="lb_s_active" />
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
                                <Button.Ripple color="primary" type="submit" disabled={props.serviceGroups.loading}>
                                    {props.serviceGroups.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                    <FormattedMessage id="btn_save" />
                                </Button.Ripple>
                            </Col>
                        </FormGroup>
                    </ModalBody>
                </Form>
            </UILoader>
        </Modal>
    )
}

const mapStateToProps = (state) => ({
    serviceGroups: state.services.groups
})

const mapDispatchToProps = (dispatch) => ({
    createServiceGroup: (payload, successHandler, errorHandler) => dispatch(createServiceGroup(payload, successHandler, errorHandler)),
    updateServiceGroup: (payload, successHandler, errorHandler) => dispatch(updateServiceGroup(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(GroupModalForm)
