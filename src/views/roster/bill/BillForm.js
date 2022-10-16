// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { SlideDown } from "react-slidedown"
import Flatpickr from "react-flatpickr"
import Repeater from "@components/repeater"
import { Hash, Plus, X } from "react-feather"
import { Button, Card, CardText, CardBody, Col, FormGroup, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import { loadCustomerGroups } from "@store/customers"
import { createDiscount, findDiscount, updateDiscount } from "@store/discounts"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_ROSTER } from "@src/router/routes/Modules"

// ** Styles
import "@styles/base/pages/app-invoice.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/base/pages/app-ecommerce.scss"
import "./bill.scss"

yup.setLocale(MESSAGES)

const BillForm = (props) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [count, setCount] = useState(3)
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: "",
        amount: "",
        discount_type_code: "",
        customer_group_id: ""
    })

    const handleCreateOrUpdateDiscount = (/*{ payload, response }*/) => {
        navigate(ROUTE_SYSTEM_DISCOUNTS)

        let messageId = "msg_created"
        if (props.discountId > 0) {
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

            if (props.discountId > 0) {
                props.updateDiscount(values, handleCreateOrUpdateDiscount, handleValidationErrors)
            } else {
                props.createDiscount(values, handleCreateOrUpdateDiscount, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    // const statusOptions = [
    //     { value: true, label: t("lb_active_continued") },
    //     { value: false, label: t("lb_active_discontinued") }
    // ]
    // const discountTypeOptions = [
    //     { value: "FIXED", label: t("lb_d_type_fixed") },
    //     { value: "PERCENTAGE", label: t("lb_d_type_percentage") },
    //     { value: "NEW_PRICE", label: t("lb_d_type_new_price") }
    // ]
    const customerGroups = []
    props.customerGroups.data.map((group /*, index*/) => {
        customerGroups.push({ value: group.id, label: group.name })
    })

    useEffect(() => {
        props.loadCustomerGroups()

        if (props.discountId > 0) {
            props.findDiscount(props.discountId, handleFindDiscount, null)
        }
    }, [])

    const deleteForm = (e) => {
        e.preventDefault()
        e.target.closest(".repeater-wrapper").remove()
    }

    // const formatDate = (value, formatting = { month: "short", day: "numeric", year: "numeric" }) => {
    //     if (!value) return value
    //     return new Date(value).toLocaleDateString("en-US")
    // }

    const products = [
        {
            id: 1,
            name: "VicTsing Wireless Mouse,",
            slug: "3-year-unlimited-cloud-storage-service-activation-card-other-1",
            description:
                "After thousands of samples of palm data, we designed this ergonomic mouse. The laptop mouse has a streamlined arc and thumb rest to help reduce the stress caused by prolonged use of the laptop mouse.",
            brand: "VicTsing",
            price: 10.99,
            image: require("@src/assets/images/pages/eCommerce/27.png").default,
            hasFreeShipping: true,
            rating: 2
        },
        {
            id: 2,
            name: "Bose Frames Tenor - Rectangular Polarized, Bluetooth Audio Sunglasses",
            slug: "360fly-panoramic-360-hd-video-camera-black-2",
            description:
                "Redesigned for luxury — Thoughtfully refined and strikingly elegant, the latest Bose sunglasses blend enhanced features and designs for an elevated way to listen",
            brand: "Bose",
            price: 249.0,
            image: require("@src/assets/images/pages/eCommerce/26.png").default,
            hasFreeShipping: false,
            rating: 5
        },
        {
            id: 3,
            name: "Willful Smart Watch for Men Women 2020,",
            slug: "3-dr-backpack-for-solo-black-3",
            description:
                "Are you looking for a smart watch, which can not only easily keep tracking of your steps, calories, heart rate and sleep quality, but also keep you informed of incoming calls.",
            brand: "Willful",
            price: 29.99,
            image: require("@src/assets/images/pages/eCommerce/25.png").default,
            hasFreeShipping: false,
            rating: 5
        }
    ]

    const discounts = [
        { value: "FIXED", label: t("lb_d_type_fixed") },
        { value: "PERCENTAGE", label: t("lb_d_type_percentage") },
        { value: "NEW_PRICE", label: t("lb_d_type_new_price") }
    ]
    const promotions = [
        { value: "FIXED", label: "Get free hair cut with any hair color" },
        { value: "PERCENTAGE", label: "Free manicure with any service" }
    ]

    return (
        <Row className="invoice-add">
            <Col xl={8} lg={7} md={12}>
                <Card className="invoice-preview-card mb-0">
                    {/* Header */}
                    <CardBody className="invoice-padding pb-0">
                        <div className="d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0">
                            <div>
                                <div className="logo-wrapper">
                                    <img src={require(`@src/assets/images/logo/full-logo.svg`).default} height={26} />
                                </div>
                                <p className="card-text mb-25">Office 149, 450 South Brand Brooklyn</p>
                                <p className="card-text mb-25">San Diego County, CA 91905, USA</p>
                                <p className="card-text mb-0">+1 (123) 456 7891, +44 (876) 543 2198</p>
                            </div>
                            <div className="invoice-number-date mt-md-0 mt-2">
                                <div className="d-flex align-items-center justify-content-md-end mb-1">
                                    <h4 className="invoice-title">
                                        <Trans i18nKey="lb_invoice" />
                                    </h4>
                                    <InputGroup className="input-group-merge invoice-edit-input-group disabled">
                                        <InputGroupText>
                                            <Hash size={15} />
                                        </InputGroupText>
                                        <Input type="number" className="invoice-edit-input" value={3171} placeholder="53634" disabled />
                                    </InputGroup>
                                </div>
                                <div className="d-flex align-items-center mb-1">
                                    <span className="title">
                                        <Trans i18nKey="lb_invoice_date" />
                                    </span>
                                    <Flatpickr
                                        value={new Date()}
                                        onChange={(date) => setPicker(date)}
                                        className="form-control invoice-edit-input date-picker"
                                    />
                                </div>
                            </div>
                        </div>
                    </CardBody>
                    {/* /Header */}

                    <hr className="mt-0 mb-0" />

                    {/* Service Details */}
                    <CardBody className="invoice-padding invoice-product-details bill-padding">
                        <Row>
                            <Col className="d-flex position-relative pr-0" sm="12">
                                <Row className="w-100 pr-lg-0 pr-1 fw-bold">
                                    <Col className="" lg="6" sm="12">
                                        <CardText className="col-title">
                                            <Trans i18nKey="lb_item_service" />
                                        </CardText>
                                    </Col>
                                    <Col className="" lg="2" sm="12">
                                        <CardText className="col-title mb-0">
                                            <Trans i18nKey="lb_original_price" />
                                        </CardText>
                                    </Col>
                                    <Col className="" lg="2" sm="12">
                                        <CardText className="col-title mb-0">
                                            <Trans i18nKey="lb_new_price" />
                                        </CardText>
                                    </Col>
                                    <Col className="" lg="2" sm="12">
                                        <CardText className="col-title mb-0">
                                            <Trans i18nKey="lb_price_on_bill" />
                                        </CardText>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>

                        <Repeater count={count}>
                            {(i) => {
                                const Tag = i === 0 ? "div" : SlideDown
                                return (
                                    <Tag key={i} className="repeater-wrapper mb-0">
                                        <Row>
                                            <Col className="d-flex product-details-border position-relative pr-0" sm="12">
                                                <Row className="w-100 pr-lg-0 pr-1 py-50">
                                                    <Col className="mb-lg-0 mb-2 mt-lg-0 mt-2" lg="6" sm="12">
                                                        <CardText className="mb-0">{"Long Hair Billiage"}</CardText>
                                                    </Col>
                                                    <Col className="my-lg-0 my-2" lg="2" sm="12">
                                                        <Input type="number" className="bill-amt" defaultValue="24" disabled />
                                                    </Col>
                                                    <Col className="my-lg-0 my-2" lg="2" sm="12">
                                                        <Input type="number" className="bill-amt" placeholder="1" />
                                                    </Col>
                                                    <Col className="my-lg-0 mt-2" lg="2" sm="12">
                                                        <CardText className="mb-0">$24.00</CardText>
                                                    </Col>
                                                </Row>
                                                <div className="d-flex flex-column align-items-center justify-content-start border-left invoice-product-actions py-50 px-25">
                                                    <X size={18} className="cursor-pointer" onClick={deleteForm} />
                                                </div>
                                            </Col>
                                        </Row>
                                    </Tag>
                                )
                            }}
                        </Repeater>
                    </CardBody>

                    {/* Product Details */}
                    <CardBody className="invoice-padding invoice-product-details bill-padding">
                        <Row>
                            <Col className="d-flex position-relative pr-0" sm="12">
                                <Row className="w-100 pr-lg-0 pr-1 fw-bold">
                                    <Col className="" lg="6" sm="12">
                                        <CardText className="col-title">
                                            <Trans i18nKey="lb_item_product" />
                                        </CardText>
                                    </Col>
                                    <Col className="" lg="2" sm="12">
                                        <CardText className="col-title mb-0">
                                            <Trans i18nKey="lb_original_price" />
                                        </CardText>
                                    </Col>
                                    <Col className="" lg="2" sm="12">
                                        <CardText className="col-title mb-0">
                                            <Trans i18nKey="lb_new_price" />
                                        </CardText>
                                    </Col>
                                    <Col className="" lg="2" sm="12">
                                        <CardText className="col-title mb-0">
                                            <Trans i18nKey="lb_price_on_bill" />
                                        </CardText>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>

                        <Repeater count={count}>
                            {(i) => {
                                const Tag = i === 0 ? "div" : SlideDown
                                return (
                                    <Tag key={i} className="repeater-wrapper mb-0">
                                        <Row>
                                            <Col className="d-flex product-details-border position-relative pr-0" sm="12">
                                                <Row className="w-100 pr-lg-0 pr-1 py-50">
                                                    <Col className="mb-lg-0 mb-2 mt-lg-0 mt-2" lg="6" sm="12">
                                                        <CardText className="mb-0">{"Long Hair Billiage"}</CardText>
                                                    </Col>
                                                    <Col className="my-lg-0 my-2" lg="2" sm="12">
                                                        <Input type="number" className="bill-amt" defaultValue="24" disabled />
                                                    </Col>
                                                    <Col className="my-lg-0 my-2" lg="2" sm="12">
                                                        <Input type="number" className="bill-amt" defaultValue="1" placeholder="1" />
                                                    </Col>
                                                    <Col className="my-lg-0 mt-2" lg="2" sm="12">
                                                        <CardText className="mb-0">$24.00</CardText>
                                                    </Col>
                                                </Row>
                                                <div className="d-flex flex-column align-items-center justify-content-start border-left invoice-product-actions py-50 px-25">
                                                    <X size={18} className="cursor-pointer" onClick={deleteForm} />
                                                </div>
                                            </Col>
                                        </Row>
                                    </Tag>
                                )
                            }}
                        </Repeater>
                        <Row className="mt-1">
                            <Col sm="12" className="px-0">
                                <Button color="primary" size="sm" onClick={() => setCount(count + 1)} outline>
                                    <Plus size={14} className="me-25" /> <span className="align-middle">Add Product</span>
                                </Button>
                            </Col>
                        </Row>
                    </CardBody>

                    <CardBody className="invoice-padding">
                        <Row>
                            <Col md={6} sm={12}>
                                <FormGroup>
                                    <Label className="card-textt">
                                        <Trans i18nKey="lb_apply_promotion" />
                                    </Label>
                                    <Select
                                        id="discount_type_code"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={promotions.find((discountType) => discountType.value === formik.values.discount_type_code)}
                                        options={promotions}
                                        isClearable={false}
                                        onChange={(discountTypeCode) => {
                                            formik.setFieldValue("discount_type_code", discountTypeCode.value)
                                        }}
                                    />
                                </FormGroup>
                            </Col>
                            <Col md={6} sm={12}>
                                <FormGroup>
                                    <Label className="card-text">
                                        <Trans i18nKey="lb_apply_discount" />
                                    </Label>
                                    <Select
                                        id="promotion_id"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={discounts.find((discountType) => discountType.value === formik.values.discount_type_code)}
                                        options={discounts}
                                        isClearable={false}
                                        onChange={(discountTypeCode) => {
                                            formik.setFieldValue("discount_type_code", discountTypeCode.value)
                                        }}
                                    />
                                </FormGroup>
                            </Col>
                        </Row>
                    </CardBody>

                    {/* Comments */}
                    <CardBody className="invoice-padding">
                        <Row className="invoice-sales-total-wrapper">
                            <Col className="mt-md-0 mt-3" xs={{ size: 12, order: 2 }}>
                                <Input type="textarea" rows="1" placeholder={t("lb_comments")} />
                            </Col>
                        </Row>
                    </CardBody>
                    {/* Comments */}

                    <hr className="invoice-spacing mt-0" />

                    {/* Invoice Note */}
                    <CardBody className="invoice-padding py-0">
                        <Row>
                            <Col>
                                <FormGroup className="mb-2">
                                    <Label for="note" className="form-label font-weight-bold">
                                        <Trans i18nKey="lb_invoice_notes" />
                                    </Label>
                                </FormGroup>
                            </Col>
                        </Row>
                    </CardBody>
                    {/* /Invoice Note */}
                </Card>
            </Col>
            <Col xl={4} lg={5} md={12} className="ecommerce-application">
                <Card className="checkout-options">
                    <CardBody>
                        <label className="section-label mb-1">
                            <Trans i18nKey="lb_summary" />
                        </label>
                        <div className="price-details">
                            <ul className="list-unstyled">
                                <li className="price-detail">
                                    <div className="detail-title">
                                        <Trans i18nKey="lb_subtotal" />
                                    </div>
                                    <div className="detail-amt">598</div>
                                </li>
                                <li className="price-detail">
                                    <div className="detail-title">
                                        <Trans i18nKey="lb_promotion" />
                                    </div>
                                    <div className="detail-amt discount-amt text-success">-25</div>
                                </li>
                                <li className="price-detail">
                                    <div className="detail-title">
                                        <Trans i18nKey="lb_discount" />
                                    </div>
                                    <div className="detail-amt text-success">-1.3</div>
                                </li>
                                <li className="price-detail">
                                    <div className="detail-title">
                                        <Trans i18nKey="lb_tax" />
                                    </div>
                                    <div className="detail-amt">1.3</div>
                                </li>
                            </ul>
                            <hr />

                            <ul className="list-unstyled">
                                <li className="price-detail">
                                    <div className="detail-title detail-total">
                                        <Trans i18nKey="lb_total" />
                                    </div>
                                    <div className="detail-amt font-weight-bolder">PKR 574.6</div>
                                </li>
                            </ul>

                            <hr />

                            <label className="section-label mb-1">
                                <Trans i18nKey="lb_payment_via" />
                            </label>
                            <ul className="list-unstyled">
                                <li className="price-detail">
                                    <div className="detail-title">
                                        <Trans i18nKey="lb_cash" />
                                    </div>
                                    <div className="detail-amt">
                                        <Input className="bill-amt" placeholder="0" />
                                    </div>
                                </li>
                                <li className="price-detail">
                                    <div className="detail-title">
                                        <Trans i18nKey="lb_debit_card" />
                                    </div>
                                    <div className="detail-amt">
                                        <Input className="bill-amt" placeholder="0" />
                                    </div>
                                </li>
                                <li className="price-detail">
                                    <div className="detail-title">
                                        <Trans i18nKey="lb_credit_card" />
                                    </div>
                                    <div className="detail-amt">
                                        <Input className="bill-amt" placeholder="0" />
                                    </div>
                                </li>
                            </ul>
                            <Button color="primary" className="mt-2" block disabled={!products.length}>
                                <Trans i18nKey="btn_create_bill" />
                            </Button>
                        </div>
                    </CardBody>
                </Card>
            </Col>
        </Row>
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

export default connect(mapStateToProps, mapDispatchToProps)(BillForm)
