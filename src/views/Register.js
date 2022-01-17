// ** React Imports
import React, { Fragment, useContext } from "react"
import { connect } from "react-redux"
import { Link, useHistory } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, CardText, CardTitle, Col, CustomInput, Form, FormFeedback, FormGroup, Input, Label, Row, Spinner } from "reactstrap"

// ** Source Import
import InputPasswordToggle from "@components/input-password-toggle"
import { useSkin } from "@hooks/useSkin"
import { login } from "@store/auth"
import { createToast } from "@store/toasts"
import { AbilityContext } from "@src/utility/context/Can"
import ToastShowcase from "@src/utility/toast-showcase"
import { setUserData } from "@utils"
import { ROUTE_PRIVACY_POLICY, ROUTE_REGISTER, ROUTE_PAULINA } from "@src/router/routes"
import { MESSAGES } from "@src/utility/validation"

import "@styles/base/pages/page-auth.scss"

const Register = () => {
    const [skin, setSkin] = useSkin()
    const intl = useIntl()

    const illustration = skin === "dark" ? "register-v2-dark.svg" : "register-v2.svg",
        source = require(`@src/assets/images/pages/${illustration}`).default

    const RememberMe = () => {
        return (
            <Fragment>
                {intl.formatMessage({ id: "lb_agree" })}
                <a className="ml-25" href={`${ROUTE_PAULINA}${ROUTE_PRIVACY_POLICY}`} target="_blank">
                    {intl.formatMessage({ id: "lb_privacy_policy" }).toLowerCase()}
                </a>
            </Fragment>
        )
    }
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
                            <FormattedMessage id="lb_welcome_register" />
                        </CardTitle>
                        <CardText className="mb-2">
                            <FormattedMessage id="lb_welcome_register_desc" />
                        </CardText>
                        <Form className="auth-register-form mt-2" onSubmit={(e) => e.preventDefault()}>
                            <FormGroup>
                                <Label className="form-label" for="register-username">
                                    <FormattedMessage id="lb_name" />
                                </Label>
                                <Input type="text" id="register-username" placeholder="johndoe" autoFocus />
                            </FormGroup>
                            <FormGroup>
                                <Label className="form-label" for="register-email">
                                    <FormattedMessage id="lb_email" />
                                </Label>
                                <Input type="email" id="register-email" placeholder="john@example.com" />
                            </FormGroup>
                            <FormGroup>
                                <Label className="form-label" for="register-password">
                                    <FormattedMessage id="lb_password" />
                                </Label>
                                <InputPasswordToggle className="input-group-merge" id="register-password" />
                            </FormGroup>
                            <FormGroup>
                                <CustomInput type="checkbox" className="custom-control-Primary" id="remember-me" label={<RememberMe />} />
                            </FormGroup>
                            <Button.Ripple color="primary" block>
                                <FormattedMessage id="btn_sign_up" />
                            </Button.Ripple>
                        </Form>
                        <div className="divider my-2">
                            <div className="divider-text">or</div>
                        </div>
                        <p className="text-center mt-2">
                            <span className="mr-25">
                                <FormattedMessage id="lb_have_an_account" />
                            </span>
                            <Link to="/">
                                <FormattedMessage id="lb_sign_in" />
                            </Link>
                        </p>
                    </Col>
                </Col>
            </Row>
        </div>
    )
}

export default Register
