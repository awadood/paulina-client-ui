// ** React Imports
import { useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { Trans, useTranslation } from "react-i18next"
import Flatpickr from "react-flatpickr"
import Repeater from "@components/repeater"
import { Hash, Plus, X } from "react-feather"
import { Button, Card, CardText, CardBody, Col, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap"

// ** Source Import
import { paymentMethods } from "../constants"
import { loadBillableBookings, loadResources } from "@store/agenda"
import { loadDiscounts } from "@store/discounts"
import { loadPromotions } from "@store/promotions"

// ** Styles
import "@styles/base/pages/app-invoice.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/base/pages/app-ecommerce.scss"
import "./bill.scss"

const BillForm = (props) => {
    //TODO should remove discountId and callback
    const { billModal, setBillModal, customerId, agendaDate, discountId, callback } = { ...props }
    const { t } = useTranslation()
    const [billables, setBillables] = useState([])
    const [selectedDiscount, setSelectedDiscount] = useState()
    const [selectedPromotion, setSelectedPromotion] = useState()
    const [summary, setSummary] = useState({ subTotal: 0, promotion: 0, discount: 0, tax: 0, total: 0, cash: 0, cc: 0, dc: 0 })
    const [paymentVia, setPaymentVia] = useState({ cash: 0, cc: 0, dc: 0 })
    const [count, setCount] = useState(2)

    const modifyBillables = (updatedBillables) => {
        let subTotal = 0
        updatedBillables.map((billable) => {
            subTotal += billable.new_price
        })
        const total = subTotal - summary.promotion - summary.discount + summary.tax

        setBillables(updatedBillables)
        setSummary({ ...summary, subTotal, total })
        console.log(updatedBillables)
        console.log({ ...summary, subTotal, total })
    }

    const changePrice = (id, newPrice) => {
        if (isNaN(newPrice)) return

        const updated = billables.map((billable) => {
            if (billable.id === id && billable.retail_price !== newPrice) {
                return { ...billable, new_price: newPrice }
            }
            return { ...billable }
        })

        modifyBillables(updated)
    }

    const modifyPaymentVia = (method, amount) => {
        if (method === paymentMethods.CASH) setPaymentVia({ ...paymentVia, cash: amount })
        if (method === paymentMethods.CREDIT_CARD) setPaymentVia({ ...paymentVia, cc: amount })
        if (method === paymentMethods.DEBIT_CARD) setPaymentVia({ ...paymentVia, dc: amount })
    }

    useEffect(() => {
        if (agendaDate && customerId) {
            props.loadBillableBookings({ agendaDate, customerId }, ({ response }) => modifyBillables(response.data))
        }
        props.loadResources()
        props.loadDiscounts()
        props.loadPromotions()
    }, [])

    const deleteForm = (e) => {
        e.preventDefault()
        e.target.closest(".repeater-wrapper").remove()
    }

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
        <div className="invoice-edit-wrapper">
            <Row className="invoice-edit">
                <Col xl={8} md={7} sm={12}>
                    <Card className="invoice-preview-card">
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
                                            <Input type="number" className="invoice-edit-input" value={""} placeholder="XXX" disabled />
                                        </InputGroup>
                                    </div>
                                    <div className="d-flex align-items-center justify-content-md-end mb-1">
                                        <h4 className="invoice-title">
                                            <Trans i18nKey="lb_invoice_date" />
                                        </h4>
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

                        <hr className="my-0" />

                        {/* Service & Product Details - both should be handled under one repeator to css issues */}
                        <CardBody className="invoice-padding invoice-product-details">
                            <Repeater count={billables.length || 0}>
                                {(i) => {
                                    return (
                                        <Row key={i} className="repeater-wrapper">
                                            <Col className="d-flex product-details-border position-relative pe-0" sm="12">
                                                <Row className="w-100 pe-lg-0 pe-1 py-50">
                                                    <Col className="mb-lg-0 mt-lg-0 mt-1" lg="8" sm="12">
                                                        <CardText className="col-title mb-0">
                                                            <Trans i18nKey="lb_item_service" />
                                                        </CardText>
                                                        <span>{billables[i].service_name}</span>
                                                    </Col>
                                                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                                                        <CardText className="col-title mb-0">
                                                            <Trans i18nKey="lb_original_price" />
                                                        </CardText>
                                                        <Input
                                                            type="number"
                                                            className="bill-amt"
                                                            defaultValue={billables[i].retail_price}
                                                            disabled
                                                        />
                                                    </Col>
                                                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                                                        <CardText className="col-title mb-0">
                                                            <Trans i18nKey="lb_price_on_bill" />
                                                        </CardText>
                                                        <Input
                                                            type="number"
                                                            className={`bill-amt${isNaN(billables[i].new_price) ? " invalid" : ""}`}
                                                            defaultValue={billables[i].new_price}
                                                            onChange={(e) => changePrice(billables[i].id, e.target.value)}
                                                        />
                                                    </Col>
                                                </Row>
                                                <div className="d-flex justify-content-center border-start invoice-product-actions py-50 px-25">
                                                    <X size={18} className="cursor-pointer" onClick={deleteForm} />
                                                </div>
                                            </Col>
                                        </Row>
                                    )
                                }}
                            </Repeater>

                            <Row className="mt-1">
                                <Col sm="12" className="px-0">
                                    <Button color="primary" size="sm" className="btn-add-new" onClick={() => setCount(count + 1)}>
                                        <Plus size={14} className="me-25" /> <span className="align-middle">Add Product</span>
                                    </Button>
                                </Col>
                            </Row>
                        </CardBody>
                        {/* /Service & Product Details */}

                        {/* Discounts */}
                        <CardBody className="invoice-padding">
                            <Row className="invoice-sales-total-wrapper">
                                <Col md={6} sm={12} className="mb-1">
                                    <Label for="discount_type_code">
                                        <Trans i18nKey="lb_apply_promotion" />
                                    </Label>
                                    <Select
                                        id="discount_type_code"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={promotions.find((discountType) => discountType.value === selectedPromotion?.id)}
                                        options={promotions}
                                        isClearable={false}
                                        onChange={(discountTypeCode) => {
                                            setSelectedPromotion(discountTypeCode.value)
                                        }}
                                    />
                                </Col>
                                <Col md={6} sm={12} className="mb-1">
                                    <Label for="promotion_id">
                                        <Trans i18nKey="lb_apply_discount" />
                                    </Label>
                                    <Select
                                        id="promotion_id"
                                        className="react-select"
                                        classNamePrefix="select"
                                        value={discounts.find((discountType) => discountType.value === 1)}
                                        options={discounts}
                                        isClearable={false}
                                        onChange={(discountTypeCode) => {
                                            setSelectedDiscount(discountTypeCode.value)
                                        }}
                                    />
                                </Col>
                                <Col sm={12} className="mb-1">
                                    <Label for="comments">
                                        <Trans i18nKey="lb_comments" />
                                    </Label>
                                    <Input id="comments" type="textarea" rows="1" placeholder={t("ph_comments")} />
                                </Col>
                            </Row>
                        </CardBody>
                        {/* /Discounts */}

                        <hr className="my-0" />

                        {/* Invoice Note */}
                        <CardBody className="invoice-padding py-2">
                            <Row>
                                <Col>
                                    <Label>
                                        <Trans i18nKey="lb_invoice_notes" />
                                    </Label>
                                </Col>
                            </Row>
                        </CardBody>
                        {/* /Invoice Note */}
                    </Card>
                </Col>
                <Col xl={4} md={5} sm={12} className="ecommerce-application">
                    {/* Summary */}
                    <Card className="invoice-preview-card">
                        <CardBody>
                            <label className="section-label mb-1 fw-bolder text-dark">
                                <Trans i18nKey="lb_summary" />
                            </label>
                            <div className="amount-payable checkout-options">
                                <ul className="list-unstyled price-details">
                                    <li className="price-detail">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_subtotal" />
                                        </div>
                                        <div className="detail-amt">{summary.subTotal}</div>
                                    </li>
                                    <li className="price-detail">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_promotion" />
                                        </div>
                                        <div className="detail-amt discount-amt">{summary.promotion * -1}</div>
                                    </li>
                                    <li className="price-detail">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_discount" />
                                        </div>
                                        <div className="detail-amt discount-amt">{summary.discount * -1}</div>
                                    </li>
                                    <li className="price-detail">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_tax" />
                                        </div>
                                        <div className="detail-amt discount-amt">{summary.tax}</div>
                                    </li>
                                </ul>
                                <hr />
                                <ul className="list-unstyled price-details">
                                    <li className="price-detail fw-bolder">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_total" />
                                        </div>
                                        <div className="detail-amt">{summary.total}</div>
                                    </li>
                                </ul>
                                <hr />

                                <label className="section-label mb-1 fw-bolder text-dark">
                                    <Trans i18nKey="lb_payment_via" />
                                </label>
                                <ul className="list-unstyled price-details">
                                    <li className="price-detail">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_cash" />
                                        </div>
                                        <div className="detail-amt">
                                            <Input
                                                type="number"
                                                className={`bill-amt${isNaN(summary.cash) ? " is-invalid" : ""}`}
                                                defaultValue={summary.cash}
                                                onChange={(e) => modifyPaymentVia(paymentMethods.CASH, e.target.value)}
                                            />
                                        </div>
                                    </li>
                                    <li className="price-detail">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_debit_card" />
                                        </div>
                                        <div className="detail-amt">
                                            <Input
                                                type="number"
                                                className={`bill-amt${isNaN(summary.dc) ? " invalid" : ""}`}
                                                defaultValue={summary.dc}
                                                onChange={(e) => modifyPaymentVia(paymentMethods.DEBIT_CARD, e.target.value)}
                                            />
                                        </div>
                                    </li>
                                    <li className="price-detail">
                                        <div className="details-title">
                                            <Trans i18nKey="lb_credit_card" />
                                        </div>
                                        <div className="detail-amt">
                                            <Input
                                                type="number"
                                                className={`bill-amt${isNaN(summary.cc) ? " invalid" : ""}`}
                                                defaultValue={summary.cc}
                                                onChange={(e) => modifyPaymentVia(paymentMethods.CREDIT_CARD, e.target.value)}
                                            />
                                        </div>
                                    </li>
                                </ul>
                                <Button color="primary" className="mt-2" block disabled={!products.length}>
                                    <Trans i18nKey="btn_create_bill" />
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                    {/* /Summary */}
                </Col>
            </Row>
        </div>
    )
}

const mapStateToProps = (state) => ({
    discounts: state.discounts.data,
    promotions: state.promotions.data,
    billables: state.agenda.billables,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadPromotions: () => dispatch(loadPromotions()),
    loadDiscounts: () => dispatch(loadDiscounts()),
    loadResources: () => dispatch(loadResources()),
    loadBillableBookings: (payload, successHandler) => dispatch(loadBillableBookings(payload, successHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(BillForm)
