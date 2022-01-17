// ** React Imports
import React, { Fragment, useContext } from "react"
import { connect } from "react-redux"
import { Link, useHistory } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronLeft } from "react-feather"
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

const ForgotPasswordV2 = () => {
    const [skin, setSkin] = useSkin()

    const illustration = skin === "dark" ? "forgot-password-v2-dark.svg" : "forgot-password-v2.svg",
        source = require(`@src/assets/images/pages/${illustration}`).default

    return (
        <div className="auth-wrapper auth-v2">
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
                            <FormattedMessage id="lb_forgot_password" /> 🔒
                        </CardTitle>
                        <CardText className="mb-2">
                            <FormattedMessage id="lb_forgot_password_desc" />
                        </CardText>
                        <Form className="auth-forgot-password-form mt-2" onSubmit={(e) => e.preventDefault()}>
                            <FormGroup>
                                <Label className="form-label" for="login-email">
                                    <FormattedMessage id="lb_email" />
                                </Label>
                                <Input type="email" id="login-email" placeholder="john@example.com" autoFocus />
                            </FormGroup>
                            <Button.Ripple color="primary" block>
                                <FormattedMessage id="lb_reset_link" />
                            </Button.Ripple>
                        </Form>
                        <p className="text-center mt-2">
                            <Link to="/">
                                <ChevronLeft className="mr-25" size={14} />
                                <span className="align-middle">
                                    <FormattedMessage id="lb_back_to_login" />
                                </span>
                            </Link>
                        </p>
                    </Col>
                </Col>
            </Row>
        </div>
    )
}

export default ForgotPasswordV2
