// ** React Imports
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, Spinner } from "reactstrap"

// ** Source Import
import { createToast } from "@store/toasts"
import { createDocumentType, updateDocumentType } from "@store/document-types"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/views/util/toast-showcase"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, documentType, documentTypes, createDocumentType, updateDocumentType, setSearchValue } = props
const DocumentTypeModalForm = (props) => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleCreateOrUpdateDocumentType = (/*{ payload, response }*/) => {
        let messageId = "msg_created"
        if (props.documentType) {
            messageId = "msg_updated"
        }
        props.createToast({ title: t(messageId), type: TOAST_SUCCESS, id: "msg_created" })
        props.setFormModal(!props.formModal)
        props.setSearchValue("")
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.documentType ? props.documentType : { title: "" },

        validationSchema: yup.object().shape({
            title: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, {setErrors, resetForm}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (props.documentType) {
                props.updateDocumentType(values, handleCreateOrUpdateDocumentType, handleValidationErrors)
            } else {
                props.createDocumentType(values, handleCreateOrUpdateDocumentType, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const statusOptions = [
        { value: true, label: t("lb_active_continued") },
        { value: false, label: t("lb_active_discontinued") }
    ]

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered modal-sm">
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <FormGroup className="mt-1">
                        <Label for="name">
                            <Trans i18nKey="lb_title" />
                        </Label>
                        <Input
                            id="title"
                            placeholder={t("ph_doc_type_title")}
                            className={formik.errors && formik.errors.title && "is-invalid"}
                            {...formik.getFieldProps("title")}
                        />
                        {formik.touched.title && formik.errors.title ? <FormFeedback>{formik.errors.title}</FormFeedback> : null}
                    </FormGroup>

                    {props.documentType && (
                        <FormGroup>
                            <Label for="active">
                                <Trans i18nKey="lb_doc_type_active" />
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
                                <Trans i18nKey="btn_save" />
                            </Button.Ripple>
                        </Col>
                    </FormGroup>
                </ModalBody>
            </Form>
        </Modal>
    )
}

const mapStateToProps = (state) => ({
    documentTypes: state.documentTypes,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createDocumentType: (payload, successHandler, errorHandler) => dispatch(createDocumentType(payload, successHandler, errorHandler)),
    updateDocumentType: (payload, successHandler, errorHandler) => dispatch(updateDocumentType(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(DocumentTypeModalForm)
