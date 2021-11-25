import { Fragment, useEffect, useState } from "react"
import Select from "react-select"
import Flatpickr from "react-flatpickr"
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Form, FormGroup, Input, Label, Row } from "reactstrap"
import { Formik } from "formik"
import * as yup from "yup"
import { toast, Slide } from "react-toastify"
import Breadcrumbs from "@components/breadcrumbs"

import "react-slidedown/lib/slidedown.css"
import "@styles/react/libs/flatpickr/flatpickr.scss"
import Api from "../../../utility/Api"
import SimpleToast from "@src/utility/toast-showcase/SimpleToast"
import { useParams } from "react-router"
import UILoader from "../../../@core/components/ui-loader"

const selectors = [
    { value: "", label: "Select an option" },
    { value: "DATE", label: "Date Based Working Hours" },
    { value: "DAY", label: "Day Based Working Hours" },
    { value: "HOLIDAY", label: "Holiday" }
]

const days = [
    { value: "Sunday", label: "Sunday" },
    { value: "Monday", label: "Monday" },
    { value: "Tuesday", label: "Tuesday" },
    { value: "Wednesday", label: "Wednesday" },
    { value: "Thursday", label: "Thursday" },
    { value: "Friday", label: "Friday" },
    { value: "Saturday", label: "Saturday" }
]

