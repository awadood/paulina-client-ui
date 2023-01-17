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
import { discountTypes, paymentMethods, GST_RATE, VAT_RATE } from "./constants"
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

//ensure two decimal places
const round = (value) => Math.round(value * 100) / 100

const calculateTotal = ({ subtotal, promotion, discount, pending, tax }) => round(subtotal - promotion - discount + tax + pending)

const calculateBalance = ({ cash, credit_card, debit_card }, total) => round(cash + credit_card + debit_card - total)

const calculateSubtotal = (bookings, products) => {
    let subtotal = 0
    bookings.map((booking) => {
        subtotal = subtotal + booking.final_price
    })
    products.map((product) => {
        subtotal = subtotal + product.final_price
    })

    return round(subtotal)
}

const calculateDiscount = (discountOption, subtotal) => {
    let discount = 0
    if (discountOption.discount_type_code === discountTypes.FIXED) {
        discount = discountOption.amount
    } else if (discountOption.discount_type_code === discountTypes.PERCENTAGE) {
        discount = (subtotal * discountOption.amount) / 100
    } else {
        console.log("invalid disocunt type")
    }

    return round(discount)
}

const calculatePromotion = (promotionOption, subtotal) => {
    return 0
}

const calculateTax = (coreConfig, otherTaxes, subtotal, discount, promotion) => {
    const taxable = subtotal - discount - promotion
    const gst = round((taxable * coreConfig[GST_RATE]) / 100)
    const vat = round((taxable * coreConfig[VAT_RATE]) / 100)
    let otherTaxAmount = 0
    otherTaxes.map((tax) => {
        const payable = round(tax.is_percentage ? (taxable * tax.amount) / 100 : tax.amount)
        otherTaxAmount = otherTaxAmount + payable
    })

    const totalTax = round(gst + vat + otherTaxAmount)

    return totalTax ? totalTax : null
}

