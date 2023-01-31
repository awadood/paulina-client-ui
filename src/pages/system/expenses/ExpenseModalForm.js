// ** React Imports
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Button, Col, Form, FormFeedback, Input, Label, Modal, ModalBody, ModalHeader } from "reactstrap"

// ** Source Import
import { SmallSpinner } from "@src/views/util/spinner"
import { createExpense, updateExpense } from "@store/expenses"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, expense, expenses, createExpense, updateExpense, setSearchValue } = props
const ExpenseModalForm = (props) => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleCreateOrUpdateExpense = (/*{ payload, response }*/) => {
        let messageId = "msg_created"
        if (props.expense) {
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
        initialValues: props.expense ? props.expense : { name: "", description: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            description: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, {setErrors, resetForm}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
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
        { value: true, label: t("lb_active_continued") },
        { value: false, label: t("lb_active_discontinued") }
    ]

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered">
            <ModalHeader toggle={() => props.setFormModal(!props.formModal)}>
                {props.expense ? t("lb_update") : t("lb_new")} {t("lb_expense")}
            </ModalHeader>
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <div className="mb-2">
                        <Label for="name">
                            <Trans i18nKey="lb_title" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={t("ph_e_name")}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </div>

                    <div className="mb-2">
                        <Label for="description">
                            <Trans i18nKey="lb_e_description" />
                        </Label>
                        <Input
                            id="description"
                            type="textarea"
                            rows="3"
                            placeholder={t("ph_e_description")}
                            className={formik.errors && formik.errors.description && "is-invalid"}
                            {...formik.getFieldProps("description")}
                        />
                        {formik.touched.description && formik.errors.description ? (
                            <FormFeedback>{formik.errors.description}</FormFeedback>
                        ) : null}
                    </div>

                    {props.expense && (
                        <div>
                            <Label for="active">
                                <Trans i18nKey="lb_e_active" />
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
    expenses: state.expenses,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createExpense: (payload, successHandler, errorHandler) => dispatch(createExpense(payload, successHandler, errorHandler)),
    updateExpense: (payload, successHandler, errorHandler) => dispatch(updateExpense(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(ExpenseModalForm)