const invalidInputClasses = "form-control is-invalid flatpickr-input"
const validInputClasses = "form-control flatpickr-input"
const ScheduleForm = ({ history }) => {
    const [isLoading, setIsLoading] = useState(false)
    const [schedule, setSchedule] = useState({
        title: "",
        selector: "",
        from: "",
        to: "",
        day: "",
        workingShiftOne: {
            from: "",
            to: ""
        },
        workingShiftTwo: {
            from: "",
            to: ""
        },
        workingShiftThree: {
            from: "",
            to: ""
        }
    })
    const params = useParams()
    useEffect(() => {
        setIsLoading(true)
        Api.get(`/schedules/${params.sid}`)
            .then((res) => {
                setSchedule(res.data)
                setIsLoading(false)
            })
            .catch((err) => {
                setTimeout(() => {
                    toast.error(<Toast color="error" message={(err && err.data && err.data.message) || "Something went wrong"} title="Error" />, {
                        transition: Slide,
                        hideProgressBar: true,
                        autoClose: 2000
                    })
                    setIsLoading(false)
                }, 3000)
            })
    }, [])
    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Edit Schedule"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Business Hours"
                breadCrumbParent2Link="/system/business-hours"
                breadCrumbActive="Edit Schedule"
            />
            <UILoader blocking={isLoading}>
                <Card>
                    <CardHeader>
                        <CardTitle tag="h4">Basic Information</CardTitle>
                    </CardHeader>

                    <CardBody>
                        <Formik
                            onSubmit={(values, formikBag) => {
                                const payload = {
                                    title: values.title,
                                    selector: values.selector,
                                    work_hours: [values.workingShiftOne]
                                }
                                if (values.selector === "DAY") {
                                    payload["day_name"] = values.day
                                } else {
                                    payload["effective_from"] = values.from
                                    payload["effective_to"] = values.to
                                }
                                if (values.workingShiftTwo.from) {
                                    payload.work_hours.push(values.workingShiftTwo)
                                }
                                if (values.workingShiftThree.from) {
                                    payload.work_hours.push(values.workingShiftThree)
                                }
                                Api.post("/schedules", payload)
                                    .then((res) => {
                                        toast.success(<SimpleToast color="danger" message="Schedule saved successfully." title="Success" />, {
                                            transition: Slide,
                                            hideProgressBar: true,
                                            autoClose: 2000
                                        })
                                        history.push("/system/business-hours")
                                    })
                                    .catch((err) => {
                                        toast.error(
                                            <SimpleToast
                                                color="error"
                                                message={(err && err.data && err.data.message) || "Something went wrong"}
                                                title="Error"
                                            />,
                                            {
                                                transition: Slide,
                                                hideProgressBar: true,
                                                autoClose: 2000
                                            }
                                        )
                                    })
                            }}
                            initialValues={schedule}
                            validate={(values) => {
                                const errors = {}
                                const validationObject = {
                                    title: yup.string().required("This field is required"),
                                    selector: yup.string().required("This field is required"),
                                    workingShiftOne: yup.object({
                                        from: yup.string().required("This field is required"),
                                        to: yup.string().required("This field is required")
                                    })
                                }
                                if (values.selector === "DAY") {
                                    validationObject.day = yup.string().required("This field is required.")
                                } else if (values.selector && values.selector !== "DAY") {
                                    validationObject.from = yup.string().required("This field is required")
                                    validationObject.to = yup.string().required("This field is required")
                                }
                                if (values.workingShiftTwo.to || values.workingShiftTwo.from) {
                                    validationObject.workingShiftTwo = yup.object({
                                        from: yup.string().required("This field is required"),
                                        to: yup.string().required("This field is required")
                                    })
                                }
                                if (values.workingShiftThree.to || values.workingShiftThree.from) {
                                    validationObject.workingShiftThree = yup.object({
                                        from: yup.string().required("This field is required"),
                                        to: yup.string().required("This field is required")
                                    })
                                }
                                const schema = yup.object(validationObject)
                                try {
                                    schema.validateSync(values, { abortEarly: false })
                                } catch (err) {
                                    err.inner.forEach((er) => {
                                        errors[er.path] = er.message
                                    })
                                }
                                return errors
                            }}
                            enableReinitialize={true}
                        >
                            {({ values, errors, handleBlur, handleChange, handleSubmit, setFieldValue }) => (
                                <Form onSubmit={handleSubmit}>
                                    <FormGroup row>
                                        <Label sm="3" for="name">
                                            Title
                                        </Label>
                                        <Col sm="9">
                                            <Input
                                                value={values.title}
                                                type="text"
                                                name="title"
                                                id="title"
                                                placeholder="Title"
                                                onChange={handleChange}
                                                className={errors && errors.title && "is-invalid"}
                                            />
                                            {errors && errors.title && <small className="text-danger">{errors.title}</small>}
                                        </Col>
                                    </FormGroup>
                                    <FormGroup row>
                                        <Label sm="3" for="selector">
                                            Type
                                        </Label>
                                        <Col sm="9">
                                            <Select
                                                id="selector"
                                                name="selector"
                                                className="react-select"
                                                classNamePrefix="select"
                                                value={selectors.find((s) => s.value === values.selector)}
                                                options={selectors}
                                                isClearable={false}
                                                onChange={(selector) => {
                                                    setFieldValue("selector", selector.value)
                                                }}
                                                className={errors && errors.selector && "is-invalid"}
                                            />
                                            {errors && errors.selector && <small className="text-danger">{errors.selector}</small>}
                                        </Col>
                                    </FormGroup>
                                    {values.selector && values.selector !== "DAY" && (
                                        <>
                                            <FormGroup row>
                                                <Label sm="3" for="from">
                                                    Effective From
                                                </Label>
                                                <Col sm="9">
                                                    <Flatpickr
                                                        value={values.from ? new Date(values.from) : ""}
                                                        id="from"
                                                        name="from"
                                                        onChange={(date) => setFieldValue("from", date[0].toLocaleDateString())}
                                                        className={errors && errors.from ? invalidInputClasses : validInputClasses}
                                                    />
                                                    {errors && errors.from && <small className="text-danger">{errors.from}</small>}
                                                </Col>
                                            </FormGroup>

                                            <FormGroup row>
                                                <Label sm="3" for="to">
                                                    Effective Till
                                                </Label>
                                                <Col sm="9">
                                                    <Flatpickr
                                                        multiple
                                                        value={values.to ? new Date(values.to) : ""}
                                                        id="to"
                                                        name="to"
                                                        onChange={(date) => {
                                                            setFieldValue("to", date[0].toLocaleDateString())
                                                        }}
                                                        className={errors && errors.to ? invalidInputClasses : validInputClasses}
                                                    />
                                                    {errors && errors.to && <small className="text-danger">{errors.to}</small>}
                                                </Col>
                                            </FormGroup>
                                        </>
                                    )}
                                    {values.selector === "DAY" && (
                                        <FormGroup row>
                                            <Label sm="3" for="day">
                                                Day
                                            </Label>
                                            <Col sm="9">
                                                <Select
                                                    id="day"
                                                    name="day"
                                                    className="react-select"
                                                    classNamePrefix="select"
                                                    value={days.find((day) => day.value === values.day)}
                                                    options={days}
                                                    isClearable={false}
                                                    onChange={(day) => {
                                                        setFieldValue("day", day.value)
                                                    }}
                                                    className={errors && errors.day && "is-invalid"}
                                                />
                                                {errors && errors.day && <small className="text-danger">{errors.day}</small>}
                                            </Col>
                                        </FormGroup>
                                    )}
                                    <CardTitle tag="h4" className="mt-3">
                                        Timings
                                    </CardTitle>

                                    <FormGroup row>
                                        <Label sm="3">Working Shift One</Label>
                                        <Col sm="9">
                                            <Row className="justify-content-between align-items-center">
                                                <Col md={4}>
                                                    <Flatpickr
                                                        value={values.workingShiftOne.from}
                                                        name="workingShiftOne.from"
                                                        id={`animation-item-name-0`}
                                                        options={{
                                                            enableTime: true,
                                                            noCalendar: true,
                                                            dateFormat: "H:i",
                                                            time_24hr: true
                                                        }}
                                                        onChange={(time) => {
                                                            if (!time.length) {
                                                                setFieldValue("workingShiftOne.from", "")
                                                                return
                                                            }
                                                            let hours = time[0].getHours()
                                                            let minutes = time[0].getMinutes()
                                                            hours = hours < 10 ? `0${hours}` : hours
                                                            minutes = minutes < 10 ? `0${minutes}` : minutes
                                                            setFieldValue("workingShiftOne.from", `${hours}:${minutes}:00`)
                                                        }}
                                                        className={errors && errors["workingShiftOne.from"] ? invalidInputClasses : validInputClasses}
                                                    />
                                                    {errors && errors["workingShiftOne.from"] && (
                                                        <small className="text-danger">{errors["workingShiftOne.from"]}</small>
                                                    )}
                                                </Col>
                                                <Col md={1}>
                                                    <div className="d-flex justify-content-center">
                                                        <Label for={`animation-to-0`}>To</Label>
                                                    </div>
                                                </Col>
                                                <Col md={4}>
                                                    <Flatpickr
                                                        value={values.workingShiftOne.to}
                                                        name="workingShiftOne.to"
                                                        id="workingShiftOne-to"
                                                        options={{
                                                            enableTime: true,
                                                            noCalendar: true,
                                                            dateFormat: "H:i",
                                                            time_24hr: true
                                                        }}
                                                        onChange={(time) => {
                                                            if (!time.length) {
                                                                setFieldValue("workingShiftOne.to", "")
                                                                return
                                                            }
                                                            let hours = time[0].getHours()
                                                            let minutes = time[0].getMinutes()
                                                            hours = hours < 10 ? `0${hours}` : hours
                                                            minutes = minutes < 10 ? `0${minutes}` : minutes
                                                            setFieldValue("workingShiftOne.to", `${hours}:${minutes}:00`)
                                                        }}
                                                        className={errors && errors["workingShiftOne.to"] ? invalidInputClasses : validInputClasses}
                                                    />
                                                    {errors && errors["workingShiftOne.to"] && (
                                                        <small className="text-danger">{errors["workingShiftOne.to"]}</small>
                                                    )}
                                                </Col>
                                                <Col md={3}></Col>
                                            </Row>
                                        </Col>
                                    </FormGroup>
                                    <FormGroup row>
                                        <Label sm="3">Working Shift Two</Label>
                                        <Col sm="9">
                                            <Row className="justify-content-between align-items-center">
                                                <Col md={4}>
                                                    <Flatpickr
                                                        value={values.workingShiftTwo.from}
                                                        name="workingShiftTwo.from"
                                                        id="workingShiftTwo-from"
                                                        options={{
                                                            enableTime: true,
                                                            noCalendar: true,
                                                            dateFormat: "H:i",
                                                            time_24hr: true
                                                        }}
                                                        onChange={(time) => {
                                                            if (!time.length) {
                                                                setFieldValue("workingShiftTwo.from", "")
                                                                return
                                                            }
                                                            let hours = time[0].getHours()
                                                            let minutes = time[0].getMinutes()
                                                            hours = hours < 10 ? `0${hours}` : hours
                                                            minutes = minutes < 10 ? `0${minutes}` : minutes
                                                            setFieldValue("workingShiftTwo.from", `${hours}:${minutes}:00`)
                                                        }}
                                                        className={errors && errors["workingShiftTwo.from"] ? invalidInputClasses : validInputClasses}
                                                    />
                                                    {errors && errors["workingShiftTwo.from"] && (
                                                        <small className="text-danger">{errors["workingShiftTwo.from"]}</small>
                                                    )}
                                                </Col>
                                                <Col md={1}>
                                                    <div className="d-flex justify-content-center">
                                                        <Label for={`animation-to-1`}>To</Label>
                                                    </div>
                                                </Col>
                                                <Col md={4}>
                                                    <Flatpickr
                                                        value={values.workingShiftTwo.to}
                                                        name="workingShiftTwo.to"
                                                        id="workingShiftTwo-to"
                                                        options={{
                                                            enableTime: true,
                                                            noCalendar: true,
                                                            dateFormat: "H:i",
                                                            time_24hr: true
                                                        }}
                                                        onChange={(time) => {
                                                            if (!time.length) {
                                                                setFieldValue("workingShiftTwo.to", "")
                                                                return
                                                            }
                                                            let hours = time[0].getHours()
                                                            let minutes = time[0].getMinutes()
                                                            hours = hours < 10 ? `0${hours}` : hours
                                                            minutes = minutes < 10 ? `0${minutes}` : minutes
                                                            setFieldValue("workingShiftTwo.to", `${hours}:${minutes}:00`)
                                                        }}
                                                        className={errors && errors["workingShiftTwo.to"] ? invalidInputClasses : validInputClasses}
                                                    />
                                                    {errors && errors["workingShiftTwo.to"] && (
                                                        <small className="text-danger">{errors["workingShiftTwo.to"]}</small>
                                                    )}
                                                </Col>
                                                <Col md={3}>
                                                    <Button.Ripple
                                                        color="secondary"
                                                        onClick={(e) => {
                                                            setFieldValue("workingShiftTwo", {
                                                                from: "",
                                                                to: ""
                                                            })
                                                        }}
                                                        outline
                                                    >
                                                        Reset
                                                    </Button.Ripple>
                                                </Col>
                                            </Row>
                                        </Col>
                                    </FormGroup>
                                    <FormGroup row>
                                        <Label sm="3" htmlFor="animation-item-name-2">
                                            Working Shift Three
                                        </Label>
                                        <Col sm="9">
                                            <Row className="justify-content-between align-items-center">
                                                <Col md={4}>
                                                    <Flatpickr
                                                        value={values.workingShiftThree.from}
                                                        name="workingShiftThree.from"
                                                        id="workingShiftThree-from"
                                                        options={{
                                                            enableTime: true,
                                                            noCalendar: true,
                                                            dateFormat: "H:i",
                                                            time_24hr: true
                                                        }}
                                                        onChange={(time) => {
                                                            if (!time.length) {
                                                                setFieldValue("workingShiftThree.from", "")
                                                                return
                                                            }
                                                            let hours = time[0].getHours()
                                                            let minutes = time[0].getMinutes()
                                                            hours = hours < 10 ? `0${hours}` : hours
                                                            minutes = minutes < 10 ? `0${minutes}` : minutes
                                                            setFieldValue("workingShiftThree.from", `${hours}:${minutes}:00`)
                                                        }}
                                                        className={
                                                            errors && errors["workingShiftThree.from"] ? invalidInputClasses : validInputClasses
                                                        }
                                                    />
                                                    {errors && errors["workingShiftThree.from"] && (
                                                        <small className="text-danger">{errors["workingShiftThree.from"]}</small>
                                                    )}
                                                </Col>
                                                <Col md={1}>
                                                    <div className="d-flex justify-content-center">
                                                        <Label for={`animation-to-2`}>To</Label>
                                                    </div>
                                                </Col>
                                                <Col md={4}>
                                                    <Flatpickr
                                                        value={values.workingShiftThree.to}
                                                        name="workingShiftThree.to"
                                                        id="workingShiftThree-to"
                                                        options={{
                                                            enableTime: true,
                                                            noCalendar: true,
                                                            dateFormat: "H:i",
                                                            time_24hr: true
                                                        }}
                                                        onChange={(time) => {
                                                            if (!time.length) {
                                                                setFieldValue("workingShiftThree.to", "")
                                                                return
                                                            }
                                                            let hours = time[0].getHours()
                                                            let minutes = time[0].getMinutes()
                                                            hours = hours < 10 ? `0${hours}` : hours
                                                            minutes = minutes < 10 ? `0${minutes}` : minutes
                                                            setFieldValue("workingShiftThree.to", `${hours}:${minutes}:00`)
                                                        }}
                                                        className={errors && errors["workingShiftThree.to"] ? invalidInputClasses : validInputClasses}
                                                    />
                                                    {errors && errors["workingShiftThree.to"] && (
                                                        <small className="text-danger">{errors["workingShiftThree.to"]}</small>
                                                    )}
                                                </Col>
                                                <Col md={3}>
                                                    <Button.Ripple
                                                        color="secondary"
                                                        onClick={(e) => {
                                                            setFieldValue("workingShiftThree", {
                                                                from: "",
                                                                to: ""
                                                            })
                                                        }}
                                                        outline
                                                    >
                                                        Reset
                                                    </Button.Ripple>
                                                </Col>
                                            </Row>
                                        </Col>
                                    </FormGroup>
                                    <Col sm={12}>
                                        <hr />
                                    </Col>
                                    <FormGroup className="mb-0" row>
                                        <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                            <div className="mr-1">
                                                <Button.Ripple color="primary" type="submit" disabled={!schedule.id}>
                                                    Save Schedule
                                                </Button.Ripple>
                                            </div>
                                        </Col>
                                    </FormGroup>
                                </Form>
                            )}
                        </Formik>
                    </CardBody>
                </Card>
            </UILoader>
        </Fragment>
    )
}
export default ScheduleForm
