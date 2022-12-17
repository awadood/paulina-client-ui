// ** React Imports
import { useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import moment from "moment"
import Select from "react-select"
import { Trans, useTranslation } from "react-i18next"
import Flatpickr from "react-flatpickr"
import { Hash, Plus, X } from "react-feather"
import { Button, Card, CardText, CardBody, Col, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap"

// ** Source Import
import { paymentMethods } from "./constants"
import Repeater from "@components/repeater"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import { loadBillableBookings, loadResources, loadEvents, createBill } from "@store/agenda"
import { loadDiscounts } from "@store/discounts"
import { loadPromotions } from "@store/promotions"
import { overlayColor } from "@utils"

// ** Styles
import "@styles/base/pages/app-invoice.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/base/pages/app-ecommerce.scss"
import product27 from "@src/assets/images/pages/eCommerce/27.png"
import product26 from "@src/assets/images/pages/eCommerce/26.png"
import fullLogo from "@src/assets/images/logo/full-logo.svg"

const BillForm = (props) => {
    const { setBillModal, customerId, agendaDate } = { ...props }
    const { t } = useTranslation()
    const [billingDate, setBillingDate] = useState([new Date()])
    const [bookings, setBookings] = useState([])
    const [selectedDiscount, setSelectedDiscount] = useState()
    const [selectedPromotion, setSelectedPromotion] = useState()
    const [summary, setSummary] = useState({ subtotal: 0, promotion: 0, discount: 0, tax: 0, total: 0 })
    const [paymentVia, setPaymentVia] = useState({ cash: 0, credit_card: 0, debit_card: 0 })
    const [notes, setNotes] = useState(null)
    const [btnEnabled, setBtnEnabled] = useState(false)
    const [errorMessage, setErrorMessage] = useState()
    const [count, setCount] = useState(2)

    const validateBillingInfo = (total, payment) => {
        if (total === payment.cash + payment.credit_card + payment.debit_card) {
            setBtnEnabled(true)
            setErrorMessage(null)
        } else {
            setBtnEnabled(false)
            setErrorMessage(`Either receive amount equal to ${total} or give extra discount`)
        }
    }

    const updateBookings = (updatedBookings) => {
        let subtotal = 0
        updatedBookings.map((billable) => {
            const finalPrice = Math.round(billable.final_price * 100) / 100 //ensure two decimal places
            subtotal += finalPrice
        })
        const total = subtotal - summary.promotion - summary.discount + summary.tax

        setBookings(updatedBookings)
        setSummary({ ...summary, subtotal, total })
        validateBillingInfo(total, { ...paymentVia })
    }

    const onChangePrice = (id, finalPrice) => {
        if (isNaN(finalPrice)) return

        const updated = bookings.map((billable) => {
            if (billable.id === id && billable.retail_price !== finalPrice) {
                return { ...billable, final_price: finalPrice }
            }
            return { ...billable }
        })

        updateBookings(updated)
    }

    const onPaymentReceived = (method, amount) => {
        let payment = null
        if (method === paymentMethods.CASH) payment = { ...paymentVia, cash: amount }
        if (method === paymentMethods.CREDIT_CARD) payment = { ...paymentVia, credit_card: amount }
        if (method === paymentMethods.DEBIT_CARD) payment = { ...paymentVia, debit_card: amount }

        setPaymentVia(payment)
        validateBillingInfo(summary.total, payment)
    }

    const onCreateBill = () => {
        setBtnEnabled(false)
        const tx_date = moment(billingDate[0]).format("YYYY-MM-DD")
        const services = []
        bookings.map((booking) => {
            services.push({
                booking_id: booking.id,
                discount_id: null,
                final_price: booking.final_price
            })
        })
        const products = []
        const promotions = []
        const payment = { ...paymentVia }
        const customer_id = customerId
        const payload = { tx_date, services, products, promotions, payment, customer_id, notes: notes }
        console.log(payload)

        const successHandler = ({ payload, response }) => {
            props.loadEvents(agendaDate)
            setBillModal(false)
            toast.success(`The bill of amount ${summary.subtotal} generated successfully`)
        }

        props.createBill(payload, successHandler)
        setBtnEnabled(true)
    }

    useEffect(() => {
        if (agendaDate && customerId) {
            props.loadBillableBookings({ agendaDate, customerId }, ({ response }) => updateBookings(response.data))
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
            image: product27,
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
            image: product26,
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
            image: product27,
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
            <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                <Row className="invoice-edit">
                    <Col xl={8} md={7} sm={12}>
                        <Card className="invoice-preview-card">
                            {/* Header */}
                            <CardBody className="invoice-padding pb-0">
                                <div className="d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0">
                                    <div>
                                        <div className="logo-wrapper">
                                            <img src={fullLogo} height={26} />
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
                                                <Input type="number" className="invoice-edit-input" value={""} disabled />
                                            </InputGroup>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-md-end mb-1">
                                            <h4 className="invoice-title">
                                                <Trans i18nKey="lb_invoice_date" />
                                            </h4>
                                            <Flatpickr
                                                value={billingDate}
                                                options={{ dateFormat: "M j, Y", altFormat: "Y-m-d" }}
                                                onChange={(date) => setBillingDate(date)}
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
                                <Repeater count={bookings.length || 0}>
                                    {(i) => {
                                        return (
                                            <Row key={i} className="repeater-wrapper">
                                                <Col className="d-flex product-details-border position-relative pe-0" sm="12">
                                                    <Row className="w-100 pe-lg-0 pe-1 py-50">
                                                        <Col className="mb-lg-0 mt-lg-0 mt-1" lg="8" sm="12">
                                                            <CardText className="col-title mb-0">
                                                                <Trans i18nKey="lb_item_service" />
                                                            </CardText>
                                                            <span>{bookings[i].service_name}</span>
                                                        </Col>
                                                        <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                                                            <CardText className="col-title mb-0">
                                                                <Trans i18nKey="lb_original_price" />
                                                            </CardText>
                                                            <Input
                                                                type="number"
                                                                className="bill-amt"
                                                                defaultValue={bookings[i].retail_price}
                                                                disabled
                                                            />
                                                        </Col>
                                                        <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                                                            <CardText className="col-title mb-0">
                                                                <Trans i18nKey="lb_price_on_bill" />
                                                            </CardText>
                                                            <Input
                                                                type="number"
                                                                className={`bill-amt${isNaN(bookings[i].final_price) ? " invalid" : ""}`}
                                                                defaultValue={bookings[i].final_price}
                                                                onChange={(e) => onChangePrice(bookings[i].id, +e.target.value)}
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
                                            <div className="detail-amt">{summary.subtotal}</div>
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
                                                    className={`bill-amt${isNaN(paymentVia.cash) ? " invalid" : ""}`}
                                                    placeholder={paymentVia.cash}
                                                    onChange={(e) => onPaymentReceived(paymentMethods.CASH, +e.target.value)}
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
                                                    className={`bill-amt${isNaN(paymentVia.debit_card) ? " invalid" : ""}`}
                                                    placeholder={paymentVia.debit_card}
                                                    onChange={(e) => onPaymentReceived(paymentMethods.DEBIT_CARD, +e.target.value)}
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
                                                    className={`bill-amt${isNaN(paymentVia.credit_card) ? " invalid" : ""}`}
                                                    placeholder={paymentVia.credit_card}
                                                    onChange={(e) => onPaymentReceived(paymentMethods.CREDIT_CARD, +e.target.value)}
                                                />
                                            </div>
                                        </li>
                                        {errorMessage && (
                                            <li className="price-detail">
                                                <div className="details-title text-danger">{errorMessage}</div>
                                            </li>
                                        )}
                                    </ul>
                                    <Button color="primary" className="mt-2" block disabled={!btnEnabled} onClick={onCreateBill}>
                                        <Trans i18nKey="btn_create_bill" />
                                    </Button>
                                </div>
                            </CardBody>
                        </Card>
                        {/* /Summary */}
                    </Col>
                </Row>
            </UILoader>
        </div>
    )
}

const mapStateToProps = (state) => ({
    discounts: state.discounts.data,
    promotions: state.promotions.data,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadPromotions: () => dispatch(loadPromotions()),
    loadDiscounts: () => dispatch(loadDiscounts()),
    loadResources: () => dispatch(loadResources()),
    loadEvents: (agendaDate) => dispatch(loadEvents(agendaDate)),
    loadBillableBookings: (payload, successHandler) => dispatch(loadBillableBookings(payload, successHandler)),
    createBill: (payload, successHandler, errorHandler) => dispatch(createBill(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(BillForm)
