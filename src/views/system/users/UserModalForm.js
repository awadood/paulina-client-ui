// ** React Imports
import { useEffect, useState } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, Spinner } from "reactstrap"

// ** Source Import
import { createToast } from "@store/toasts"
import { createUser, loadRoles, updateUser } from "@store/users"
import { loadEmployees } from "@store/employees"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, user, users, createUser, updateUser, setSearchValue } = props
const UserModalForm = (props) => {
    const intl = useIntl()
    const [emailRequired, setEmailRequired] = useState(false)
    let formikResetForm = null

    const handleAddUser = ({ payload, response }) => {
        let messageId = "msg_created"
        if (props.user) {
            messageId = "msg_updated"
        }
        console.log(response)
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
        props.setFormModal(!props.formModal)
        props.setSearchValue("")
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.user ? props.user : { employee_id: "", email: "", role_id: "", password: "" },

        validationSchema: yup.object().shape({
            employee_id: yup.number().required(),
            email: yup.string().email().required(),
            role_id: yup.number().required(),
            password: yup.string().required()
        }),
        onSubmit: (values, {setErrors, resetForm}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (props.user) {
                props.updateUser(values, handleAddUser, handleValidationErrors)
            } else {
                props.createUser(values, handleAddUser, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    useEffect(() => {
        props.loadEmployees()
    }, [])

    const employees = []
    props.employees.map((employee) => {
        let label = employee.legal_name
        if (employee.calling_name) label += "(" + employee.calling_name + ")" //eslint-disable-line
        const isUser = props.users.find((user) => {
            return user.email === employee.email
        })
        if (!isUser) employees.push({ value: employee.id, label, email: employee.email })
    })

    const roles = []
    props.roles.forEach((role) => {
        roles.push({ value: role.id, label: role.name })
    })

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered">
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <FormGroup>
                        <Label for="employee_id">
                            <FormattedMessage id="lb_u_employees" />
                        </Label>
                        <Select
                            id="employee_id"
                            className="react-select"
                            classNamePrefix="select"
                            value={employees.find((employee) => employee.value === formik.values.employee_id)}
                            options={employees}
                            isClearable={false}
                            onChange={(employee) => {
                                formik.setFieldValue("employee_id", employee.value)
                                formik.setFieldValue("email", employee.email)
                                setEmailRequired(!employee.email && true)
                            }}
                        />
                    </FormGroup>
                    {emailRequired && (
                        <FormGroup className="mt-1">
                            <Label for="email">
                                <FormattedMessage id="lb_email" />
                            </Label>
                            <Input
                                id="email"
                                placeholder={intl.formatMessage({ id: "lb_email" })}
                                className={formik.errors && formik.errors.email && "is-invalid"}
                                {...formik.getFieldProps("email")}
                            />
                            {formik.touched.email && formik.errors.email ? <FormFeedback>{formik.errors.email}</FormFeedback> : null}
                        </FormGroup>
                    )}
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
                            onChange={(role) => {
                                formik.setFieldValue("role_id", role.value)
                            }}
                        />
                    </FormGroup>
                    <FormGroup className="mt-1">
                        <Label for="password">
                            <FormattedMessage id="lb_password" />
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder={intl.formatMessage({ id: "lb_password" })}
                            className={formik.errors && formik.errors.password && "is-invalid"}
                            {...formik.getFieldProps("password")}
                        />
                        {formik.touched.password && formik.errors.password ? <FormFeedback>{formik.errors.password}</FormFeedback> : null}
                    </FormGroup>
                    <FormGroup>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button.Ripple color="primary" type="submit" disabled={props.api.loading} className="mr-1">
                                {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                <FormattedMessage id="btn_add_user" />
                            </Button.Ripple>
                            <Button.Ripple color="secondary" onClick={() => props.setFormModal(!props.formModal)} outline>
                                <FormattedMessage id="btn_cancel" />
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
    createUser: (payload, successHandler, errorHandler) => dispatch(createUser(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(UserModalForm)
