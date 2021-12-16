// ** React Imports
import { Fragment, useEffect, useState } from "react"
import Select from "react-select"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { useFormik } from "formik"
import { Alert, Card, CardBody, FormFeedback, FormGroup, Col, Input, Form, Label, Spinner } from "reactstrap"
import * as yup from "yup"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import { loadProfile, updateCoreConfig } from "@store/auth"
import { overlayColor } from "@utils"
import { monthOptions } from "./constants"
import { MESSAGES } from "@src/utility/validation"
import { ROUTE_SYSTEM } from "@src/router/routes"

yup.setLocale(MESSAGES)

const Setup = (props) => {
    const intl = useIntl()
    const [formikInitialValues, setFormikInitialValues] = useState({
        time_slot_length: "",
        credit_card_rate: "",
        debit_card_rate: "",
        gst_rate: "",
        vat_rate: "",
        month_closing_date: "",
        fiscal_year_start_month: "",
        currency: "",
        time_zone: "",
        color_code: "#FFFFFF"
    })

    const handleLoadProfile = ({ response }) => {
        const config = response.data.user.config
        setFormikInitialValues({
            time_slot_length: config.TIME_SLOT_LENGTH,
            credit_card_rate: config.CREDIT_CARD_RATE,
            debit_card_rate: config.DEBIT_CARD_RATE,
            gst_rate: config.GST_RATE,
            vat_rate: config.VAT_RATE,
            month_closing_date: config.MONTH_CLOSING_DATE,
            fiscal_year_start_month: config.FISCAL_YEAR_START_MONTH,
            currency: config.CURRENCY,
            time_zone: config.TIME_ZONE,
            color_code: config.COLOR_CODE
        })
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            time_slot_length: yup.number().required().positive().integer().test("", intl.formatMessage({ id: "msg_duration" }), function (value) {
                return value % 5 === 0
            }),
            credit_card_rate: yup.number().required(),
            debit_card_rate: yup.number().required(),
            gst_rate: yup.number().required(),
            vat_rate: yup.number().required(),
            month_closing_date: yup.number().integer().required().positive(),
            fiscal_year_start_month: yup.string().required(),
            currency: yup.string().required().length(3),
            time_zone: yup.string().required(),
            color_code: yup.string().required()
        })
    })
    /* prettier-ignore-end */

    const handleValidationErrors = ({ payload, error }) => {
        if (error.code === 422) formik.setErrors({ [payload.config_code]: error.data.errors.config_value })
    }

    const MySwal = withReactContent(Swal)
    const handleConfigUpdated = ({ payload, response }) => {
        return MySwal.fire({
            title: intl.formatMessage({ id: "msg_updated" }),
            icon: "success",
            customClass: {
                confirmButton: "btn btn-primary"
            }
        })
    }

    const updateConfigValue = (code, value) => {
        if (props.config[code.toUpperCase()] !== value) {
            props.updateCoreConfig(code, value, handleConfigUpdated, handleValidationErrors)
        }
    }

    const timeslotOptions = []
    timeslotOptions.push({ value: "5", label: 5 })
    timeslotOptions.push({ value: "10", label: 10 })
    timeslotOptions.push({ value: "15", label: 15 })
    timeslotOptions.push({ value: "20", label: 20 })
    timeslotOptions.push({ value: "25", label: 25 })
    timeslotOptions.push({ value: "30", label: 30 })

    const dateOptions = []
    for (let i = 1; i <= 30; i++) {
        dateOptions.push({ value: i.toString(), label: i })
    }

    useEffect(() => {
        props.loadProfile(handleLoadProfile, null)
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle={intl.formatMessage({ id: "system_setup" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbActive={intl.formatMessage({ id: "system_setup" })}
            />
            <Card>
                <CardBody>
                    <Alert color="warning">
                        <h4 className="alert-heading">
                            <FormattedMessage id="lb_warning" />
                        </h4>
                        <div className="alert-body">
                            <FormattedMessage id="lb_warning_desc" />
                        </div>
                    </Alert>

                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
                        <Form>
                            <FormGroup row>
                                <Label sm="3" for="time_slot_length">
                                    <FormattedMessage id="lb_time_slot_length" />
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="time_slot_length"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={timeslotOptions.find((tsOption) => tsOption.value === formik.values.time_slot_length)}
                                        options={timeslotOptions}
                                        isClearable={false}
                                        onChange={(tsOption) => {
                                            formik.setFieldValue("time_slot_length", tsOption ? tsOption.value : null)
                                            if (tsOption) updateConfigValue("time_slot_length", tsOption.value)
                                        }}
                                    />
                                    {formik.errors.time_slot_length ? <FormFeedback>{formik.errors.time_slot_length}</FormFeedback> : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="credit_card_rate">
                                    <FormattedMessage id="lb_credit_card_rate" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="credit_card_rate"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_credit_card_rate" })}
                                        className={formik.errors && formik.errors.credit_card_rate && "is-invalid"}
                                        {...formik.getFieldProps("credit_card_rate")}
                                        onBlur={() => updateConfigValue("credit_card_rate", formik.values.credit_card_rate)}
                                    />
                                    {formik.errors.credit_card_rate ? <FormFeedback>{formik.errors.credit_card_rate}</FormFeedback> : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="debit_card_rate">
                                    <FormattedMessage id="lb_debit_card_rate" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="debit_card_rate"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_debit_card_rate" })}
                                        className={formik.errors && formik.errors.debit_card_rate && "is-invalid"}
                                        {...formik.getFieldProps("debit_card_rate")}
                                        onBlur={() => updateConfigValue("debit_card_rate", formik.values.debit_card_rate)}
                                    />
                                    {formik.errors.debit_card_rate ? <FormFeedback>{formik.errors.debit_card_rate}</FormFeedback> : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="gst_rate">
                                    <FormattedMessage id="lb_gst_rate" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="gst_rate"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_gst_rate" })}
                                        className={formik.errors && formik.errors.gst_rate && "is-invalid"}
                                        {...formik.getFieldProps("gst_rate")}
                                        onBlur={() => updateConfigValue("gst_rate", formik.values.gst_rate)}
                                    />
                                    {formik.errors.gst_rate ? <FormFeedback>{formik.errors.gst_rate}</FormFeedback> : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="vat_rate">
                                    <FormattedMessage id="lb_vat_rate" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="vat_rate"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_vat_rate" })}
                                        className={formik.errors && formik.errors.vat_rate && "is-invalid"}
                                        {...formik.getFieldProps("vat_rate")}
                                        onBlur={() => updateConfigValue("vat_rate", formik.values.vat_rate)}
                                    />
                                    {formik.errors.vat_rate ? <FormFeedback>{formik.errors.vat_rate}</FormFeedback> : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="month_closing_date">
                                    <FormattedMessage id="lb_month_closing_date" />
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="month_closing_date"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={dateOptions.find((dateOption) => dateOption.value === formik.values.month_closing_date)}
                                        options={dateOptions}
                                        isClearable={false}
                                        onChange={(dateOption) => {
                                            formik.setFieldValue("month_closing_date", dateOption ? dateOption.value : null)
                                            if (dateOption) updateConfigValue("month_closing_date", dateOption.value)
                                        }}
                                    />
                                    {formik.errors.month_closing_date ? (
                                        <FormFeedback>{formik.errors.month_closing_date}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="fiscal_year_start_month">
                                    <FormattedMessage id="lb_fiscal_year_start_month" />
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="fiscal_year_start_month"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={monthOptions.find((month) => month.value === formik.values.fiscal_year_start_month)}
                                        options={monthOptions}
                                        isClearable={false}
                                        onChange={(month) => {
                                            formik.setFieldValue("fiscal_year_start_month", month ? month.value : null)
                                            if (month) updateConfigValue("fiscal_year_start_month", month.value)
                                        }}
                                    />
                                    {formik.errors.fiscal_year_start_month ? (
                                        <FormFeedback>{formik.errors.fiscal_year_start_month}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="currency">
                                    <FormattedMessage id="lb_currency" />
                                </Label>
                                <Col sm="9">
                                    <Input id="currency" disabled {...formik.getFieldProps("currency")} />
                                    {formik.touched.currency && formik.errors.currency ? (
                                        <FormFeedback>{formik.errors.currency}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="time_zone">
                                    <FormattedMessage id="lb_time_zone" />
                                </Label>
                                <Col sm="9">
                                    <Input id="time_zone" disabled {...formik.getFieldProps("time_zone")} />
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="color_code">
                                    <FormattedMessage id="lb_color_code" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="color_code"
                                        type="color"
                                        className={formik.errors && formik.errors.color_code && "is-invalid"}
                                        {...formik.getFieldProps("color_code")}
                                        onBlur={() => updateConfigValue("color_code", formik.values.color_code)}
                                    />
                                    {formik.errors.color_code ? <FormFeedback>{formik.errors.color_code}</FormFeedback> : null}
                                </Col>
                            </FormGroup>
                            <div className="mt-5 pb-5" />
                        </Form>
                    </UILoader>
                </CardBody>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    config: state.auth.user.config,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadProfile: (successHandler, errorHandler) => dispatch(loadProfile(successHandler, errorHandler)),
    updateCoreConfig: (code, value, successHandler, errorHandler) => dispatch(updateCoreConfig(code, value, successHandler, errorHandler)),
    logout: (successHandler, errorHandler) => dispatch(logout(successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(Setup)
