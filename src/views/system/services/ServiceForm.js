// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import { useParams } from "react-router"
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
    Form,
    FormFeedback,
    FormGroup,
    Input,
    Label,
    Spinner,
    UncontrolledTooltip
} from "reactstrap"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import { createService, findService, updateService, loadServiceGroups } from "@store/services"
import { createToast } from "@store/toasts"
import ToastShowcase from "@src/utility/toast-showcase"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

const ServiceForm = (props) => {
    const intl = useIntl()
    const params = useParams()
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: "",
        duration: "",
        cost_price: "",
        commission: "",
        retail_price: "",
        income_source_code: "",
        group_id: "",
        notes: ""
    })

    const handleCreateOrUpdateService = ({ payload, response }) => {
        props.history.push(ROUTE_SYSTEM_SERVICES)

        let messageId = "msg_created"
        if (params.serviceId > 0) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
    }

    const handleFindService = ({ response }) => {
        const service = response.data
        if (service) {
            setFormikInitialValues({
                id: service.id,
                name: service.name,
                duration: service.duration,
                cost_price: service.cost_price,
                commission: service.commission,
                retail_price: service.retail_price,
                income_source_code: service.income_source_code,
                active: service.active,
                group_id: service.group_id,
                notes: service.notes || ""
            })
        }
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            duration: yup.number().required().positive().integer().test("", intl.formatMessage({ id: "msg_duration" }), function (value) {
                return value % 5 === 0
            }),
            cost_price: yup.number().required().positive(),
            commission: yup.number().required(),
            retail_price: yup.number().required().positive(),
            income_source_code: yup.string().required().oneOf(["SALON", "SPA"]),
            group_id: yup.number().positive().required(),
            notes: yup.string().max(TXT_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (params.serviceId > 0) {
                props.updateService(values, handleCreateOrUpdateService, handleValidationErrors)
            } else {
                props.createService(values, handleCreateOrUpdateService, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_active_continued" }) },
        { value: false, label: intl.formatMessage({ id: "lb_active_discontinued" }) }
    ]
    const offeredBy = [
        { value: "SALON", label: intl.formatMessage({ id: "lb_s_income_source_code_salon" }) },
        { value: "SPA", label: intl.formatMessage({ id: "lb_s_income_source_code_spa" }) }
    ]
    const serviceGroups = []
    props.services.groups.data.map((group, index) => {
        serviceGroups.push({ value: group.id, label: group.name })
    })

    useEffect(() => {
        props.loadServiceGroups()

        if (params.serviceId > 0) {
            props.findService(params.serviceId, handleFindService, null)
        }
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle={intl.formatMessage({ id: "system_services" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title={intl.formatMessage({ id: "system_services" })}
                breadCrumbParent2Link={ROUTE_SYSTEM_SERVICES}
                breadCrumbActive={intl.formatMessage({ id: "lb_definition" })}
            />

            <ToastShowcase />

            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{intl.formatMessage({ id: "lb_s_info" })}</CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <FormGroup row>
                                <Label sm="3" for="name">
                                    <FormattedMessage id="lb_name" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="name"
                                        placeholder={intl.formatMessage({ id: "ph_s_name" })}
                                        className={formik.errors && formik.errors.name && "is-invalid"}
                                        {...formik.getFieldProps("name")}
                                    />
                                    {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="duration">
                                    <FormattedMessage id="lb_s_duration" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="duration"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_s_duration" })}
                                        className={formik.errors && formik.errors.duration && "is-invalid"}
                                        {...formik.getFieldProps("duration")}
                                    />
                                    {formik.touched.duration && formik.errors.duration ? (
                                        <FormFeedback>{formik.errors.duration}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="cost_price">
                                    <FormattedMessage id="lb_s_cost_price" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="cost_price"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_s_cost_price" })}
                                        className={formik.errors && formik.errors.cost_price && "is-invalid"}
                                        {...formik.getFieldProps("cost_price")}
                                    />
                                    {formik.touched.cost_price && formik.errors.cost_price ? (
                                        <FormFeedback>{formik.errors.cost_price}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="commission">
                                    <FormattedMessage id="lb_s_commission" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="commission"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_s_commission" })}
                                        className={formik.errors && formik.errors.commission && "is-invalid"}
                                        {...formik.getFieldProps("commission")}
                                    />
                                    {formik.touched.commission && formik.errors.commission ? (
                                        <FormFeedback>{formik.errors.commission}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="retail_price">
                                    <FormattedMessage id="lb_s_retail_price" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="retail_price"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_s_retail_price" })}
                                        className={formik.errors && formik.errors.retail_price && "is-invalid"}
                                        {...formik.getFieldProps("retail_price")}
                                    />
                                    {formik.touched.retail_price && formik.errors.retail_price ? (
                                        <FormFeedback>{formik.errors.retail_price}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="group_id">
                                    <FormattedMessage id="lb_s_group_id" />
                                    <HelpCircle size={17} className="ml-1" id="service_group_help" />
                                    <UncontrolledTooltip placement="top" target="service_group_help">
                                        <FormattedMessage id="tt_service_group_help" />
                                    </UncontrolledTooltip>
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="group_id"
                                        className={`react-select ${formik.errors && formik.errors.group_id && "is-invalid"}`}
                                        classNamePrefix="select"
                                        value={serviceGroups.find((group) => group.value === formik.values.group_id)}
                                        options={serviceGroups}
                                        isClearable={true}
                                        onChange={(serviceGroup) => {
                                            formik.setFieldValue("group_id", serviceGroup ? serviceGroup.value : null)
                                        }}
                                    />
                                    {formik.touched.group_id && formik.errors.group_id ? (
                                        <FormFeedback>{formik.errors.group_id}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="income_source_code">
                                    <FormattedMessage id="lb_s_income_source_code" />
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="income_source_code"
                                        className={`react-select ${formik.errors && formik.errors.income_source_code && "is-invalid"}`}
                                        classNamePrefix="select"
                                        options={offeredBy}
                                        value={offeredBy.find((department) => department.value === formik.values.income_source_code)}
                                        isClearable={false}
                                        onChange={(department) => {
                                            formik.setFieldValue("income_source_code", department.value)
                                        }}
                                    />
                                    {formik.touched.income_source_code && formik.errors.income_source_code ? (
                                        <FormFeedback>{formik.errors.income_source_code}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>

                            {params.serviceId > 0 && (
                                <FormGroup row>
                                    <Label sm="3" for="active">
                                        <FormattedMessage id="lb_s_active" />
                                    </Label>
                                    <Col sm="9">
                                        <Select
                                            id="active"
                                            className="react-select"
                                            classNamePrefix="select"
                                            value={statusOptions.find((active) => active.value === formik.values.active)}
                                            options={statusOptions}
                                            isClearable={false}
                                            onChange={(active) => {
                                                formik.setFieldValue("active", active.value)
                                            }}
                                        />
                                    </Col>
                                </FormGroup>
                            )}

                            <FormGroup row>
                                <Label sm="3" for="notes">
                                    <FormattedMessage id="lb_s_notes" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="notes"
                                        type="textarea"
                                        placeholder={intl.formatMessage({ id: "ph_s_notes" })}
                                        rows="3"
                                        className={formik.errors && formik.errors.notes && "is-invalid"}
                                        {...formik.getFieldProps("notes")}
                                    />
                                    {formik.touched.notes && formik.errors.notes ? (
                                        <FormFeedback>{formik.errors.notes}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup className="mb-0" row>
                                <Col className="d-flex" md={{ size: 9, offset: 3 }}>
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
    services: state.services,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadServiceGroups: () => dispatch(loadServiceGroups()),
    createService: (payload, successHandler, errorHandler) => dispatch(createService(payload, successHandler, errorHandler)),
    updateService: (payload, successHandler, errorHandler) => dispatch(updateService(payload, successHandler, errorHandler)),
    findService: (payload, successHandler, errorHandler) => dispatch(findService(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(ServiceForm)
