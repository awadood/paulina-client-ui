// ** React Imports
import { Fragment, useEffect, useState } from "react"
import Select from "react-select"
import { connect } from "react-redux"
import { Trans, useTranslation } from "react-i18next"
import { useFormik } from "formik"
import { Alert, Card, CardBody, FormFeedback, Row, Col, Input, InputGroup, InputGroupText, Form, Label } from "reactstrap"
import * as yup from "yup"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import { loadProfile, updateCoreConfig } from "@store/auth"
import { overlayColor } from "@utils"
import { MONTHS } from "../users/constants"
import { MESSAGES } from "@src/utility/validation"
import { ROUTE_SYSTEM } from "@src/router/routes/Modules"

yup.setLocale(MESSAGES)

const Setup = (props) => {
    const { t } = useTranslation()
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
            time_slot_length: yup.number().required().positive().integer().test("", t("msg_duration"), function (value) {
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
        if (error.status === 422) formik.setErrors({ [payload.config_code]: error.data.errors.config_value })
    }

    const MySwal = withReactContent(Swal)
    const handleConfigUpdated = (/*{ payload, response }*/) => {
        return MySwal.fire({
            title: t("msg_updated"),
            icon: "success",
            customClass: {
                confirmButton: "btn btn-success"
            },
            buttonsStyling: false
        })
    }

    const updateConfigValue = (code, value) => {
        if (props.config[code.toUpperCase()] !== value) {
            props.updateCoreConfig(code, value, handleConfigUpdated, handleValidationErrors)
        }
    }

    const timeslotOptions = []
    timeslotOptions.push({ value: 5, label: "5 minutes" })
    timeslotOptions.push({ value: 10, label: "10 minutes" })
    timeslotOptions.push({ value: 15, label: "15 minutes" })
    timeslotOptions.push({ value: 20, label: "20 minutes" })
    timeslotOptions.push({ value: 25, label: "25 minutes" })
    timeslotOptions.push({ value: 30, label: "30 minutes" })

    const dateOptions = []
    for (let i = 1; i <= 30; i++) {
        dateOptions.push({ value: i.toLocaleString("en-US", { minimumIntegerDigits: 2 }), label: i })
    }

    const monthOptions = []
    MONTHS.map((month) => {
        monthOptions.push({ value: month, label: t(`lb_month_${month}`) })
    })

    useEffect(() => {
        props.loadProfile(handleLoadProfile, null)
    }, [])

    return (
        <Fragment>
            <Breadcrumbs title={t("system_setup")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("system_setup") }]} />

            <Card>
                <CardBody>
                    <Alert color="warning">
                        <h4 className="alert-heading">
                            <Trans i18nKey="lb_warning" />
                        </h4>
                        <div className="alert-body">
                            <Trans i18nKey="lb_warning_desc" />
                        </div>
                    </Alert>

                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                        <Form>
                            <Row className="mb-1">
                                <Label sm="3" for="time_slot_length">
                                    <Trans i18nKey="lb_time_slot_length" />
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
                                    <FormFeedback>{formik.errors.time_slot_length}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="credit_card_rate">
                                    <Trans i18nKey="lb_credit_card_rate" />
                                </Label>
                                <Col sm="9">
                                    <InputGroup>
                                        <InputGroupText>%</InputGroupText>
                                        <Input
                                            id="credit_card_rate"
                                            type="number"
                                            placeholder={t("ph_credit_card_rate")}
                                            className={formik.errors && formik.errors.credit_card_rate && "is-invalid"}
                                            {...formik.getFieldProps("credit_card_rate")}
                                            onBlur={() => updateConfigValue("credit_card_rate", formik.values.credit_card_rate)}
                                        />
                                    </InputGroup>
                                    <FormFeedback>{formik.errors.credit_card_rate}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="debit_card_rate">
                                    <Trans i18nKey="lb_debit_card_rate" />
                                </Label>
                                <Col sm="9">
                                    <InputGroup>
                                        <InputGroupText>%</InputGroupText>
                                        <Input
                                            id="debit_card_rate"
                                            type="number"
                                            placeholder={t("ph_debit_card_rate")}
                                            className={formik.errors && formik.errors.debit_card_rate && "is-invalid"}
                                            {...formik.getFieldProps("debit_card_rate")}
                                            onBlur={() => updateConfigValue("debit_card_rate", formik.values.debit_card_rate)}
                                        />
                                    </InputGroup>
                                    <FormFeedback>{formik.errors.debit_card_rate}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="gst_rate">
                                    <Trans i18nKey="lb_gst_rate" />
                                </Label>
                                <Col sm="9">
                                    <InputGroup>
                                        <InputGroupText>%</InputGroupText>
                                        <Input
                                            id="gst_rate"
                                            type="number"
                                            placeholder={t("ph_gst_rate")}
                                            className={formik.errors && formik.errors.gst_rate && "is-invalid"}
                                            {...formik.getFieldProps("gst_rate")}
                                            onBlur={() => updateConfigValue("gst_rate", formik.values.gst_rate)}
                                        />
                                    </InputGroup>
                                    <FormFeedback>{formik.errors.gst_rate}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="vat_rate">
                                    <Trans i18nKey="lb_vat_rate" />
                                </Label>
                                <Col sm="9">
                                    <InputGroup>
                                        <InputGroupText>%</InputGroupText>
                                        <Input
                                            id="vat_rate"
                                            type="number"
                                            placeholder={t("ph_vat_rate")}
                                            className={formik.errors && formik.errors.vat_rate && "is-invalid"}
                                            {...formik.getFieldProps("vat_rate")}
                                            onBlur={() => updateConfigValue("vat_rate", formik.values.vat_rate)}
                                        />
                                    </InputGroup>
                                    <FormFeedback>{formik.errors.vat_rate}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="month_closing_date">
                                    <Trans i18nKey="lb_month_closing_date" />
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="month_closing_date"
                                        className={`react-select ${formik.errors && formik.errors.month_closing_date && "is-invalid"}`}
                                        classNamePrefix="select"
                                        value={dateOptions.find((dateOption) => dateOption.value === formik.values.month_closing_date)}
                                        options={dateOptions}
                                        isClearable={false}
                                        onChange={(dateOption) => {
                                            formik.setFieldValue("month_closing_date", dateOption ? dateOption.value : null)
                                            if (dateOption) updateConfigValue("month_closing_date", dateOption.value)
                                        }}
                                    />
                                    <FormFeedback>{formik.errors.month_closing_date}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="fiscal_year_start_month">
                                    <Trans i18nKey="lb_fiscal_year_start_month" />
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
                                    <FormFeedback>{formik.errors.fiscal_year_start_month}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="currency">
                                    <Trans i18nKey="lb_currency" />
                                </Label>
                                <Col sm="9">
                                    <Input id="currency" disabled {...formik.getFieldProps("currency")} />
                                    <FormFeedback>{formik.errors.currency}</FormFeedback>
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="time_zone">
                                    <Trans i18nKey="lb_time_zone" />
                                </Label>
                                <Col sm="9">
                                    <Input id="time_zone" disabled {...formik.getFieldProps("time_zone")} />
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="color_code">
                                    <Trans i18nKey="lb_color_code" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="color_code"
                                        type="color"
                                        className={formik.errors && formik.errors.color_code && "is-invalid"}
                                        {...formik.getFieldProps("color_code")}
                                        onBlur={() => updateConfigValue("color_code", formik.values.color_code)}
                                    />
                                    <FormFeedback>{formik.errors.color_code}</FormFeedback>
                                </Col>
                            </Row>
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
