// ** React Imports
import { connect } from "react-redux"
import Select from "react-select"
import toast from "react-hot-toast"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Button, Col, Form, FormFeedback, Input, Label, Modal, ModalBody, ModalHeader } from "reactstrap"

// ** Source Import
import { SmallSpinner } from "@src/views/util/spinner"
import { createCustomerGroup, updateCustomerGroup } from "@store/customers"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, customerGroup, customerGroups, createCustomerGroup, updateCustomerGroup, setSearchValue } = props
const GroupModalForm = (props) => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleCreateOrUpdateCustomerGroup = (/*{ payload, response }*/) => {
        let messageId = "msg_created"
        if (props.customerGroup) {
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
        initialValues: props.customerGroup ? props.customerGroup : { name: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (props.customerGroup) {
                props.updateCustomerGroup(values, handleCreateOrUpdateCustomerGroup, handleValidationErrors)
            } else {
                props.createCustomerGroup(values, handleCreateOrUpdateCustomerGroup, handleValidationErrors)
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
                {props.customerGroup ? t("lb_update") : t("lb_new")} {t("lb_customer_group")}
            </ModalHeader>
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <div className="mb-2">
                        <Label for="name">
                            <Trans i18nKey="lb_title" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={t("ph_cg_name")}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </div>

                    {props.customerGroup && (
                        <div>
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
                        </div>
                    )}

                    <div>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button color="primary" type="submit" disabled={props.api.loading}>
                                {props.api.loading && <SmallSpinner />}
                                <Trans i18nKey="btn_save" />
                            </Button>
                        </Col>
                    </div>
                </ModalBody>
            </Form>
        </Modal>
    )
}

const mapStateToProps = (state) => ({
    customerGroups: state.customers.groups,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createCustomerGroup: (payload, successHandler, errorHandler) => dispatch(createCustomerGroup(payload, successHandler, errorHandler)),
    updateCustomerGroup: (payload, successHandler, errorHandler) => dispatch(updateCustomerGroup(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(GroupModalForm)
