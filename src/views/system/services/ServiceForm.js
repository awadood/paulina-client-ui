import { Fragment, useEffect } from "react"
import { connect, useDispatch } from "react-redux"
import { useHistory } from "react-router"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Card, CardHeader, CardTitle, CardBody, Col, Form, FormFeedback, FormGroup, Input, Label, Spinner } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"
import { createService, loadServiceGroups, loadServices } from "@store/services"
import { createToast } from "@src/redux/toasts"
import { STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

const ServiceForm = (props) => {
    const intl = useIntl()
    const dispatch = useDispatch()
    const history = useHistory()

    useEffect(() => {
        props.loadServices()
        props.loadServiceGroups()
    }, [])

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_s_status_active" }) },
        { value: false, label: intl.formatMessage({ id: "lb_s_status_inactive" }) }
    ]
    const offeredBy = [
        { value: "SALON", label: intl.formatMessage({ id: "lb_s_income_source_code_salon" }) },
        { value: "SPA", label: intl.formatMessage({ id: "lb_s_income_source_code_spa" }) }
    ]
    const serviceGroups = []
    props.services.groups.data.map((group, index) => {
        serviceGroups.push({ value: group.id, label: group.name })
    })
    const msgDuration = intl.formatMessage({ id: "msg_duration" })

    const handleApiCallback = (responseData) => {
        history.push(ROUTE_SYSTEM_SERVICES)
        dispatch(createToast({ title: intl.formatMessage({ id: "msg_service_created" }), type: TOAST_SUCCESS }))
    }

    /*prettier-ignore */
    const formik = useFormik({
        initialValues: {
            name: "",
            duration: "",
            cost_price: "",
            commission: "",
            retail_price: "",
            income_source_code: "",
            group_id: "",
            notes: ""
        },
        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            duration: yup.number().required().positive().integer().test("", msgDuration, function (value) {
                return value % 5 === 0
            }),
            cost_price: yup.number().required().positive(),
            commission: yup.number().required().positive(),
            retail_price: yup.number().required().positive(),
            income_source_code: yup.string().required().oneOf(["SALON", "SPA"]),
            group_id: yup.number().required().positive(),
            notes: yup.string().max(TXT_MAX_LENGTH)
        }),
        onSubmit: (values) => {
            dispatch(createService(values, handleApiCallback))
        }
    })
    /*prettier-ignore-end */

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

            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{intl.formatMessage({ id: "lb_s_info" })}</CardTitle>
                </CardHeader>

                <CardBody>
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
                                {formik.touched.duration && formik.errors.duration ? <FormFeedback>{formik.errors.duration}</FormFeedback> : null}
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
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="group_id"
                                    className={`react-select ${formik.errors && formik.errors.group_id && "is-invalid"}`}
                                    classNamePrefix="select"
                                    options={serviceGroups}
                                    defaultValue={-1}
                                    isClearable={true}
                                    onChange={(serviceGroup) => {
                                        formik.setFieldValue("group_id", serviceGroup ? serviceGroup.value : null)
                                    }}
                                />
                                {formik.touched.group_id && formik.errors.group_id ? <FormFeedback>{formik.errors.group_id}</FormFeedback> : null}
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
                                    defaultValue={0}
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
                        <FormGroup row>
                            <Label sm="3" for="status">
                                <FormattedMessage id="lb_s_status" />
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="status"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={statusOptions[0]}
                                    options={statusOptions}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label sm="3" for="notes">
                                <FormattedMessage id="lb_s_notes" />
                            </Label>
                            <Col sm="9">
                                <Input
                                    id="notes"
                                    placeholder={intl.formatMessage({ id: "ph_s_notes" })}
                                    type="textarea"
                                    rows="3"
                                    className={formik.errors && formik.errors.notes && "is-invalid"}
                                    {...formik.getFieldProps("notes")}
                                />
                                {formik.touched.notes && formik.errors.notes ? <FormFeedback>{formik.errors.notes}</FormFeedback> : null}
                            </Col>
                        </FormGroup>
                        <FormGroup className="mb-0" row>
                            <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                <div className="mr-1">
                                    <Button.Ripple color="primary" type="submit" disabled={props.services.loading}>
                                        {props.services.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                        <FormattedMessage id="btn_save" />
                                    </Button.Ripple>
                                </div>
                                <Button.Ripple outline color="secondary" type="reset">
                                    Reset
                                </Button.Ripple>
                            </Col>
                        </FormGroup>
                    </Form>
                </CardBody>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    services: state.services
})

const mapDispatchToProps = (dispatch) => ({
    loadServices: () => dispatch(loadServices()),
    loadServiceGroups: () => dispatch(loadServiceGroups())
})

export default connect(mapStateToProps, mapDispatchToProps)(ServiceForm)
