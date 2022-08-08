// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useParams } from "react-router"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { HelpCircle } from "react-feather"
import { Button, Card, CardHeader, CardTitle, CardBody, Col, Form, FormFeedback, Input, Label, Row, UncontrolledTooltip } from "reactstrap"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import { loadCustomerGroups } from "@store/customers"
import { createDiscount, findDiscount, updateDiscount } from "@store/discounts"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_SYSTEM } from "@src/router/routes/Modules"

yup.setLocale(MESSAGES)

const DiscountForm = (props) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const params = useParams()
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: "",
        amount: "",
        discount_type_code: "",
        customer_group_id: ""
    })

    const handleCreateOrUpdateDiscount = (/*{ payload, response }*/) => {
        navigate(ROUTE_SYSTEM_DISCOUNTS)

        let messageId = "msg_created"
        if (params.discountId > 0) {
            messageId = "msg_updated"
        }
        toast.success(t(messageId))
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
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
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
        { value: true, label: t("lb_active_continued") },
        { value: false, label: t("lb_active_discontinued") }
    ]
    const discountTypeOptions = [
        { value: "FIXED", label: t("lb_d_type_fixed") },
        { value: "PERCENTAGE", label: t("lb_d_type_percentage") },
        { value: "NEW_PRICE", label: t("lb_d_type_new_price") }
    ]
    const customerGroups = []
    props.customerGroups.data.map((group /*, index*/) => {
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
                title={t("system_discounts")}
                data={[
                    { title: t("system"), link: ROUTE_SYSTEM },
                    { title: t("system_discounts"), link: ROUTE_SYSTEM_DISCOUNTS },
                    { title: t("lb_definition") }
                ]}
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{t("lb_d_info")}</CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <Row className="mb-1">
                                <Label sm="3" for="name">
                                    <Trans i18nKey="lb_title" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="name"
                                        placeholder={t("ph_d_name")}
                                        className={formik.errors && formik.errors.name && "is-invalid"}
                                        {...formik.getFieldProps("name")}
                                    />
                                    {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="amount">
                                    <Trans i18nKey="lb_d_amount" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="amount"
                                        type="number"
                                        placeholder={t("ph_d_amount")}
                                        className={formik.errors && formik.errors.amount && "is-invalid"}
                                        {...formik.getFieldProps("amount")}
                                    />
                                    {formik.touched.amount && formik.errors.amount ? (
                                        <FormFeedback>{formik.errors.amount}</FormFeedback>
                                    ) : null}
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="discount_type_code">
                                    <Trans i18nKey="lb_d_discount_type_code" />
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
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="customer_group_id">
                                    <Trans i18nKey="lb_d_customer_group_id" />
                                    <HelpCircle size={17} className="ms-1" id="customer_group_help" />
                                    <UncontrolledTooltip placement="top" target="customer_group_help">
                                        <Trans i18nKey="tt_d_customer_group_help" />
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
                            </Row>

                            {params.discountId > 0 && (
                                <Row className="mb-1">
                                    <Label sm="3" for="active">
                                        <Trans i18nKey="lb_d_active" />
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
                                </Row>
                            )}

                            <Row className="mb-0">
                                <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                    <Button color="primary" type="submit" disabled={props.api.loading}>
                                        {props.api.loading && <GrowSpinner />}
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
    discounts: state.discounts,
    customerGroups: state.customers.groups,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadCustomerGroups: () => dispatch(loadCustomerGroups()),
    createDiscount: (payload, successHandler, errorHandler) => dispatch(createDiscount(payload, successHandler, errorHandler)),
    updateDiscount: (payload, successHandler, errorHandler) => dispatch(updateDiscount(payload, successHandler, errorHandler)),
    findDiscount: (payload, successHandler, errorHandler) => dispatch(findDiscount(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(DiscountForm)
