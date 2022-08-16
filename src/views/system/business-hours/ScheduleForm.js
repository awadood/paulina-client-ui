// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useParams } from "react-router"
import Flatpickr from "react-flatpickr"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { HelpCircle, X } from "react-feather"
import { Button, Card, CardHeader, CardTitle, CardBody, Col, Form, FormFeedback, Input, Label, Row, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import moment from "moment"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner, SmallSpinner } from "@src/views/util/spinner"
import { createSchedule, findSchedule, updateSchedule } from "@store/schedules"
import { overlayColor } from "@utils"
import { DAYS, SELECTORS } from "./constants"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_SCHEDULES, ROUTE_SYSTEM } from "@src/router/routes/Modules"

import "@styles/react/libs/flatpickr/flatpickr.scss"
import "react-slidedown/lib/slidedown.css"

yup.setLocale(MESSAGES)

const invalid = "form-control is-invalid flatpickr-input"
const valid = "form-control flatpickr-input"

const ScheduleForm = (props) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const params = useParams()
    const [workingShiftsError, setWorkingShiftsError] = useState("")
    const [formikInitialValues, setFormikInitialValues] = useState({
        title: "",
        selector: "",
        effective: "",
        effective_from: "",
        effective_to: "",
        day_name: "",
        work_hours: [],
        work_hours_0: { start_time: "", end_time: "" },
        work_hours_1: { start_time: "", end_time: "" },
        work_hours_2: { start_time: "", end_time: "" }
    })

    const handleCreateOrUpdateSchedule = (/*{ payload, response }*/) => {
        navigate(ROUTE_SYSTEM_SCHEDULES)

        let messageId = "msg_created"
        if (params.scheduleId > 0) {
            messageId = "msg_updated"
        }
        toast.success(t(messageId))
    }

    const handleFindSchedule = ({ response }) => {
        const schedule = response.data
        if (schedule) {
            const workHours0 = {
                start_time: [moment(schedule.work_hours[0].start_time, "HH:mm").toDate()],
                end_time: [moment(schedule.work_hours[0].end_time, "HH:mm").toDate()]
            }
            const workHours1 = schedule.work_hours[1] && {
                start_time: [moment(schedule.work_hours[1].start_time, "HH:mm").toDate()],
                end_time: [moment(schedule.work_hours[1].end_time, "HH:mm").toDate()]
            }
            const workHours2 = schedule.work_hours[2] && {
                start_time: [moment(schedule.work_hours[2].start_time, "HH:mm").toDate()],
                end_time: [moment(schedule.work_hours[2].end_time, "HH:mm").toDate()]
            }
            setFormikInitialValues({
                id: schedule.id,
                title: schedule.title,
                selector: schedule.selector,
                effective: [moment(schedule.effective_from).toDate(), moment(schedule.effective_to).toDate()],
                effective_from: "",
                effective_to: "",
                day_name: schedule.day_name,
                work_hours: [],
                work_hours_0: workHours0,
                work_hours_1: workHours1 || { start_time: "", end_time: "" },
                work_hours_2: workHours2 || { start_time: "", end_time: "" }
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validate: (values) => {
            const errors = {}
            const selectors = [...SELECTORS, "DEFAULT"]
            const validationObject = {
                title: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
                selector: yup.string().oneOf(selectors).required()
            }
            if (values.selector === "DAY") {
                validationObject.day_name = yup.string().oneOf(DAYS).required()
            }
            if (values.selector === "DATE" || values.selector === "HOLIDAY") {
                validationObject.effective = yup.array().min(2)
            }
            if (values.selector !== "HOLIDAY") {
                validationObject.work_hours_0 = yup.object().shape({
                    start_time: yup.date().required(),
                    end_time: yup.date().required()
                })
                if (values.work_hours_1.start_time || values.work_hours_1.end_time) {
                    validationObject.work_hours_1 = yup.object().shape({
                        start_time: yup.date().required(),
                        end_time: yup.date().required()
                    })
                }
                if (values.work_hours_2.start_time || values.work_hours_2.end_time) {
                    validationObject.work_hours_2 = yup.object().shape({
                        start_time: yup.date().required(),
                        end_time: yup.date().required()
                    })
                }
            }
            const schema = yup.object(validationObject)
            try {
                schema.validateSync(values, { abortEarly: false })
            } catch (err) {
                err.inner.forEach((er) => {
                    console.log(er)
                    errors[er.path] = er.message
                })
            }
            return errors
        },

        onSubmit: (values, { setErrors }) => {
            values.effective_from = values.effective[0] === null ? null : moment(values.effective[0]).format("YYYY-MM-DD")
            values.effective_to = values.effective[1] === null ? null : moment(values.effective[1]).format("YYYY-MM-DD")
            if (values.work_hours_0.start_time && values.work_hours_0.end_time) {
                values.work_hours = [
                    {
                        start_time: moment(values.work_hours_0.start_time[0]).format("HH:mm:ss"),
                        end_time: moment(values.work_hours_0.end_time[0]).format("HH:mm:ss")
                    }
                ]
            }
            if (values.work_hours_1.start_time && values.work_hours_1.end_time) {
                values.work_hours.push({
                    start_time: moment(values.work_hours_1.start_time[0]).format("HH:mm:ss"),
                    end_time: moment(values.work_hours_1.end_time[0]).format("HH:mm:ss")
                })
            }
            if (values.work_hours_2.start_time && values.work_hours_2.end_time) {
                values.work_hours.push({
                    start_time: moment(values.work_hours_2.start_time[0]).format("HH:mm:ss"),
                    end_time: moment(values.work_hours_2.end_time[0]).format("HH:mm:ss")
                })
            }
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)

                if (error.status === 423) {
                    console.log("setting error")
                    console.log(error.data.message)
                    setWorkingShiftsError(error.data.message)
                }
            }
            console.log(values)
            if (params.scheduleId > 0) {
                props.updateSchedule(values, handleCreateOrUpdateSchedule, handleValidationErrors)
            } else {
                props.createSchedule(values, handleCreateOrUpdateSchedule, handleValidationErrors)
            }
        }
    })

    const dayOptions = []
    DAYS.map(function (day) {
        dayOptions.push({ value: day, label: t(`lb_bh_${day.toLowerCase()}`) })
    })

    useEffect(() => {
        if (params.scheduleId > 0) {
            props.findSchedule(params.scheduleId, handleFindSchedule, null)
        }
    }, [])

    const WorkingShift = ({ index }) => (
        <Row className="mb-2">
            <Label sm="3">
                <Trans i18nKey={`lb_bh_work_hours_${index + 1}`} />
                {index > 0 && (
                    <small className="ms-50 me-50 text-dark">
                        <Trans i18nKey="lb_bh_work_hours_optional" />
                    </small>
                )}
            </Label>
            <Col sm="9">
                <Row className="justify-content-between align-items-center">
                    <Col md={4}>
                        <Flatpickr
                            id={`work_hours_${index}.start_time`}
                            value={formik.values[`work_hours_${index}`].start_time}
                            options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                            onChange={(time) => time && formik.setFieldValue(`work_hours_${index}.start_time`, time)}
                            className={formik.errors && formik.errors[`work_hours_${index}.start_time`] ? invalid : valid}
                        />
                        <FormFeedback>{formik.errors && formik.errors[`work_hours_${index}.start_time`]}</FormFeedback>
                    </Col>
                    <Col md={1}>
                        <div className="d-flex justify-content-center">
                            <Label>
                                <Trans i18nKey="lb_bh_work_hours_to" />
                            </Label>
                        </div>
                    </Col>
                    <Col md={4}>
                        <Flatpickr
                            id={`work_hours_${index}.end_time`}
                            value={formik.values[`work_hours_${index}`].end_time}
                            options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                            onChange={(time) => time && formik.setFieldValue(`work_hours_${index}.end_time`, time)}
                            className={formik.errors && formik.errors[`work_hours_${index}.end_time`] ? invalid : valid}
                        />
                        <FormFeedback>{formik.errors && formik.errors[`work_hours_${index}.end_time`]}</FormFeedback>
                    </Col>

                    <Col md={3}>
                        <Button
                            color="flat-primary"
                            onClick={() => formik.setFieldValue(`work_hours_${index}`, { start_time: "", end_time: "" })}
                        >
                            <Trans i18nKey="btn_clear" />
                        </Button>
                    </Col>
                </Row>
            </Col>
        </Row>
    )

    const Selector = ({ selector }) => {
        const selectorOptions = []
        if (selector === "DEFAULT") {
            selectorOptions.push({ value: "DEFAULT", label: t("lb_bh_selector_default") })
        } else {
            SELECTORS.map(function (selector) {
                selectorOptions.push({ value: selector, label: t(`lb_bh_selector_${selector.toLowerCase()}`) })
            })
        }

        return (
            <Select
                id="selector"
                className={`react-select ${formik.errors && formik.errors.selector && "is-invalid"}`}
                classNamePrefix="select"
                value={selectorOptions.find((option) => option.value === formik.values.selector)}
                options={selectorOptions}
                isClearable={false}
                onChange={(selectorOption) => selectorOption && formik.setFieldValue("selector", selectorOption.value)}
            />
        )
    }

    return (
        <Fragment>
            <Breadcrumbs
                title={t("system_schedules")}
                data={[
                    { title: t("system"), link: ROUTE_SYSTEM },
                    { title: t("system_schedules"), link: ROUTE_SYSTEM_SCHEDULES },
                    { title: t("lb_definition") }
                ]}
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{t("lb_bh_info")}</CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <Row className="mb-1">
                                <Label sm="3" for="title">
                                    <Trans i18nKey="lb_bh_title" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="title"
                                        placeholder={t("lb_bh_title")}
                                        className={formik.errors && formik.errors.title && "is-invalid"}
                                        {...formik.getFieldProps("title")}
                                    />
                                    <FormFeedback>{formik.errors && formik.errors.title}</FormFeedback>
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="selector">
                                    <Trans i18nKey="lb_bh_selector" />
                                </Label>
                                <Col sm="9">
                                    <Selector selector={formik.values.selector} />
                                    <FormFeedback>{formik.errors && formik.errors.selector}</FormFeedback>
                                </Col>
                            </Row>

                            {(formik.values.selector === "DATE" || formik.values.selector === "HOLIDAY") && (
                                <Row className="mb-1">
                                    <Label sm="3" for="effective">
                                        <Trans i18nKey="lb_bh_effective_from" />
                                        <HelpCircle size={17} className="ms-1" id="effective_dates_help" />
                                        <UncontrolledTooltip placement="top" target="effective_dates_help">
                                            <Trans i18nKey="tt_effective_dates_help" />
                                        </UncontrolledTooltip>
                                    </Label>
                                    <Col sm="9">
                                        <Flatpickr
                                            id="effective"
                                            options={{ dateFormat: "F j, Y", minDate: "today", mode: "range" }}
                                            value={formik.values.effective ? formik.values.effective : ""}
                                            onChange={(date) => date && formik.setFieldValue("effective", date)}
                                            className={formik.errors && formik.errors.effective ? invalid : valid}
                                        />
                                        <FormFeedback>{formik.errors && formik.errors.effective}</FormFeedback>
                                    </Col>
                                </Row>
                            )}

                            {formik.values.selector === "DAY" && (
                                <Row className="mb-1">
                                    <Label sm="3" for="day_name">
                                        <Trans i18nKey="lb_bh_day_name" />
                                    </Label>
                                    <Col sm="9">
                                        <Select
                                            id="day_name"
                                            className={`react-select ${formik.errors && formik.errors.day_name && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={dayOptions.find((option) => option.value === formik.values.day_name)}
                                            options={dayOptions}
                                            isClearable={false}
                                            onChange={(option) => option && formik.setFieldValue("day_name", option.value)}
                                        />
                                        <FormFeedback>{formik.errors && formik.errors.day_name}</FormFeedback>
                                    </Col>
                                </Row>
                            )}

                            <CardTitle tag="h4" className="mt-3">
                                {t("lb_bh_timing")}
                            </CardTitle>

                            {workingShiftsError && (
                                <Row>
                                    <Col sm={{ size: 9, offset: 3 }} className="mb-1">
                                        <div className="text-danger">{`*** ${workingShiftsError}`}</div>
                                    </Col>
                                </Row>
                            )}

                            <WorkingShift index={0} />
                            <WorkingShift index={1} />
                            <WorkingShift index={2} />

                            <Row className="mb-2 mt-3">
                                <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                    <Button color="primary" type="submit" disabled={props.api.loading}>
                                        {props.api.loading && <SmallSpinner />}
                                        <Trans i18nKey="btn_save" />
                                    </Button>
                                </Col>
                            </Row>
                        </Form>
                    </UILoader>
                </CardBody>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    schedules: state.schedules,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createSchedule: (payload, successHandler, errorHandler) => dispatch(createSchedule(payload, successHandler, errorHandler)),
    updateSchedule: (payload, successHandler, errorHandler) => dispatch(updateSchedule(payload, successHandler, errorHandler)),
    findSchedule: (payload, successHandler, errorHandler) => dispatch(findSchedule(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(ScheduleForm)
