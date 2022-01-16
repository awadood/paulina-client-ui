// ** React Imports
import React, { useContext } from "react"
import { connect } from "react-redux"
import { Link, useHistory } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, CardText, CardTitle, Col, Form, FormFeedback, FormGroup, Input, Label, Row, Spinner } from "reactstrap"

// ** Source Import
import InputPasswordToggle from "@components/input-password-toggle"
import { useSkin } from "@hooks/useSkin"
import { login } from "@store/auth"
import { createToast } from "@store/toasts"
import { AbilityContext } from "@src/utility/context/Can"
import ToastShowcase from "@src/utility/toast-showcase"
import { setUserData } from "@utils"
import { ROUTE_FORGOT_PASSWORD, ROUTE_REGISTER, ROUTE_PAULINA } from "@src/router/routes"
import { MESSAGES } from "@src/utility/validation"

import "@styles/base/pages/page-auth.scss"

yup.setLocale(MESSAGES)

const Login = (props) => {
    const [skin, setSkin] = useSkin()
    const intl = useIntl()
    const history = useHistory()
    const ability = useContext(AbilityContext)

    const illustration = skin === "dark" ? "login-v2-dark.svg" : "login-v2.svg",
        source = require(`@src/assets/images/pages/${illustration}`).default

    const handleLogin = ({ payload, response }) => {
        setUserData(response.data)

        const permissions = []

        //TODO finalize the way of adding permissions
        permissions.push({ action: "dashboard", resource: "dashboard" })
        permissions.push({ action: "agenda", resource: "agenda" })
        permissions.push({ action: "sales", resource: "sales" })
        permissions.push({ action: "attendance", resource: "attendance" })
        permissions.push({ action: "expenses", resource: "expenses" })
        permissions.push({ action: "reports", resource: "reports" })
        permissions.push({ action: "calendar", resource: "calendar" })
        permissions.push({ action: "accounts", resource: "accounts" })
        permissions.push({ action: "employees", resource: "employees" })
        permissions.push({ action: "system", resource: "system" })

        ability.update(permissions)
        history.push("/dashboard")
    }

    const formik = useFormik({
        initialValues: {
            username: "",
            password: ""
        },
        validationSchema: yup.object().shape({
            username: yup.string().required().email(),
            password: yup.string().required().min(6)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            props.login(values, handleLogin, handleValidationErrors)
        }
    })

    return (
        <div className="auth-wrapper auth-v2">
            <ToastShowcase />

            <Row className="auth-inner m-0">
                <Link className="brand-logo" to={{ pathname: ROUTE_PAULINA }} target="_blank">
                    <img src={require("@src/assets/images/logo/logo.svg").default} height={28} />
                    <img className="ml-1" src={require("@src/assets/images/logo/paulina.svg").default} height={26} />
                </Link>
                <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
                    <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
                        <img className="img-fluid" src={source} alt="Login V2" />
                    </div>
                </Col>
                <Col className="d-flex align-items-center auth-bg px-2 p-lg-5" lg="4" sm="12">
                    <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
                        <CardTitle tag="h2" className="font-weight-bold mb-1">
                            <FormattedMessage id="lb_welcome" />
                        </CardTitle>
                        <CardText className="mb-2">
                            <FormattedMessage id="lb_welcome_desc" />
                        </CardText>

                        <Form className="auth-login-form mt-2" onSubmit={formik.handleSubmit}>
                            <FormGroup>
                                <Label className="form-label" for="username">
                                    <FormattedMessage id="lb_email" />
                                </Label>
                                <Input
                                    id="username"
                                    type="email"
                                    placeholder={intl.formatMessage({ id: "ph_email" })}
                                    className={formik.errors && formik.errors.username && "is-invalid"}
                                    onChange={formik.handleChange}
                                    autoFocus
                                />
                                <FormFeedback>{formik.errors && formik.errors.username}</FormFeedback>
                            </FormGroup>
                            <FormGroup>
                                <div className="d-flex justify-content-between">
                                    <Label className="form-label" for="password">
                                        <FormattedMessage id="lb_password" />
                                    </Label>
                                    <Link to={ROUTE_FORGOT_PASSWORD}>
                                        <small>
                                            <FormattedMessage id="lb_forgot_password" />
                                        </small>
                                    </Link>
                                </div>
                                <InputPasswordToggle
                                    id="password"
                                    className="input-group-merge"
                                    className={formik.errors && formik.errors.username && "is-invalid"}
                                    {...formik.getFieldProps("password")}
                                />
                            </FormGroup>

                            <Button.Ripple color="primary" className="mt-1" type="submit" disabled={props.api.loading}>
                                {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                <FormattedMessage id="lb_sign_in" />
                            </Button.Ripple>
                        </Form>
                        <div className="divider my-2">
                            <div className="divider-text">
                                <FormattedMessage id="lb_or" />
                            </div>
                        </div>
                        <p className="text-center mt-2">
                            <a href={ROUTE_REGISTER}>
                                <span>
                                    <FormattedMessage id="lb_sign_up" />
                                </span>
                            </a>
                        </p>
                    </Col>
                </Col>
            </Row>
        </div>
    )
}

const mapStateToProps = (state) => ({
    auth: state.auth,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    login: (payload, successHandler, errorHandler) => dispatch(login(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Login)