const BillForm = (props) => {
    const { setBillModal, customerId, customerGroupId, agendaDate, discounts, promotions, coreConfig, taxes } = { ...props }
    const { t } = useTranslation()
    const [billingDate, setBillingDate] = useState([new Date()])
    const [bookings, setBookings] = useState([])
    const [products, setProducts] = useState([])
    const [selectedDiscount, setSelectedDiscount] = useState(null)
    const [selectedPromotion, setSelectedPromotion] = useState(null)
    const [summary, setSummary] = useState({ subtotal: 0, discount: 0, promotion: 0, tax: 0, pending: 0, total: 0 })
    const [paymentVia, setPaymentVia] = useState({ cash: 0, credit_card: 0, debit_card: 0, balance: 0 })
    const [notes, setNotes] = useState(null)
    const [adjustBalance, setAdjustBalance] = useState(false)

    const discountOptions = []
    discounts.map((discount) => {
        if ((discount.customer_group_id === customerGroupId || discount.customer_group_id === null) && discount.active) {
            discountOptions.push({
                value: discount.id,
                label: discount.name,
                amount: discount.amount,
                discount_type_code: discount.discount_type_code
            })
        }
    })

    const promotionOptions = []
    promotions.map((promotion) => {
        promotionOptions.push({
            value: promotion.id,
            label: promotion.name
        })
    })

    //discountOption and promotionOption must be undefined if no calculation needed
    const updateItems = (updatedBookings, updatedProducts, discountOption, promotionOption) => {
        const newDiscount = undefined === discountOption ? (selectedDiscount ? { ...selectedDiscount } : null) : discountOption
        const newPromotion = undefined === promotionOption ? (selectedPromotion ? { ...selectedPromotion } : null) : promotionOption
        if (updatedBookings !== null) setBookings(updatedBookings)
        if (updatedProducts !== null) setProducts(updatedProducts)
        setSelectedDiscount(discountOption)
        setSelectedPromotion(promotionOption)

        const subtotal = calculateSubtotal(
            updatedBookings === null ? bookings : updatedBookings,
            updatedProducts === null ? products : updatedProducts
        )
        const discount = newDiscount ? calculateDiscount(newDiscount, subtotal) : 0
        const promotion = newPromotion ? calculatePromotion(newPromotion, subtotal) : 0
        const tax = calculateTax(coreConfig, taxes, subtotal, discount, promotion)
        const total = calculateTotal({ ...summary, discount, promotion, subtotal, tax })
        const balance = calculateBalance({ ...paymentVia }, total)
        setSummary({ ...summary, discount, subtotal, total, tax })
        setPaymentVia({ ...paymentVia, balance })
    }

    const addBlankProduct = () => {
        const updatedProducts = JSON.parse(JSON.stringify(products))
        updatedProducts.push({ ...blankProduct })
        setProducts(updatedProducts)
    }

    const updateBlankProduct = (index, product) => {
        if (product.product_id === 0 || !(index >= 0)) return

        const parsedProducts = JSON.parse(JSON.stringify(products))
        parsedProducts[index] = { ...product }
        updateItems(null, parsedProducts, null, null)
    }

    const onChangePrice = (id, finalPrice) => {
        if (isNaN(finalPrice)) return

        const updatedBookings = bookings.map((booking) => {
            if (booking.id === id) {
                return { ...booking, final_price: finalPrice }
            }
            return { ...booking }
        })

        updateItems(updatedBookings, null)
    }

    const onPaymentReceived = (method, amount) => {
        let payment = null
        if (method === paymentMethods.CASH) payment = { ...paymentVia, cash: amount }
        if (method === paymentMethods.CREDIT_CARD) payment = { ...paymentVia, credit_card: amount }
        if (method === paymentMethods.DEBIT_CARD) payment = { ...paymentVia, debit_card: amount }
        if (payment === null) {
            console.error("unknown payment method. do nothing!")
            return
        }

        const balance = calculateBalance({ ...payment }, summary.total)
        setPaymentVia({ ...payment, balance })
    }

    const onRemoveItem = (bookingId, productIndex) => {
        if (bookingId > 0) {
            const updatedBookings = bookings.filter((booking) => booking.id !== bookingId)
            updateItems(updatedBookings, null)
        }

        if (productIndex !== null && productIndex >= 0) {
            const updatedProducts = products.filter((product, index) => index !== productIndex)
            updateItems(null, updatedProducts)
        }
    }

    //promotion can be sent as null if one of either disocunt or promotion has to be applied
    const onDiscountSelected = (discountOption) => updateItems(null, null, discountOption, undefined)

    //discount can be sent as null if one of either disocunt or promotion has to be applied
    const onPromotionSelected = (promotionOption) => updateItems(null, null, undefined, promotionOption)

    const onCreateBill = () => {
        const tx_date = moment(billingDate[0]).format("YYYY-MM-DD")
        const services = []
        bookings.map((booking) => {
            services.push({ booking_id: booking.id, final_price: booking.final_price })
        })
        const sold = []
        products.map((product) => {
            if (product.product_id > 0 && product.quantity > 0) {
                sold.push({ product_id: product.product_id, quantity: product.quantity, final_price: product.final_price })
            }
        })
        const discount = selectedDiscount ? { id: selectedDiscount.value, amount: summary.discount } : null
        const promotion = selectedPromotion ? { id: selectedPromotion.value, amount: summary.promotion } : null
        const cash = round(!adjustBalance ? paymentVia.cash - paymentVia.balance : paymentVia.cash)
        const payment = { ...paymentVia, cash, adjust_balance: adjustBalance }
        const { subtotal, pending, total, tax } = { ...summary }
        const payload = {
            services,
            products: sold,
            discount,
            promotion,
            tax,
            payment,
            subtotal,
            pending,
            total,
            tx_date,
            customer_id: customerId,
            notes
        }
        console.log(payload)

        const successHandler = ({ payload, response }) => {
            props.loadEvents(agendaDate)
            setBillModal(false)
            toast.success(`The bill of amount ${summary.subtotal} generated successfully`)
        }

        props.createBill(payload, successHandler)
    }

    useEffect(() => {
        if (agendaDate && customerId) {
            props.loadBillableBookings({ agendaDate, customerId }, ({ response }) => updateItems(response.data, null))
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
                                <Repeater count={bookings.length + products.length}>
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
                                                    products={products}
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

                            {/* Discount & Promotion */}
                            <CardBody className="invoice-padding">
                                <Row className="invoice-sales-total-wrapper">
                                    <Col md={6} sm={12} className="mb-1">
                                        <Label for="promotion_id">
                                            <Trans i18nKey="lb_apply_promotion" />
                                        </Label>
                                        <Select
                                            id="promotion_id"
                                            className="react-select"
                                            classNamePrefix="select"
                                            value={selectedPromotion}
                                            options={promotionOptions}
                                            isClearable={true}
                                            onChange={(promotion) => onPromotionSelected(promotion)}
                                        />
                                    </Col>
                                    <Col md={6} sm={12} className="mb-1">
                                        <Label for="discount_id">
                                            <Trans i18nKey="lb_apply_discount" />
                                        </Label>
                                        <Select
                                            id="discount_id"
                                            className="react-select"
                                            classNamePrefix="select"
                                            value={selectedDiscount}
                                            options={discountOptions}
                                            isClearable={true}
                                            onChange={(discount) => onDiscountSelected(discount)}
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
                            {/* /Discount & Promotion */}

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
                        <div className="checkout-options">
                            <Card>
                                <CardBody>
                                    <div className="price-details">
                                        <h6 className="price-title mt-0">
                                            <Trans i18nKey="lb_summary" />
                                        </h6>
                                        <ul className="list-unstyled">
                                            <li className="price-detail">
                                                <div className="detail-title">
                                                    <Trans i18nKey="lb_subtotal" />
                                                </div>
                                                <div className="detail-amt">{summary.subtotal}</div>
                                            </li>
                                            <li className="price-detail">
                                                <div className="detail-title">
                                                    <Trans i18nKey="lb_promotion" />
                                                </div>
                                                <div className="detail-amt">{summary.promotion * -1}</div>
                                            </li>
                                            <li className="price-detail">
                                                <div className="detail-title">
                                                    <Trans i18nKey="lb_discount" />
                                                </div>
                                                <div className="detail-amt">{summary.discount * -1}</div>
                                            </li>
                                            <li className="price-detail">
                                                <div className="detail-title">
                                                    <Trans i18nKey="lb_tax" />
                                                </div>
                                                <div className="detail-amt">{summary.tax}</div>
                                            </li>
                                            <li className="price-detail">
                                                <div className="detail-title">
                                                    <Trans i18nKey="lb_pending" />
                                                </div>
                                                <div className="detail-amt">{summary.pending}</div>
                                            </li>
                                        </ul>
                                        <hr />
                                        <ul className="list-unstyled">
                                            <li className="price-detail fw-bolder">
                                                <div className="detail-title">
                                                    <Trans i18nKey="lb_total" />
                                                </div>
                                                <div className="detail-amt">{summary.total}</div>
                                            </li>
                                        </ul>
                                        <hr />

                                        <h6 className="price-title">
                                            <Trans i18nKey="lb_payment_via" />
                                        </h6>
                                        <ul className="list-unstyled">
                                            <li className="price-detail">
                                                <div className="detail-title">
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
                                                <div className="detail-title">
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
                                            <li className="price-detail">
                                                <div className="detail-title">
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
                                                <div className="detail-title">
                                                    <Trans i18nKey="lb_balance" />
                                                </div>
                                                <div className={`detail-amt text-${paymentVia.balance < 0 ? "danger" : "success"}`}>
                                                    {paymentVia.balance}
                                                </div>
                                            </li>
                                            <li className="price-detail">
                                                <div className="detail-title">
                                                    <div className="form-check">
                                                        <Input
                                                            type="radio"
                                                            id="bal_return"
                                                            name="balance"
                                                            checked={!adjustBalance}
                                                            onChange={() => setAdjustBalance(false)}
                                                        />
                                                        <Label className="form-check-label" for="bal_return">
                                                            <Trans i18nKey="lb_balance_return" />
                                                        </Label>
                                                    </div>
                                                    <div className="form-check mt-50">
                                                        <Input
                                                            type="radio"
                                                            name="balance"
                                                            id="bal_adjust"
                                                            checked={adjustBalance}
                                                            onChange={() => setAdjustBalance(true)}
                                                        />
                                                        <Label className="form-check-label" for="bal_adjust">
                                                            <Trans i18nKey="lb_balance_adjust" />
                                                        </Label>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                        <Button
                                            color="primary"
                                            className="mt-2"
                                            block
                                            disabled={!(adjustBalance || (paymentVia.balance >= 0 && paymentVia.balance <= paymentVia.cash))}
                                            onClick={onCreateBill}
                                        >
                                            <Trans i18nKey="btn_create_bill" />
                                        </Button>
                                    </div>
                                </CardBody>
                            </Card>
                        </div>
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
    coreConfig: state.auth.user.config,
    taxes: state.auth.user.taxes,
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
