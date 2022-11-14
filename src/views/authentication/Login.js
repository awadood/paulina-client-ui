// ** React Imports
import { useContext } from "react"
import { Trans, useTranslation } from "react-i18next"
import { Link, useNavigate } from "react-router-dom"
import { connect } from "react-redux"
import moment from "moment"
import { useFormik } from "formik"
import * as yup from "yup"
import { HelpCircle } from "react-feather"
import { Alert, Button, CardText, CardTitle, Col, Form, FormFeedback, Input, Label, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Source Import
import InputPasswordToggle from "@components/input-password-toggle"
import { useSkin } from "@hooks/useSkin"
import { ROUTE_DASHBOARD, ROUTE_FORGOT_PASSWORD, ROUTE_PAULINA, ROUTE_REGISTER } from "@src/router/routes/Modules"
import { AbilityContext } from "@src/utility/context/Can"
import { MESSAGES } from "@src/utility/validation"
import { login } from "@store/auth"
import { loadEvents, loadResources, loadSchedule } from "@store/agenda"
import { loadServices } from "@store/services"
import { setUserData } from "@utils"

// ** Styles
import "@styles/react/pages/page-authentication.scss"

yup.setLocale(MESSAGES)

const Login = (props) => {
    // ** Hooks
    const { skin } = useSkin()
    const { t } = useTranslation()
    const navigate = useNavigate()
    const ability = useContext(AbilityContext)
    const illustration = skin === "dark" ? "login-v2-dark.svg" : "login-v2.svg",
        source = require(`@src/assets/images/pages/${illustration}`).default

    const handleLogin = ({ /*payload, */ response }) => {
        setUserData(response.data)

        ability.update(response.data.user.ability)

        //call api to load agenda immediately
        props.loadResources()
        props.loadServices()
        props.loadEvents(moment().format("YYYY-MM-DD"))
        props.loadSchedule(moment().format("YYYY-MM-DD"))

        navigate(ROUTE_DASHBOARD)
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
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            props.login(values, handleLogin, handleValidationErrors)
        }
    })

    return (
        <div className="auth-wrapper auth-cover">
            <Row className="auth-inner m-0">
                <a className="brand-logo" href={ROUTE_PAULINA} target="_blank">
                    <img className="ml-1" src={require("@src/assets/images/logo/paulina.svg").default} height={26} />
                </a>
                <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
                    <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
                        <img className="img-fluid" src={source} alt="Login Cover" />
                    </div>
                </Col>
                <Col className="d-flex align-items-center auth-bg px-2 p-lg-5" lg="4" sm="12">
                    <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
                        <CardTitle tag="h2" className="fw-bold mb-1">
                            <Trans i18nKey={"lb_welcome"} />
                        </CardTitle>
                        <CardText className="mb-2">
                            <Trans i18nKey={"lb_welcome_desc"} />
                        </CardText>

                        <Alert color="primary">
                            <div className="alert-body font-small-2">
                                <p className="fw-bold">
                                    <small className="me-50">I will use this alert in future for alerts and announcements.</small>
                                </p>
                            </div>
                            <HelpCircle id="login-tip" className="position-absolute" size={18} style={{ top: "10px", right: "10px" }} />
                            <UncontrolledTooltip target="login-tip" placement="left">
                                This is just for ACL demo purpose.
                            </UncontrolledTooltip>
                        </Alert>

                        <Form className="auth-login-form mt-2" onSubmit={formik.handleSubmit}>
                            <div className="mb-1">
                                <Label className="form-label" for="username">
                                    <Trans i18nKey="lb_email" />
                                </Label>
                                <Input
                                    id="username"
                                    type="email"
                                    placeholder={t("ph_email")}
                                    className={formik.errors && formik.errors.username && "is-invalid"}
                                    onChange={formik.handleChange}
                                    autoFocus
                                />
                                <FormFeedback>{formik.errors && formik.errors.username}</FormFeedback>
                            </div>
                            <div className="mb-1">
                                <div className="d-flex justify-content-between">
                                    <Label className="form-label" for="password">
                                        <Trans i18nKey="lb_password" />
                                    </Label>
                                    <Link to={ROUTE_FORGOT_PASSWORD}>
                                        <small>
                                            <Trans i18nKey="lb_forgot_password" />
                                        </small>
                                    </Link>
                                </div>
                                <InputPasswordToggle
                                    id="password"
                                    className={`input-group-merge ${formik.errors && formik.errors.password && "is-invalid"}`}
                                    {...formik.getFieldProps("password")}
                                />
                                <FormFeedback>{formik.errors && formik.errors.password}</FormFeedback>
                            </div>
                            <div className="form-check mb-1">
                                <Input type="checkbox" id="remember-me" />
                                <Label className="form-check-label" for="remember-me">
                                    <Trans i18nKey="lb_remember_me" />
                                </Label>
                            </div>

                            <Button color="primary" type="submit" disabled={props.api.loading} block>
                                {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                <Trans i18nKey="lb_sign_in" />
                            </Button>
                        </Form>
                        <div className="divider my-2">
                            <div className="divider-text">
                                <Trans i18nKey="lb_or" />
                            </div>
                        </div>
                        <p className="text-center mt-2">
                            <a href={ROUTE_REGISTER}>
                                <span>
                                    <Trans i18nKey="lb_sign_up" />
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
    loadServices: () => dispatch(loadServices()),
    loadResources: () => dispatch(loadResources()),
    loadEvents: (agendaDate) => dispatch(loadEvents(agendaDate)),
    loadSchedule: (agendaDate) => dispatch(loadSchedule(agendaDate))
})

export default connect(mapStateToProps, mapDispatchToProps)(Login)
