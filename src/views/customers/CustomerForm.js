// ** React Imports
import { useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import Flatpickr from "react-flatpickr"
import { useFormik } from "formik"
import moment from "moment"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { HelpCircle } from "react-feather"
import { Button, Col, Form, FormFeedback, Row, Input, Label, UncontrolledTooltip } from "reactstrap"

// ** Source Import
import UILoader from "@components/ui-loader"
import { CURRENCIES } from "@src/views/system/users/constants"
import { GrowSpinner, SmallSpinner } from "@src/views/util/spinner"
import { createCustomer, findCustomer, updateCustomer, loadCustomerGroups } from "@store/customers"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from "@src/utility/validation"

//** Style Imports */
import "@styles/react/libs/flatpickr/flatpickr.scss"

yup.setLocale(MESSAGES)

const CustomerForm = (props) => {
    const { t } = useTranslation()
    const [formikInitialValues, setFormikInitialValues] = useState({
        id: props.customerId || 0,
        name: props.customerName || "",
        contact_number: props.contactNumber || "",
        email: "",
        profession: "",
        dob: "",
        nationality: "",
        booking_allowed: true,
        conditions: props.conditions || "",
        notes: "",
        group_id: 0
    })

    const handleCreateOrUpdateCustomer = ({ payload, response }) => {
        if (props.callback && typeof props.callback === "function") props.callback(response.data)

        let messageId = "msg_created"
        if (props.customerId > 0) {
            messageId = "msg_updated"
        }
        toast.success(t(messageId))
    }

    const handleFindCustomer = ({ response }) => {
        const customer = response.data
        if (customer) {
            setFormikInitialValues({
                id: customer.id,
                name: customer.name,
                contact_number: customer.contact_number,
                email: customer.email || "",
                profession: customer.profession || "",
                dob: customer.dob ? [moment(customer.dob, "YYYY-MM-DD").toDate()] : "",
                nationality: customer.nationality || "",
                booking_allowed: customer.booking_allowed || false,
                conditions: customer.conditions || "",
                notes: customer.notes || "",
                group_id: customer.group_id || 0
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            contact_number: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            email: yup.string().email(),
            group_id: yup.number().positive().required(),
            conditions: yup.string().max(TXT_MAX_LENGTH),
            notes: yup.string().max(TXT_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const payload = { ...values }
            payload.dob = values.dob[0] ? moment(values.dob[0]).format("YYYY-MM-DD") : null
            payload.contact_number = `${values.contact_number}` //converting number to string
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (props.customerId > 0) {
                props.updateCustomer(payload, handleCreateOrUpdateCustomer, handleValidationErrors)
            } else {
                props.createCustomer(payload, handleCreateOrUpdateCustomer, handleValidationErrors)
            }
        }
    })

    const customerGroups = []
    props.customers.groups.data.map((group /*, index*/) => {
        customerGroups.push({ value: group.id, label: group.name })
    })

    const sortedByCountryName = CURRENCIES.sort((c1, c2) => (c1.country > c2.country ? 1 : c2.country > c1.country ? -1 : 0))
    const countryOptions = []
    sortedByCountryName.map((currency) => {
        countryOptions.push({ value: currency.country, label: currency.country })
    })

    useEffect(() => {
        props.loadCustomerGroups()

        if (props.customerId > 0) {
            props.findCustomer(props.customerId, handleFindCustomer, null)
        }
    }, [])

    return (
        <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
            <Form onSubmit={formik.handleSubmit}>
                <Row>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="name">
                            <Trans i18nKey="lb_name" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={t("ph_c_name")}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        <FormFeedback>{formik.touched.name && formik.errors.name}</FormFeedback>
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="group_id">
                            <Trans i18nKey="lb_c_group_id" />
                            <HelpCircle size={17} className="ms-1" id="customer_group_help" />
                            <UncontrolledTooltip placement="top" target="customer_group_help">
                                <Trans i18nKey="tt_customer_group_help" />
                            </UncontrolledTooltip>
                        </Label>
                        <Select
                            id="group_id"
                            className={`react-select ${formik.errors?.group_id && "is-invalid"}`}
                            classNamePrefix="select"
                            value={customerGroups.find((group) => group.value === formik.values.group_id)}
                            options={customerGroups}
                            isClearable={true}
                            onChange={(customerGroup) => {
                                formik.setFieldValue("group_id", customerGroup ? customerGroup.value : null)
                            }}
                        />
                        <FormFeedback>{formik.touched.group_id && formik.errors.group_id}</FormFeedback>
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="contact_number">
                            <Trans i18nKey="lb_c_contact_number" />
                        </Label>
                        <Input
                            id="contact_number"
                            type="number"
                            placeholder={t("ph_c_contact_number")}
                            className={formik.errors && formik.errors.contact_number && "is-invalid"}
                            {...formik.getFieldProps("contact_number")}
                        />
                        <FormFeedback>{formik.touched.contact_number && formik.errors.contact_number}</FormFeedback>
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="email">
                            <Trans i18nKey="lb_c_email" />
                        </Label>
                        <Input
                            id="email"
                            placeholder={t("ph_c_email")}
                            className={formik.errors && formik.errors.email && "is-invalid"}
                            {...formik.getFieldProps("email")}
                        />
                        <FormFeedback>{formik.touched.email && formik.errors.email}</FormFeedback>
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="dob">
                            <Trans i18nKey="lb_c_dob" />
                        </Label>
                        <Flatpickr
                            id="dob"
                            options={{ dateFormat: "F j, Y" }}
                            value={formik.values.dob}
                            onChange={(date) => date && formik.setFieldValue("dob", date)}
                            className="form-control flatpickr-input"
                        />
                        <FormFeedback>{formik.touched.dob && formik.errors.dob}</FormFeedback>
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-check-label mb-50" for="booking_allowed">
                            <Trans i18nKey="lb_c_booking_allowed" />
                        </Label>
                        <div className="form-switch form-check">
                            <Input
                                id="booking_allowed"
                                type="switch"
                                name="booking_allowed"
                                checked={formik.values.booking_allowed}
                                {...formik.getFieldProps("booking_allowed")}
                            />
                            <Label for="booking_allowed" className="form-check-label">
                                <Trans i18nKey="ph_c_booking_allowed" />
                            </Label>
                        </div>
                        <FormFeedback>{formik.touched.booking_allowed && formik.errors.booking_allowed}</FormFeedback>
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="profession">
                            <Trans i18nKey="lb_c_profession" />
                        </Label>
                        <Input
                            id="profession"
                            placeholder={t("ph_c_profession")}
                            className={formik.errors && formik.errors.profession && "is-invalid"}
                            {...formik.getFieldProps("profession")}
                        />
                        <FormFeedback>{formik.touched.profession && formik.errors.profession}</FormFeedback>
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="nationality">
                            <Trans i18nKey="lb_c_nationality" />
                        </Label>
                        <Select
                            id="nationality"
                            className={`react-select ${formik.errors?.nationality && "is-invalid"}`}
                            classNamePrefix="select"
                            value={countryOptions.find((option) => option.value === formik.values.nationality)}
                            options={countryOptions}
                            isClearable={true}
                            onChange={(countryOption) => {
                                formik.setFieldValue("nationality", countryOption ? countryOption.value : null)
                            }}
                        />
                        <FormFeedback>{formik.touched.nationality && formik.errors.nationality}</FormFeedback>
                    </Col>
                    <Col md="12" sm="12" className="mb-1">
                        <Label className="form-label" for="conditions">
                            <Trans i18nKey="lb_c_conditions" />
                        </Label>
                        <Input
                            id="conditions"
                            type="textarea"
                            rows="2"
                            placeholder={t("ph_c_conditions")}
                            className={formik.errors && formik.errors.conditions && "is-invalid"}
                            {...formik.getFieldProps("conditions")}
                        />
                        <FormFeedback>{formik.touched.conditions && formik.errors.conditions}</FormFeedback>
                    </Col>
                    <Col md="12" sm="12" className="mb-1">
                        <Label className="form-label" for="notes">
                            <Trans i18nKey="lb_c_notes" />
                        </Label>
                        <Input
                            id="notes"
                            type="textarea"
                            rows="2"
                            placeholder={t("ph_c_notes")}
                            className={formik.errors && formik.errors.notes && "is-invalid"}
                            {...formik.getFieldProps("notes")}
                        />
                        <FormFeedback>{formik.touched.notes && formik.errors.notes}</FormFeedback>
                    </Col>
                    <Col sm="12">
                        <div className="d-flex justify-content-center pt-1">
                            <Button color="primary" type="submit" disabled={props.api.loading}>
                                {props.api.loading && <SmallSpinner />}
                                <Trans i18nKey="btn_save" />
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Form>
        </UILoader>
    )
}

const mapStateToProps = (state) => ({
    customers: state.customers,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadCustomerGroups: () => dispatch(loadCustomerGroups()),
    createCustomer: (payload, successHandler, errorHandler) => dispatch(createCustomer(payload, successHandler, errorHandler)),
    updateCustomer: (payload, successHandler, errorHandler) => dispatch(updateCustomer(payload, successHandler, errorHandler)),
    findCustomer: (payload, successHandler, errorHandler) => dispatch(findCustomer(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(CustomerForm)
