// ** React Imports
import { useEffect } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, Spinner } from "reactstrap"

// ** Source Import
import { createToast } from "@store/toasts"
import { loadRoles, updateUser } from "@store/users"
import { loadEmployees } from "@store/employees"
import { MESSAGES } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, user, users, updateUser, setSearchValue } = props
const UserSettingModalForm = (props) => {
    const intl = useIntl()
    let formikResetForm = null

    const handleSaveChanges = ({ payload, response }) => {
        let messageId = "msg_created"
        if (props.user) {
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
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            props.updateUser(values, handleSaveChanges, handleValidationErrors)
        }
    })
    /* prettier-ignore-end */

    useEffect(() => {
        props.loadEmployees()
    }, [])

    const statusOptions = [
        { value: "SYSTEM_USER", label: intl.formatMessage({ id: "lb_us_system_user" }) },
        { value: "TERMINATED", label: intl.formatMessage({ id: "lb_us_terminated" }) },
        { value: "BLOCKED", label: intl.formatMessage({ id: "lb_us_blocked" }) }
    ]

    const roles = []
    props.roles.forEach((role) => {
        roles.push({ value: role.id, label: role.name })
    })

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered">
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <FormGroup>
                        <Label for="user_status_code">
                            <FormattedMessage id="lb_u_change_status" />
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
                    </FormGroup>
                    <FormGroup>
                        <Label for="role_id">
                            <FormattedMessage id="lb_u_roles" />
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
                    </FormGroup>
                    <FormGroup className="mt-1">
                        <Label for="password">
                            <FormattedMessage id="lb_u_reset_password" />
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder={intl.formatMessage({ id: "ph_u_reset_password" })}
                            className={formik.errors && formik.errors.password && "is-invalid"}
                            {...formik.getFieldProps("password")}
                        />
                        {formik.errors ? <FormFeedback>{formik.errors.password}</FormFeedback> : null}
                    </FormGroup>
                    <FormGroup>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button.Ripple color="primary" type="submit" disabled={props.api.loading} className="mr-1">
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
    employees: state.employees.data,
    roles: state.users.roles.data,
    users: state.users.data,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadEmployees: () => dispatch(loadEmployees()),
    loadRoles: () => dispatch(loadRoles()),
    updateUser: (payload, successHandler, errorHandler) => dispatch(updateUser(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(UserSettingModalForm)
