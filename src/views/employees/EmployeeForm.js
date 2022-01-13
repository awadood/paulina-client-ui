// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import makeAnimated from "react-select/animated"
import { useParams } from "react-router"
import Flatpickr from "react-flatpickr"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { HelpCircle } from "react-feather"
import {
    Button,
    Card,
    CardHeader,
    CardTitle,
    CardBody,
    Col,
    CustomInput,
    Form,
    FormFeedback,
    FormGroup,
    Input,
    Label,
    Row,
    Spinner,
    UncontrolledTooltip
} from "reactstrap"

// ** Extensions Imports
import moment from "moment"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import { createEmployee, findEmployee, updateEmployee } from "@store/employees"
import { loadServices } from "@store/services"
import { createToast } from "@store/toasts"
import ToastShowcase from "@src/utility/toast-showcase"
import { overlayColor, selectThemeColors } from "@utils"
import { EDUCATION_LEVELS, GENDERS, USER_STATUSES, CURRENCIES } from "../system/users/constants"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { ROUTE_EMPLOYEES, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

import "@styles/react/libs/flatpickr/flatpickr.scss"
import "react-slidedown/lib/slidedown.css"

yup.setLocale(MESSAGES)

const invalid = "form-control is-invalid flatpickr-input"
const valid = "form-control flatpickr-input"

const EmployeeForm = (props) => {
    const intl = useIntl()
    const params = useParams()
    const animatedComponents = makeAnimated()
    const [formikInitialValues, setFormikInitialValues] = useState({
        resident_id: "",
        legal_name: "",
        calling_name: "",
        legal_designation: "",
        dob: "",
        nationality: "",
        contact_number: "",
        has_dependants: true,
        employee_number: "",
        joining_date: "",
        termination_date: "",
        termination_reason: "",
        email: "",
        address: "",
        emergency_contact_person: "",
        emergency_contact_number: "",
        additional_info: "",
        photo: "",
        specialist: "",
        services: "",
        gender: "Female",
        department_id: "",
        education_level_id: 2, //high school
        designation_id: ""
    })

    const handleCreateOrUpdateEmployee = ({ payload, response }) => {
        props.history.push(ROUTE_EMPLOYEES)

        let messageId = "msg_created"
        if (params.employeeId > 0) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
    }

    const handleFindEmployee = ({ response }) => {
        const employee = response.data
        if (employee) {
            const services = []
            employee.services.map(function (service) {
                services.push({ value: service.id, label: service.name })
            })
            setFormikInitialValues({
                id: employee.id,
                resident_id: employee.resident_id,
                legal_name: employee.legal_name,
                calling_name: employee.calling_name || "",
                legal_designation: employee.legal_designation || "",
                dob: employee.dob ? [moment(employee.dob).toDate()] : "",
                nationality: employee.nationality || "",
                contact_number: employee.contact_number,
                has_dependants: employee.has_dependants || "",
                employee_number: employee.employee_number || "",
                joining_date: employee.joining_date ? [moment(employee.joining_date).toDate()] : "",
                termination_date: employee.termination_date ? [moment(employee.termination_date).toDate()] : "",
                termination_reason: employee.termination_reason || "",
                email: employee.email || "",
                address: employee.address || "",
                emergency_contact_person: employee.emergency_contact_person || "",
                emergency_contact_number: employee.emergency_contact_number || "",
                additional_info: employee.additional_info || "",
                photo: employee.photo || "",
                specialist: employee.specialist,
                services,
                gender: employee.gender,
                department_id: employee.department_id,
                education_level_id: employee.education_level_id,
                designation_id: employee.designation_id
            })
        }
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            resident_id: yup.string().required().min(STR_MIN_LENGTH),
            legal_name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            calling_name: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            legal_designation: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            dob: yup.date().nullable(),
            nationality: yup.string().required(),
            contact_number: yup.string().required(),
            has_dependants: yup.boolean().required(),
            employee_number: yup.string().nullable(),
            joining_date: yup.date().nullable(),
            termination_date: yup.date().nullable(),
            termination_reason: yup.string().nullable(),
            email: yup.string().nullable(),
            address: yup.string().nullable(),
            emergency_contact_person: yup.string().nullable(),
            emergency_contact_number: yup.string().nullable(),
            additional_info: yup.string().nullable(),
            photo: yup.string().nullable(),
            specialist: yup.boolean().required(),
            services: yup.array().when("specialist", { is: true, then: yup.array().min(1).required()}),
            gender: yup.string().required(),
            department_id: yup.number().integer().required(),
            education_level_id: yup.number().integer().required(),
            designation_id: yup.string().required()
        }),
        onSubmit: (values, { setErrors }) => {
            const formData = JSON.parse(JSON.stringify(values))
            formData.joining_date = values.joining_date ? moment(values.joining_date[0]).format("YYYY-MM-DD") : ""
            formData.dob = values.dob ? moment(values.dob[0]).format("YYYY-MM-DD") : ""
            formData.termination_date = values.termination_date ? moment(values.termination_date[0]).format("YYYY-MM-DD") : ""
            const selectedServices = []
            values.services?.map(function(serviceOption) {
                selectedServices.push(serviceOption.value)
            })

            formData.services = selectedServices
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (params.employeeId > 0) {
                props.updateEmployee(formData, handleCreateOrUpdateEmployee, handleValidationErrors)
            } else {
                props.createEmployee(formData, handleCreateOrUpdateEmployee, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const genderOptions = []
    GENDERS.map((gender) => {
        genderOptions.push({ value: gender, label: intl.formatMessage({ id: `lb_emp_gender_${gender.toLowerCase()}` }) })
    })
    const userStatusOptions = []
    USER_STATUSES.map((status) => {
        userStatusOptions.push({ value: status, label: intl.formatMessage({ id: `lb_emp_us_${status.toLowerCase()}` }) })
    })
    const countryOptions = []
    CURRENCIES.map((currency) => {
        countryOptions.push({ value: currency.country, label: currency.country })
    })
    const educationLevels = []
    EDUCATION_LEVELS.map((level) => {
        educationLevels.push({ value: level.id, label: intl.formatMessage({ id: `lb_emp_education_level_id_${level.id}` }) })
    })
    const booleanOptions = [
        { value: true, label: intl.formatMessage({ id: `btn_yes` }) },
        { value: false, label: intl.formatMessage({ id: `btn_no` }) }
    ]
    const departments = []
    props.departments?.map((department) => {
        departments.push({ value: department.id, label: department.title })
    })
    const designations = []
    props.designations?.map((designation) => {
        designations.push({ value: designation.id, label: designation.title })
    })
    const services = []
    props.services?.map((service) => {
        services.push({ value: service.id, label: service.name })
    })

    useEffect(() => {
        props.loadServices()
        if (params.employeeId > 0) {
            props.findEmployee(params.employeeId, handleFindEmployee, null)
        }
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle={intl.formatMessage({ id: "employees" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title={intl.formatMessage({ id: "employees" })}
                breadCrumbParent2Link={ROUTE_EMPLOYEES}
                breadCrumbActive={intl.formatMessage({ id: "lb_definition" })}
            />

            <ToastShowcase />

            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{intl.formatMessage({ id: "lb_emp_info" })}</CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <Row>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="legal_name">
                                            <FormattedMessage id="lb_emp_legal_name" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Input
                                            id="legal_name"
                                            placeholder={intl.formatMessage({ id: "ph_emp_legal_name" })}
                                            className={formik.errors && formik.errors.legal_name && "is-invalid"}
                                            {...formik.getFieldProps("legal_name")}
                                        />
                                        <FormFeedback>{formik.touched.legal_name && formik.errors.legal_name}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="calling_name">
                                            <FormattedMessage id="lb_emp_calling_name" />
                                        </Label>
                                        <Input
                                            id="calling_name"
                                            placeholder={intl.formatMessage({ id: "ph_emp_calling_name" })}
                                            className={formik.errors && formik.errors.calling_name && "is-invalid"}
                                            {...formik.getFieldProps("calling_name")}
                                        />
                                        <FormFeedback>{formik.touched.calling_name && formik.errors.calling_name}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="resident_id">
                                            <FormattedMessage id="lb_emp_resident_id" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Input
                                            id="resident_id"
                                            placeholder={intl.formatMessage({ id: "ph_emp_resident_id" })}
                                            className={formik.errors && formik.errors.resident_id && "is-invalid"}
                                            {...formik.getFieldProps("resident_id")}
                                        />
                                        <FormFeedback>{formik.touched.resident_id && formik.errors.resident_id}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="contact_number">
                                            <FormattedMessage id="lb_emp_contact_number" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Input
                                            id="contact_number"
                                            placeholder={intl.formatMessage({ id: "ph_emp_contact_number" })}
                                            className={formik.errors && formik.errors.contact_number && "is-invalid"}
                                            {...formik.getFieldProps("contact_number")}
                                        />
                                        <FormFeedback>{formik.touched.contact_number && formik.errors.contact_number}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="nationality">
                                            <FormattedMessage id="lb_emp_nationality" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Select
                                            id="nationality"
                                            className={`react-select ${formik.errors && formik.errors.nationality && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={countryOptions.find((country) => country.value === formik.values.nationality)}
                                            options={countryOptions}
                                            isClearable={false}
                                            onChange={(countryOption) => {
                                                formik.setFieldValue("nationality", countryOption.value)
                                            }}
                                        />
                                        <FormFeedback>{formik.touched.nationality && formik.errors.nationality}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="has_dependants">
                                            <FormattedMessage id="lb_emp_has_dependants" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Select
                                            id="has_dependants"
                                            className={`react-select ${formik.errors && formik.errors.has_dependants && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={booleanOptions.find((option) => option.value === formik.values.has_dependants)}
                                            options={booleanOptions}
                                            isClearable={false}
                                            onChange={(booleanOption) => {
                                                formik.setFieldValue("has_dependants", booleanOption.value)
                                            }}
                                        />
                                        <FormFeedback>{formik.touched.has_dependants && formik.errors.has_dependants}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="gender">
                                            <FormattedMessage id="lb_emp_gender" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Select
                                            id="gender"
                                            className={`react-select ${formik.errors && formik.errors.gender && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={genderOptions.find((option) => option.value === formik.values.gender)}
                                            options={genderOptions}
                                            isClearable={false}
                                            onChange={(genderOption) => {
                                                formik.setFieldValue("gender", genderOption.value)
                                            }}
                                        />
                                        <FormFeedback>{formik.touched.gender && formik.errors.gender}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="department_id">
                                            <FormattedMessage id="lb_emp_department_id" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Select
                                            id="department_id"
                                            className={`react-select ${formik.errors && formik.errors.department_id && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={departments.find((option) => option.value === formik.values.department_id)}
                                            options={departments}
                                            isCearable={false}
                                            onChange={(department) => {
                                                formik.setFieldValue("department_id", department.value)
                                            }}
                                        />
                                        <FormFeedback>{formik.touched.department_id && formik.errors.department_id}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="education_level_id">
                                            <FormattedMessage id="lb_emp_education_level_id" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Select
                                            id="education_level_id"
                                            className={`react-select ${formik.errors && formik.errors.education_level_id && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={educationLevels.find((option) => option.value === formik.values.education_level_id)}
                                            options={educationLevels}
                                            isClearable={false}
                                            onChange={(educationLevel) => {
                                                formik.setFieldValue("education_level_id", educationLevel.value)
                                            }}
                                        />
                                        <FormFeedback>{formik.touched.education_level_id && formik.errors.education_level_id}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="designation_id">
                                            <FormattedMessage id="lb_emp_designation_id" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Select
                                            id="designation_id"
                                            className={`react-select ${formik.errors && formik.errors.designation_id && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={designations.find((option) => option.value === formik.values.designation_id)}
                                            options={designations}
                                            isClearable={false}
                                            onChange={(designation) => {
                                                formik.setFieldValue("designation_id", designation.value)
                                            }}
                                        />
                                        <FormFeedback>{formik.touched.designation_id && formik.errors.designation_id}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="specialist">
                                            <FormattedMessage id="lb_emp_specialist" />
                                            <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                        </Label>
                                        <Select
                                            id="specialist"
                                            className={`react-select ${formik.errors && formik.errors.specialist && "is-invalid"}`}
                                            classNamePrefix="select"
                                            value={booleanOptions.find((option) => option.value === formik.values.specialist)}
                                            options={booleanOptions}
                                            isClearable={false}
                                            onChange={(booleanOption) => {
                                                formik.setFieldValue("specialist", booleanOption.value)
                                            }}
                                        />
                                        <FormFeedback>{formik.touched.specialist && formik.errors.specialist}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                {formik.values.specialist && (
                                    <Col xl="4" md="6" sm="12">
                                        <FormGroup>
                                            <Label for="services">
                                                <FormattedMessage id="lb_emp_services" />
                                                <span className="ml-25 mr-25 text-danger font-weight-bold">*</span>
                                            </Label>
                                            <Select
                                                id="services"
                                                className={`react-select ${formik.errors && formik.errors.services && "is-invalid"}`}
                                                classNamePrefix="select"
                                                theme={selectThemeColors}
                                                closeMenuOnSelect={false}
                                                components={animatedComponents}
                                                isMulti
                                                options={services}
                                                defaultValue={formik.values.services}
                                                isClearable={false}
                                                onChange={(serviceOptions) => {
                                                    formik.setFieldValue("services", serviceOptions)
                                                }}
                                            />
                                            <FormFeedback>{formik.errors.services}</FormFeedback>
                                        </FormGroup>
                                    </Col>
                                )}
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="legal_designation">
                                            <FormattedMessage id="lb_emp_legal_designation" />
                                        </Label>
                                        <Input
                                            id="legal_designation"
                                            placeholder={intl.formatMessage({ id: "ph_emp_legal_designation" })}
                                            className={formik.errors && formik.errors.legal_designation && "is-invalid"}
                                            {...formik.getFieldProps("legal_designation")}
                                        />
                                        <FormFeedback>{formik.touched.legal_designation && formik.errors.legal_designation}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="dob">
                                            <FormattedMessage id="lb_emp_dob" />
                                        </Label>
                                        <Flatpickr
                                            id="dob"
                                            options={{ dateFormat: "F j, Y" }}
                                            value={formik.values.dob}
                                            onChange={(date) => date && formik.setFieldValue("dob", date)}
                                            className={formik.errors && formik.errors.dob ? invalid : valid}
                                        />
                                        <FormFeedback>{formik.touched.dob && formik.errors.dob}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="email">
                                            <FormattedMessage id="lb_emp_email" />
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder={intl.formatMessage({ id: "ph_emp_email" })}
                                            className={formik.errors && formik.errors.email && "is-invalid"}
                                            {...formik.getFieldProps("email")}
                                        />
                                        <FormFeedback>{formik.touched.email && formik.errors.email}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="joining_date">
                                            <FormattedMessage id="lb_emp_joining_date" />
                                        </Label>
                                        <Flatpickr
                                            id="joining_date"
                                            options={{ dateFormat: "F j, Y" }}
                                            value={formik.values.joining_date}
                                            onChange={(date) => date && formik.setFieldValue("joining_date", date)}
                                            className={formik.errors && formik.errors.joining_date ? invalid : valid}
                                        />
                                        <FormFeedback>{formik.touched.joining_date && formik.errors.joining_date}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="termination_date">
                                            <FormattedMessage id="lb_emp_termination_date" />
                                        </Label>
                                        <Flatpickr
                                            id="termination_date"
                                            options={{ dateFormat: "F j, Y" }}
                                            value={formik.values.termination_date}
                                            onChange={(date) => date && formik.setFieldValue("termination_date", date)}
                                            className={formik.errors && formik.errors.termination_date ? invalid : valid}
                                        />
                                        <FormFeedback>{formik.touched.termination_date && formik.errors.termination_date}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="termination_reason">
                                            <FormattedMessage id="lb_emp_termination_reason" />
                                        </Label>
                                        <Input
                                            id="termination_reason"
                                            placeholder={intl.formatMessage({ id: "ph_emp_termination_reason" })}
                                            className={formik.errors && formik.errors.termination_reason && "is-invalid"}
                                            {...formik.getFieldProps("termination_reason")}
                                        />
                                        <FormFeedback>{formik.touched.termination_reason && formik.errors.termination_reason}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="employee_number">
                                            <FormattedMessage id="lb_emp_employee_number" />
                                        </Label>
                                        <Input
                                            id="employee_number"
                                            placeholder={intl.formatMessage({ id: "ph_emp_employee_number" })}
                                            className={formik.errors && formik.errors.employee_number && "is-invalid"}
                                            {...formik.getFieldProps("employee_number")}
                                        />
                                        <FormFeedback>{formik.touched.employee_number && formik.errors.employee_number}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="address">
                                            <FormattedMessage id="lb_emp_address" />
                                        </Label>
                                        <Input
                                            id="address"
                                            placeholder={intl.formatMessage({ id: "ph_emp_address" })}
                                            className={formik.errors && formik.errors.address && "is-invalid"}
                                            {...formik.getFieldProps("address")}
                                        />
                                        <FormFeedback>{formik.touched.address && formik.errors.address}</FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="emergency_contact_person">
                                            <FormattedMessage id="lb_emp_emergency_contact_person" />
                                        </Label>
                                        <Input
                                            id="emergency_contact_person"
                                            placeholder={intl.formatMessage({ id: "ph_emp_emergency_contact_person" })}
                                            className={formik.errors && formik.errors.emergency_contact_person && "is-invalid"}
                                            {...formik.getFieldProps("emergency_contact_person")}
                                        />
                                        <FormFeedback>
                                            {formik.touched.emergency_contact_person && formik.errors.emergency_contact_person}
                                        </FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="emergency_contact_number">
                                            <FormattedMessage id="lb_emp_emergency_contact_number" />
                                        </Label>
                                        <Input
                                            id="emergency_contact_number"
                                            placeholder={intl.formatMessage({ id: "ph_emp_emergency_contact_number" })}
                                            className={formik.errors && formik.errors.emergency_contact_number && "is-invalid"}
                                            {...formik.getFieldProps("emergency_contact_number")}
                                        />
                                        <FormFeedback>
                                            {formik.touched.emergency_contact_number && formik.errors.emergency_contact_number}
                                        </FormFeedback>
                                    </FormGroup>
                                </Col>
                                <Col xl="4" md="6" sm="12">
                                    <FormGroup>
                                        <Label for="additional_info">
                                            <FormattedMessage id="lb_emp_additional_info" />
                                        </Label>
                                        <Input
                                            id="additional_info"
                                            placeholder={intl.formatMessage({ id: "ph_emp_additional_info" })}
                                            className={formik.errors && formik.errors.additional_info && "is-invalid"}
                                            {...formik.getFieldProps("additional_info")}
                                        />
                                        <FormFeedback>{formik.touched.additional_info && formik.errors.additional_info}</FormFeedback>
                                    </FormGroup>
                                </Col>
                            </Row>
                            <hr className="mb-2 mt-3" />

                            <FormGroup className="mb-5" row>
                                <Col className="d-flex justify-content-center">
                                    <Button.Ripple color="primary" type="submit" disabled={props.api.loading}>
                                        {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                        <FormattedMessage id="btn_save" />
                                    </Button.Ripple>
                                </Col>
                            </FormGroup>
                        </Form>
                    </UILoader>
                </CardBody>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    designations: state.auth.user.designations,
    departments: state.auth.user.departments,
    services: state.services.data,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadServices: () => dispatch(loadServices()),
    createEmployee: (payload, successHandler, errorHandler) => dispatch(createEmployee(payload, successHandler, errorHandler)),
    updateEmployee: (payload, successHandler, errorHandler) => dispatch(updateEmployee(payload, successHandler, errorHandler)),
    findEmployee: (payload, successHandler, errorHandler) => dispatch(findEmployee(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(EmployeeForm)
