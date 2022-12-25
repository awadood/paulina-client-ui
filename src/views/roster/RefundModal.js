// ** React Imports
import { Fragment, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { AlertTriangle } from "react-feather"
import { Button, Col, FormFeedback, Input, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap"

// ** Source Imports
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { SmallSpinner } from "@src/views/util/spinner"
import { refundBooking } from "@store/agenda"

yup.setLocale(MESSAGES)

const RefundModal = (props) => {
    const { refundModal, setRefundModal, booking } = { ...props }
    const { t } = useTranslation()

    const formik = useFormik({
        enableReinitialize: true,
        validateOnChange: false,
        validateOnBlur: false,
        initialValues: { reason: "" },

        validationSchema: yup.object().shape({
            reason: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, setSubmitting }) => {
            const handleSubmittedForm = ({ response }) => {
                if (response) toast.success(t("msg_refund_successful"))

                setSubmitting(false)
                setRefundModal(false)
            }

            const handleValidationErrors = ({ payload, error }) => error.status === 422 && setErrors(error.data.errors)
            props.refundBooking(values, handleSubmittedForm, handleValidationErrors)
        }
    })

    return (
        <Fragment>
            <Modal isOpen={refundModal} toggle={() => setRefundModal(!refundModal)} className="modal-dialog-centered">
                <ModalHeader className="bg-transparent" toggle={() => setRefundModal(!refundModal)}></ModalHeader>
                <ModalBody className="pb-5 px-sm-4 mx-50">
                    <div className="d-flex align-items-center justify-content-center mb-3">
                        <AlertTriangle size={24} color="#ff9f43" className="me-1" />
                        <div className="my-auto">
                            <span className="fw-bolder">
                                <Trans i18nKey="msg_refund_reason" /> <span className="text-danger">*</span>
                            </span>
                        </div>
                    </div>
                    <Row tag="form" className="gy-1 gx-2" onSubmit={formik.handleSubmit}>
                        <Col xs={12}>
                            <Label for="reason">
                                <Trans i18nKey="lb_r_refund_reason" />
                            </Label>
                            <Input
                                id="reason"
                                type="textarea"
                                placeholder={t("ph_r_refund_reason")}
                                className={formik.errors && formik.errors.reason && "is-invalid"}
                                {...formik.getFieldProps("reason")}
                            />
                            <FormFeedback>{formik.errors && formik.errors.reason}</FormFeedback>
                        </Col>
                        <Col className="text-center" xs={12}>
                            <Button color="primary" type="submit" className="mt-2" disabled={formik.isSubmitting}>
                                {formik.isSubmitting && <SmallSpinner />}
                                <Trans i18nKey="btn_refund" />
                            </Button>
                        </Col>
                    </Row>
                </ModalBody>
            </Modal>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({})

const mapDispatchToProps = (dispatch) => ({
    refundBooking: (payload, successHandler, errorHandler) => dispatch(refundBooking(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(RefundModal)
