// ** React Imports
import { useEffect } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Button, Col, Form, FormFeedback, Input, Label, Modal, ModalBody, ModalHeader, Spinner } from "reactstrap"

// ** Source Import
import { loadRoles, updateUser } from "@store/users"
import { loadEmployees } from "@store/employees"
import { MESSAGES } from "@src/utility/validation"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, user, users, updateUser, setSearchValue } = props
const UserSettingModalForm = (props) => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleSaveChanges = (
        {
            /*payload, response*/
        }
    ) => {
        let messageId = "msg_created"
        if (props.user) {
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
        initialValues: {
            id: props.user?.id,
            user_status_code: props.user?.user_status_code,
            role_id: props.user?.role_id,
            password: props.user?.password
        },
        validationSchema: yup.object().shape({
            user_status_code: yup.string().required(),
            role_id: yup.number().required(),
            password: yup.string().nullable()
        }),
        onSubmit: (values, { setErrors, resetForm }) => {
            console.log('submitted')
            console.log(values)
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            props.updateUser(values, handleSaveChanges, handleValidationErrors)
        }
    })
    /* prettier-ignore-end */

    useEffect(() => {
        props.loadEmployees()
    }, [])

    const statusOptions = [
        { value: "SYSTEM_USER", label: t("lb_us_system_user") },
        { value: "TERMINATED", label: t("lb_us_terminated") },
        { value: "SUSPENDED", label: t("lb_us_suspended") }
    ]

    const roles = []
    props.roles.forEach((role) => {
        roles.push({ value: role.id, label: role.name })
    })

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-top modal-sm">
            <ModalHeader toggle={() => props.setFormModal(!props.formModal)}>{t("lb_user_settings")}</ModalHeader>
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <div className="mb-2">
                        <Label className="me-2">Name</Label>
                        <p className="fw-bold">{props.user?.name}</p>
                    </div>

                    <div className="mb-2">
                        <Label for="user_status_code">
                            <Trans i18nKey="lb_u_change_status" />
                        </Label>
                        <Select
                            id="user_status_code"
                            className="react-select"
                            classNamePrefix="select"
                            value={statusOptions.find((option) => option.value === formik.values.user_status_code)}
                            options={statusOptions}
                            isClearable={false}
                            onChange={(option) => formik.setFieldValue("user_status_code", option.value)}
                        />
                    </div>
                    <div className="mb-2">
                        <Label for="role_id">
                            <Trans i18nKey="lb_u_roles" />
                        </Label>
                        <Select
                            id="role_id"
                            className="react-select"
                            classNamePrefix="select"
                            value={roles.find((role) => role.value === formik.values.role_id)}
                            options={roles}
                            isClearable={false}
                            onChange={(role) => formik.setFieldValue("role_id", role.value)}
                        />
                    </div>
                    <div className="mb-2">
                        <Label for="password">
                            <Trans i18nKey="lb_u_reset_password" />
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder={t("ph_u_reset_password")}
                            className={formik.errors && formik.errors.password && "is-invalid"}
                            {...formik.getFieldProps("password")}
                        />
                        {formik.errors ? <FormFeedback>{formik.errors.password}</FormFeedback> : null}
                    </div>
                    <div className="mb-2">
                        <Col className="d-flex justify-content-center mt-2">
                            <Button color="primary" type="submit" disabled={props.api.loading} className="me-1">
                                {props.api.loading && <Spinner color="white" size="sm" className="me-50" />}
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
    employees: state.employees.data,
    roles: state.users.roles.data,
    users: state.users.data,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadEmployees: () => dispatch(loadEmployees()),
    loadRoles: () => dispatch(loadRoles()),
    updateUser: (payload, successHandler, errorHandler) => dispatch(updateUser(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(UserSettingModalForm)
