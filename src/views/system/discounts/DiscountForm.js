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
import { loadCustomerGroups } from "@store/customers"
import { createDiscount, findDiscount, updateDiscount } from "@store/discounts"
import { createToast } from "@store/toasts"
import ToastShowcase from "@src/utility/toast-showcase"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

const DiscountForm = (props) => {
    const intl = useIntl()
    const params = useParams()
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: "",
        amount: "",
        discount_type_code: "",
        customer_group_id: ""
    })

    const handleCreateOrUpdateDiscount = ({ payload, response }) => {
        props.history.push(ROUTE_SYSTEM_DISCOUNTS)

        let messageId = "msg_created"
        if (params.discountId > 0) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
    }

    const handleFindDiscount = ({ response }) => {
        const discount = response.data
        if (discount) {
            setFormikInitialValues({
                id: discount.id,
                name: discount.name,
                amount: discount.amount,
                discount_type_code: discount.discount_type_code,
                customer_group_id: discount.customer_group_id,
                active: discount.active
            })
        }
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            amount: yup.number().required().positive(),
            discount_type_code: yup.string().required()
        }),
        onSubmit: (values, { setErrors }) => {
            console.log('submitted')
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (params.discountId > 0) {
                props.updateDiscount(values, handleCreateOrUpdateDiscount, handleValidationErrors)
            } else {
                props.createDiscount(values, handleCreateOrUpdateDiscount, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_active_continued" }) },
        { value: false, label: intl.formatMessage({ id: "lb_active_discontinued" }) }
    ]
    const discountTypeOptions = [
        { value: "FIXED", label: intl.formatMessage({ id: "lb_d_type_fixed" }) },
        { value: "PERCENTAGE", label: intl.formatMessage({ id: "lb_d_type_percentage" }) },
        { value: "NEW_PRICE", label: intl.formatMessage({ id: "lb_d_type_new_price" }) }
    ]
    const customerGroups = []
    props.customerGroups.data.map((group, index) => {
        customerGroups.push({ value: group.id, label: group.name })
    })

    useEffect(() => {
        props.loadCustomerGroups()

        if (params.discountId > 0) {
            props.findDiscount(params.discountId, handleFindDiscount, null)
        }
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle={intl.formatMessage({ id: "system_discounts" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title={intl.formatMessage({ id: "system_discounts" })}
                breadCrumbParent2Link={ROUTE_SYSTEM_DISCOUNTS}
                breadCrumbActive={intl.formatMessage({ id: "lb_definition" })}
            />

            <ToastShowcase />

            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{intl.formatMessage({ id: "lb_d_info" })}</CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <FormGroup row>
                                <Label sm="3" for="name">
                                    <FormattedMessage id="lb_title" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="name"
                                        placeholder={intl.formatMessage({ id: "ph_d_name" })}
                                        className={formik.errors && formik.errors.name && "is-invalid"}
                                        {...formik.getFieldProps("name")}
                                    />
                                    {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="amount">
                                    <FormattedMessage id="lb_d_amount" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="amount"
                                        type="number"
                                        placeholder={intl.formatMessage({ id: "ph_d_amount" })}
                                        className={formik.errors && formik.errors.amount && "is-invalid"}
                                        {...formik.getFieldProps("amount")}
                                    />
                                    {formik.touched.amount && formik.errors.amount ? (
                                        <FormFeedback>{formik.errors.amount}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="discount_type_code">
                                    <FormattedMessage id="lb_d_discount_type_code" />
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="discount_type_code"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={discountTypeOptions.find(
                                            (discountType) => discountType.value === formik.values.discount_type_code
                                        )}
                                        options={discountTypeOptions}
                                        isClearable={false}
                                        onChange={(discountTypeCode) => {
                                            formik.setFieldValue("discount_type_code", discountTypeCode.value)
                                        }}
                                    />
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="customer_group_id">
                                    <FormattedMessage id="lb_d_customer_group_id" />
                                    <HelpCircle size={17} className="ml-1" id="customer_group_help" />
                                    <UncontrolledTooltip placement="top" target="customer_group_help">
                                        <FormattedMessage id="tt_customer_group_help" />
                                    </UncontrolledTooltip>
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="customer_group_id"
                                        className={`react-select ${formik.errors && formik.errors.customer_group_id && "is-invalid"}`}
                                        classNamePrefix="select"
                                        value={customerGroups.find((group) => group.value === formik.values.customer_group_id)}
                                        options={customerGroups}
                                        isClearable={true}
                                        onChange={(customerGroups) => {
                                            formik.setFieldValue("customer_group_id", customerGroups ? customerGroups.value : null)
                                        }}
                                    />
                                    {formik.touched.customer_group_id && formik.errors.customer_group_id ? (
                                        <FormFeedback>{formik.errors.customer_group_id}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>

                            {params.discountId > 0 && (
                                <FormGroup row>
                                    <Label sm="3" for="active">
                                        <FormattedMessage id="lb_d_active" />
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
    discounts: state.discounts,
    customerGroups: state.customers.groups,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadCustomerGroups: () => dispatch(loadCustomerGroups()),
    createDiscount: (payload, successHandler, errorHandler) => dispatch(createDiscount(payload, successHandler, errorHandler)),
    updateDiscount: (payload, successHandler, errorHandler) => dispatch(updateDiscount(payload, successHandler, errorHandler)),
    findDiscount: (payload, successHandler, errorHandler) => dispatch(findDiscount(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(DiscountForm)
