// ** React Imports
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Button, Col, Form, FormFeedback, Row, Input, Label, Modal, ModalBody, ModalHeader } from "reactstrap"

// ** Source Import
import { SmallSpinner } from "@src/views/util/spinner"
import { createProductGroup, updateProductGroup } from "@store/inventory"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, productGroup, productGroups, createProductGroup, updateProductGroup, setSearchValue } = props
const GroupModalForm = (props) => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleCreateOrUpdateProductGroup = (/*{ payload, response }*/) => {
        let messageId = "msg_created"
        if (props.productGroup) {
            messageId = "msg_updated"
        }
        toast.success(t(messageId))
        props.setFormModal(!props.formModal)
        props.setSearchValue("")
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.productGroup ? props.productGroup : { name: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (props.productGroup) {
                props.updateProductGroup(values, handleCreateOrUpdateProductGroup, handleValidationErrors)
            } else {
                props.createProductGroup(values, handleCreateOrUpdateProductGroup, handleValidationErrors)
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
            <ModalHeader toggle={() => props.setFormModal(!props.formModal)}>
                {props.productGroup ? t("lb_update") : t("lb_new")} {t("lb_product_group")}
            </ModalHeader>
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <Row className="mt-1">
                        <Label for="name">
                            <Trans i18nKey="lb_title" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={t("ph_sg_name")}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </Row>

                    {props.productGroup && (
                        <Row>
                            <Label for="active">
                                <Trans i18nKey="lb_s_active" />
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
                        </Row>
                    )}

                    <Row>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button color="primary" type="submit" disabled={props.api.loading}>
                                {props.api.loading && <SmallSpinner />}
                                <Trans i18nKey="btn_save" />
                            </Button>
                        </Col>
                    </Row>
                </ModalBody>
            </Form>
        </Modal>
    )
}

const mapStateToProps = (state) => ({
    productGroups: state.inventory.groups,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createProductGroup: (payload, successHandler, errorHandler) => dispatch(createProductGroup(payload, successHandler, errorHandler)),
    updateProductGroup: (payload, successHandler, errorHandler) => dispatch(updateProductGroup(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(GroupModalForm)
