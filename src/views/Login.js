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
                <Link className="brand-logo" to="/">
                    <svg viewBox="0 0 139 95" version="1.1" height="28">
                        <defs>
                            <linearGradient x1="100%" y1="10.5120544%" x2="50%" y2="89.4879456%" id="linearGradient-1">
                                <stop stopColor="#000000" offset="0%"></stop>
                                <stop stopColor="#FFFFFF" offset="100%"></stop>
                            </linearGradient>
                            <linearGradient x1="64.0437835%" y1="46.3276743%" x2="37.373316%" y2="100%" id="linearGradient-2">
                                <stop stopColor="#EEEEEE" stopOpacity="0" offset="0%"></stop>
                                <stop stopColor="#FFFFFF" offset="100%"></stop>
                            </linearGradient>
                        </defs>
                        <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                            <g id="Artboard" transform="translate(-400.000000, -178.000000)">
                                <g id="Group" transform="translate(400.000000, 178.000000)">
                                    <path
                                        d="M-5.68434189e-14,2.84217094e-14 L39.1816085,2.84217094e-14 L69.3453773,32.2519224 L101.428699,2.84217094e-14 L138.784583,2.84217094e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L6.71554594,44.4188507 C2.46876683,39.9813776 0.345377275,35.1089553 0.345377275,29.8015838 C0.345377275,24.4942122 0.230251516,14.560351 -5.68434189e-14,2.84217094e-14 Z"
                                        id="Path"
                                        className="text-primary"
                                        style={{ fill: "currentColor" }}
                                    ></path>
                                    <path
                                        d="M69.3453773,32.2519224 L101.428699,1.42108547e-14 L138.784583,1.42108547e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L32.8435758,70.5039241 L69.3453773,32.2519224 Z"
                                        id="Path"
                                        fill="url(#linearGradient-1)"
                                        opacity="0.2"
                                    ></path>
                                    <polygon
                                        id="Path-2"
                                        fill="#000000"
                                        opacity="0.049999997"
                                        points="69.3922914 32.4202615 32.8435758 70.5039241 54.0490008 16.1851325"
                                    ></polygon>
                                    <polygon
                                        id="Path-2"
                                        fill="#000000"
                                        opacity="0.099999994"
                                        points="69.3922914 32.4202615 32.8435758 70.5039241 58.3683556 20.7402338"
                                    ></polygon>
                                    <polygon
                                        id="Path-3"
                                        fill="url(#linearGradient-2)"
                                        opacity="0.099999994"
                                        points="101.428699 0 83.0667527 94.1480575 130.378721 47.0740288"
                                    ></polygon>
                                </g>
                            </g>
                        </g>
                    </svg>
                    <h2 className="brand-text text-primary ml-1">Paulina</h2>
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
                                    {...formik.getFieldProps("username")}
                                    autoFocus
                                />
                                {formik.touched.username && formik.errors.username ? (
                                    <FormFeedback>{formik.errors.username}</FormFeedback>
                                ) : null}
                            </FormGroup>
                            <FormGroup>
                                <div className="d-flex justify-content-between">
                                    <Label className="form-label" for="password">
                                        <FormattedMessage id="lb_password" />
                                    </Label>
                                    <Link to="/">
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
                            <Link to="/">
                                <span>
                                    <FormattedMessage id="lb_sign_up" />
                                </span>
                            </Link>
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
