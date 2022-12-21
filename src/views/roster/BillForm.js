// ** React Imports
import { useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import moment from "moment"
import Select from "react-select"
import { Trans, useTranslation } from "react-i18next"
import Flatpickr from "react-flatpickr"
import { Hash, Plus } from "react-feather"
import { Button, Card, CardBody, Col, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap"

// ** Source Import
import { paymentMethods } from "./constants"
import ServiceItem from "./ServiceItem"
import ProductItem, { blankProduct } from "./ProductItem"
import Repeater from "@components/repeater"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import { createBill, loadBillableBookings, loadResources, loadEvents, updateBookingState } from "@store/agenda"
import { loadDiscounts } from "@store/discounts"
import { loadPromotions } from "@store/promotions"
import { overlayColor } from "@utils"

// ** Styles
import "@styles/base/pages/app-invoice.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/base/pages/app-ecommerce.scss"
import fullLogo from "@src/assets/images/logo/full-logo.svg"

const calculateTotal = ({ subtotal, promotion, discount, tax }) => subtotal - promotion - discount + tax

const calculateSubtotal = (bookings, products) => {
    let subtotal = 0
    bookings.map((booking) => {
        const finalPrice = Math.round(booking.final_price * 100) / 100 //ensure two decimal places
        subtotal = Math.round((subtotal + finalPrice) * 100) / 100
    })
    products.map((product) => {
        const finalPrice = Math.round(product.final_price * 100) / 100 //ensure two decimal places
        subtotal = Math.round((subtotal + finalPrice) * 100) / 100
    })

    return subtotal
}

const BillForm = (props) => {
    const { setBillModal, customerId, agendaDate, discounts, promotions } = { ...props }
    const { t } = useTranslation()
    const [billingDate, setBillingDate] = useState([new Date()])
    const [bookings, setBookings] = useState([])
    const [products, setProducts] = useState([])
    const [selectedDiscount, setSelectedDiscount] = useState()
    const [selectedPromotion, setSelectedPromotion] = useState()
    const [summary, setSummary] = useState({ subtotal: 0, promotion: 0, discount: 0, tax: 0, total: 0 })
    const [paymentVia, setPaymentVia] = useState({ cash: 0, credit_card: 0, debit_card: 0 })
    const [notes, setNotes] = useState(null)
    const [btnEnabled, setBtnEnabled] = useState(false)
    const [errorMessage, setErrorMessage] = useState()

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
        const subtotal = calculateSubtotal(updatedBookings, products)
        const total = calculateTotal({ ...summary, subtotal })
        setBookings(updatedBookings)
        setSummary({ ...summary, subtotal, total })
        validateBillingInfo(total, { ...paymentVia })
    }

    const onChangePrice = (id, finalPrice) => {
        if (isNaN(finalPrice)) return

        const updated = bookings.map((booking) => {
            if (booking.id === id && booking.retail_price !== finalPrice) {
                return { ...booking, final_price: finalPrice }
            }
            return { ...booking }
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

    const addBlankProduct = () => {
        const updated = JSON.parse(JSON.stringify(products))
        updated.push({ ...blankProduct })
        setProducts(updated)
    }

    const updateBlankProduct = (index, product) => {
        if (product.product_id === 0 || !(index >= 0)) return

        const parsedProducts = JSON.parse(JSON.stringify(products))
        parsedProducts[index] = { ...product }
        updateProducts(parsedProducts)
    }

    const updateProducts = (updatedProducts) => {
        setProducts(updatedProducts)
        const subtotal = calculateSubtotal(bookings, updatedProducts)
        const total = calculateTotal({ ...summary, subtotal })
        setSummary({ ...summary, subtotal, total })
    }

    const onRemoveItem = (bookingId, productIndex) => {
        if (bookingId > 0) {
            const updatedBookings = bookings.filter((booking) => booking.id !== bookingId)
            updateBookings(updatedBookings)
        }

        if (productIndex !== null && productIndex >= 0) {
            const updatedProducts = products.filter((product, index) => index !== productIndex)
            updateProducts(updatedProducts)
        }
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
        const productItems = []
        products.map((product) => {
            if (product.product_id > 0 && product.quantity > 0) {
                productItems.push({
                    product_id: product.product_id,
                    quantity: product.quantity,
                    discount_id: null,
                    final_price: product.final_price
                })
            }
        })
        const promotions = []
        const payment = { ...paymentVia }
        const customer_id = customerId
        const payload = { tx_date, services, products: productItems, promotions, payment, customer_id, notes: notes }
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

                            {/* Service & Product Details - both are handled under one repeator to avoid css issues */}
                            <CardBody className="invoice-padding invoice-product-details">
                                <Repeater count={(bookings.length || 0) + (products.length || 0) || 0}>
                                    {(i) => {
                                        if (i < bookings.length) {
                                            return (
                                                <ServiceItem
                                                    key={i}
                                                    booking={bookings[i]}
                                                    onChangePrice={onChangePrice}
                                                    removeItem={onRemoveItem}
                                                    cacnelBooking={props.updateBookingState}
                                                />
                                            )
                                        } else {
                                            return (
                                                <ProductItem
                                                    key={i}
                                                    index={i - bookings.length}
                                                    updateItem={updateBlankProduct}
                                                    removeItem={onRemoveItem}
                                                />
                                            )
                                        }
                                    }}
                                </Repeater>

                                <Row className="mt-1">
                                    <Col sm="12" className="px-0">
                                        <Button color="primary" size="sm" className="btn-add-new" onClick={addBlankProduct}>
                                            <Plus size={14} className="me-25" />{" "}
                                            <span className="align-middle">
                                                <Trans i18nKey="btn_add_product" />
                                            </span>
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
    updateBookingState: (payload) => dispatch(updateBookingState(payload)),
    createBill: (payload, successHandler, errorHandler) => dispatch(createBill(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(BillForm)
