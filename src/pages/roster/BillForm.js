// ** React Imports
import { useEffect, useState } from 'react'
import DatePicker from 'react-datepicker'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { format, parse } from 'date-fns'

// ** MUI Imports
import {
    Backdrop,
    Box,
    Button,
    Card,
    CardContent,
    Collapse,
    CircularProgress,
    Divider,
    FormControl,
    FormControlLabel,
    FormHelperText,
    Grid,
    InputAdornment,
    Radio,
    RadioGroup,
    TextField,
    Typography
} from '@mui/material'
import { styled, useTheme } from '@mui/material/styles'

// ** Source Import
import { discountTypes, paymentMethods } from './constants'
import ServiceItem from './ServiceItem'
import ProductItem, { blankProduct } from './ProductItem'
import Icon from 'src/@core/components/icon'
import CustomChip from 'src/@core/components/mui/chip'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import Repeater from 'src/@core/components/repeater'
import { DF_DATE, DF_FRIENDLY1 } from 'src/pages/utility/formats'
import { calculatePromotion, loadBillableBookings, loadResources, loadEvents, updateBookingState } from 'src/store/app/agenda'
import { loadDiscounts } from 'src/store/app/discounts'
import { loadPromotions } from 'src/store/app/promotions'
import { createBill, findBill } from 'src/store/app/sales'
import CustomInput from 'src/views/pages/pickers/CustomInput'

const RepeaterWrapper = styled(CardContent)(({ theme }) => ({
    padding: theme.spacing(16, 10, 10),
    '& .repeater-wrapper + .repeater-wrapper': {
        marginTop: theme.spacing(10)
    },
    [theme.breakpoints.down('md')]: {
        paddingTop: theme.spacing(10)
    },
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(6)
    }
}))

const summarySx = { gap: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }

//ensure two decimal places
const round = value => Math.round(value * 100) / 100

const calculateTotal = ({ subtotal, promotion, discount, pending, tax }) => round(subtotal - promotion - discount + tax + pending)

const calculateBalance = ({ cash, credit_card, debit_card }, total) => round(cash + credit_card + debit_card - total)

const calculateSubtotal = (bookings, products) => {
    let subtotal = 0
    bookings.map(booking => {
        subtotal = subtotal + booking.final_price
    })
    products.map(product => {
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
        console.log('invalid disocunt type')
    }

    return round(discount)
}

const calculateTax = (taxes, subtotal, discount, promotion) => {
    const taxable = round(subtotal - discount - promotion)
    let taxAmount = 0
    taxes.map(tax => {
        const payable = round(tax.is_percentage ? (taxable * tax.amount) / 100 : tax.amount)
        taxAmount = taxAmount + payable
    })

    return round(taxAmount) || 0
}

const BillForm = props => {
    //** States */
    const { setBillModal, billId, customerId, customerGroupId, agendaDate } = { ...props }
    const discounts = useSelector(state => state.discounts.data)
    const promotions = useSelector(state => state.promotions.data)
    const taxes = useSelector(state => state.taxes.data)
    const [billingDate, setBillingDate] = useState(new Date())
    const [bookings, setBookings] = useState([])
    const [products, setProducts] = useState([])
    const [appliedDiscount, setAppliedDiscount] = useState(null)
    const [appliedPromotions, setAppliedPromotions] = useState([])
    const [summary, setSummary] = useState({ subtotal: 0, discount: 0, promotion: 0, tax: 0, pending: 0, total: 0 })
    const [paymentVia, setPaymentVia] = useState({ cash: 0, credit_card: 0, debit_card: 0, balance: 0 })
    const [notes, setNotes] = useState(null)
    const [adjustBalance, setAdjustBalance] = useState(false)
    const [loading, setLoading] = useState(false)
    const [promoError, setPromoError] = useState('')
    const { t } = useTranslation()
    const dispatch = useDispatch()
    const theme = useTheme()

    const [invoiceNumber, setInvoiceNumber] = useState()

    //discountOption and promoOptions must be undefined if no calculation
    //needed, one of these must be null as either of these has to be applied.
    const updateItems = (updatedBookings, updatedProducts, discountOption, promoOptions) => {
        const newDiscount = undefined === discountOption ? (appliedDiscount ? { ...appliedDiscount } : null) : discountOption
        const newPromotions = undefined === promoOptions ? appliedPromotions : promoOptions || []
        if (updatedBookings !== null) setBookings(updatedBookings)
        if (updatedProducts !== null) setProducts(updatedProducts)
        setAppliedDiscount(newDiscount)
        setAppliedPromotions(newPromotions)
        setPromoError('')

        const updateTotals = promotionAmount => {
            const subtotal = calculateSubtotal(updatedBookings || bookings, updatedProducts || products)
            const discount = newDiscount ? calculateDiscount(newDiscount, subtotal) : 0
            const promotion = promotionAmount || 0
            const tax = calculateTax(taxes, subtotal, discount, promotion)
            const total = calculateTotal({ ...summary, discount, promotion, subtotal, tax })
            const balance = calculateBalance({ ...paymentVia }, total)
            setSummary({ ...summary, discount, promotion, subtotal, total, tax })
            setPaymentVia({ ...paymentVia, balance })
        }

        if (newPromotions.length > 0) {
            const updatedOrExisting = updatedProducts || products
            const items = []
            updatedOrExisting.map(product => {
                if (product.product_id > 0 && product.quantity > 0) {
                    items.push({ product_id: product.product_id, quantity: product.quantity, final_price: product.final_price })
                }
            })
            const payload = {
                customer_id: customerId,
                billing_date: format(billingDate, DF_DATE, new Date()),
                services: JSON.parse(JSON.stringify(updatedBookings || bookings)).map(booking => booking.service_id),
                products: items,
                promotions: newPromotions.map(promotion => promotion.id)
            }
            const handleCalc = ({ response }) => {
                setAppliedPromotions(response.data.calculations)
                updateTotals(response.data.total)
            }
            const handleError = ({ error }) => {
                setPromoError(error.data.message)
                updateTotals()
            }
            dispatch(calculatePromotion(payload, handleCalc, handleError))
        } else {
            updateTotals()
        }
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
        updateItems(null, parsedProducts)
    }

    const onChangePrice = (id, finalPrice) => {
        if (isNaN(finalPrice)) return

        const updatedBookings = bookings.map(booking => {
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
            console.error('unknown payment method. do nothing!')
            return
        }

        const balance = calculateBalance({ ...payment }, summary.total)
        setPaymentVia({ ...payment, balance })
    }

    const onRemoveItem = (bookingId, productIndex) => {
        if (bookingId > 0) {
            const updatedBookings = bookings.filter(booking => booking.id !== bookingId)
            updateItems(updatedBookings, null)
        }

        if (productIndex !== null && productIndex >= 0) {
            const updatedProducts = products.filter((product, index) => index !== productIndex)
            updateItems(null, updatedProducts)
        }
    }

    const onCreateBill = () => {
        const tx_date = format(billingDate, DF_DATE, new Date())
        const services = []
        bookings.map(booking => services.push({ booking_id: booking.id, final_price: booking.final_price }))
        const sold = []
        products.map(product => {
            if (product.product_id > 0 && product.quantity > 0) {
                sold.push({ product_id: product.product_id, quantity: product.quantity, final_price: product.final_price })
            }
        })
        const discount = appliedDiscount ? { id: appliedDiscount.id, amount: summary.discount } : null
        const promotions = appliedPromotions.length > 0 ? appliedPromotions.map(p => ({ id: p.id, amount: p.amount })) : null
        const cash = round(!adjustBalance ? paymentVia.cash - paymentVia.balance : paymentVia.cash)
        const payment = { ...paymentVia, cash, adjust_balance: adjustBalance }
        const { subtotal, pending, total, tax } = { ...summary }
        console.log(promotions)
        const payload = {
            services,
            products: sold,
            discount,
            promotion: promotions ? { total: summary.promotion, promotions } : null,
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
            dispatch(loadEvents(agendaDate))
            setBillModal(false)
            toast.success(`The bill of amount ${payload.total} generated successfully`)
        }

        dispatch(createBill(payload, successHandler))
    }

    useEffect(() => {
        if (billId) {
            const updateStates = ({ response }) => {
                const bill = response.data
                setBookings(bill['bookings_serialized'] || [])
                setProducts(bill['products_serialized'] || [])
                setBillingDate(parse(bill['billing_date'], DF_DATE, new Date()))
                setNotes(bill['notes'])
                setAdjustBalance(bill['adjust_balance'])
                if (bill['discount']) setAppliedDiscount(bill['discount_serialized']['id'])
                if (bill['promotion']) setAppliedPromotions(bill['promotions_serialized'])
                setSummary({
                    subtotal: bill['subtotal'],
                    discount: bill['discount'],
                    promotion: bill['promotion'],
                    tax: bill['tax'],
                    pending: bill['previous_balance'],
                    total: bill['total']
                })
                setPaymentVia({
                    cash: round(bill['cash'] + bill['balance']),
                    credit_card: bill['credit_card'],
                    debit_card: bill['debit_card'],
                    balance: bill['balance']
                })
                setLoading(false)
            }

            const billNotFound = error => {
                console.log(error)
                toast.error('Bill not found')
                setLoading(false)
            }
            setLoading(true)
            dispatch(findBill(billId, updateStates, billNotFound))
        } else if (agendaDate && customerId) {
            dispatch(loadBillableBookings({ agendaDate, customerId }, ({ response }) => updateItems(response.data, null)))
        }

        dispatch(loadResources())
        dispatch(loadDiscounts())
        dispatch(loadPromotions())
    }, [])

    return (
        <Grid container spacing={6}>
            <Backdrop sx={{ color: '#fff', zIndex: theme => theme.zIndex.drawer + 1 }} open={loading} onClick={() => setLoading(false)}>
                <CircularProgress color='inherit' />
            </Backdrop>
            <Grid item xl={9} md={8} xs={12}>
                <Card>
                    {/* Header */}
                    <CardContent sx={{ pt: `${theme.spacing(6)}`, px: `${theme.spacing(10)}`, pb: `0` }}>
                        <Grid container>
                            <Grid item sm={6} xs={12} sx={{ mb: { xl: 0, xs: 4 } }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <Box sx={{ mb: 6, display: 'flex', alignItems: 'center' }}>
                                        <img src='/images/logos/full-logo.svg' height={26} />
                                    </Box>
                                    <div>
                                        <Typography sx={{ color: 'text.secondary' }}>Office 149, 450 South Brand Brooklyn</Typography>
                                        <Typography sx={{ color: 'text.secondary' }}>San Diego County, CA 91905, USA</Typography>
                                        <Typography sx={{ color: 'text.secondary' }}>+1 (123) 456 7891, +44 (876) 543 2198</Typography>
                                    </div>
                                </Box>
                            </Grid>
                            <Grid item sm={6} xs={12}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xl: 'flex-end', xs: 'flex-end' } }}>
                                    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
                                        <Typography sx={{ mr: 5 }}>
                                            <Trans i18nKey='lb_invoice' />
                                        </Typography>
                                        <TextField
                                            size='small'
                                            disabled
                                            defaultValue={invoiceNumber}
                                            sx={{ width: '10rem' }}
                                            InputProps={{ startAdornment: <InputAdornment position='start'>#</InputAdornment> }}
                                        />
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Typography sx={{ mr: 5, whiteSpace: 'pre' }}>
                                            <Trans i18nKey='lb_invoice_date' />
                                        </Typography>
                                        <DatePicker
                                            selected={billingDate}
                                            shouldCloseOnSelect={true}
                                            popperPlacement='bottom-start'
                                            dateFormat={DF_FRIENDLY1}
                                            onChange={date => setBillingDate(date)}
                                            customInput={<CustomInput size='small' sx={{ width: '10rem' }} />}
                                        />
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                    {/* /Header */}

                    <Divider />

                    {/* Service & Product Details - both are handled under one repeator to avoid css issues */}
                    <RepeaterWrapper>
                        <Repeater count={bookings.length + products.length}>
                            {i => {
                                const Tag = i === 0 ? Box : Collapse

                                if (i < bookings.length) {
                                    return (
                                        <Tag key={i} className='repeater-wrapper' {...(i !== 0 ? { in: true } : {})}>
                                            <ServiceItem
                                                key={i}
                                                booking={bookings[i]}
                                                onChangePrice={onChangePrice}
                                                removeItem={onRemoveItem}
                                                cacnelBooking={payload => dispatch(updateBookingState(payload))}
                                            />
                                        </Tag>
                                    )
                                } else {
                                    return (
                                        <Tag key={i} className='repeater-wrapper' {...(i !== 0 ? { in: true } : {})}>
                                            <ProductItem
                                                key={i}
                                                index={i - bookings.length}
                                                products={products}
                                                updateItem={updateBlankProduct}
                                                removeItem={onRemoveItem}
                                            />
                                        </Tag>
                                    )
                                }
                            }}
                        </Repeater>

                        <Grid container sx={{ mt: 4 }}>
                            <Grid item xs={12} sx={{ px: 0 }}>
                                <Button variant='contained' startIcon={<Icon icon='ic:baseline-plus' />} onClick={addBlankProduct}>
                                    <Trans i18nKey='btn_add_product' />
                                </Button>
                            </Grid>
                        </Grid>
                    </RepeaterWrapper>
                    {/* /Service & Product Details */}

                    <Divider />

                    {/* Discount & Promotion */}
                    <CardContent sx={{ p: [`${theme.spacing(6)} !important`, `${theme.spacing(10)} !important`] }}>
                        <Grid container spacing={5}>
                            <Grid item xs={12} md={6}>
                                <FormControl fullWidth>
                                    <CustomAutocomplete
                                        multiple
                                        value={appliedPromotions}
                                        options={promotions}
                                        isOptionEqualToValue={(option, value) => option.id === value.id}
                                        getOptionLabel={option => promotions.find(p => p.id === option.id)?.description || ''}
                                        onChange={(event, newPromotions) => updateItems(null, null, null, newPromotions)}
                                        renderInput={params => <CustomTextField {...params} label={t('lb_apply_promotion')} />}
                                        renderOption={(props, option) => (
                                            <li {...props} key={`promo${option.id}`}>
                                                {option.description}
                                            </li>
                                        )}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{promoError && promoError}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <FormControl fullWidth size='small'>
                                    <CustomAutocomplete
                                        value={appliedDiscount}
                                        options={discounts.filter(
                                            d => (d.customer_group_id === customerGroupId || d.customer_group_id === null) && d.active
                                        )}
                                        isOptionEqualToValue={(option, value) => option.id === value.id}
                                        getOptionLabel={option => discounts.find(d => d.id === option.id)?.name || ''}
                                        onChange={(event, newDiscount) => updateItems(null, null, newDiscount, null)}
                                        renderInput={params => <CustomTextField {...params} label={t('lb_apply_discount')} />}
                                        renderOption={(props, option) => (
                                            <li {...props} key={`disc${option.id}`}>
                                                {option.name}
                                            </li>
                                        )}
                                    />
                                </FormControl>
                            </Grid>

                            {billId > 0 && (
                                <Grid item xs={12}>
                                    <TextField multiline fullWidth rows={1} label={t('lb_comments')} placeholder={t('ph_comments')} />
                                </Grid>
                            )}
                        </Grid>
                    </CardContent>
                    {/* /Discount & Promotion */}

                    <Divider />

                    <CardContent sx={{ px: [6, 10], py: '1.2rem !important' }}>
                        <Typography sx={{ color: 'text.primary', fontSize: '0.875rem' }}>
                            <Trans i18nKey='lb_invoice_notes' />
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            {/* Summary Section */}
            <Grid item xl={3} md={4} xs={12}>
                <Box sx={{ mb: 4, borderRadius: 1, border: theme => `1px solid ${theme.palette.divider}` }}>
                    <CardContent sx={{ py: theme => `${theme.spacing(3.5)} !important` }}>
                        <Typography sx={{ mb: 4, fontWeight: 700 }}>
                            <Trans i18nKey='lb_summary' />
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Box sx={{ mb: 2, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_subtotal' />
                                </Typography>
                                <Typography variant='body2'>{summary.subtotal}</Typography>
                            </Box>
                            <Box sx={{ mb: 2, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_promotion' />
                                </Typography>
                                <Typography variant='body2'>{summary.promotion * -1}</Typography>
                            </Box>
                            <Box sx={{ mb: 2, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_discount' />
                                </Typography>
                                <Typography variant='body2'>{summary.discount * -1}</Typography>
                            </Box>
                            <Box sx={{ mb: 2, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_tax' />
                                </Typography>
                                <Typography variant='body2'>{summary.tax}</Typography>
                            </Box>
                            <Box sx={{ ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_pending' />
                                </Typography>
                                {summary.pending > 0 ? (
                                    <CustomChip rounded size='small' skin='light' color='error' label={summary.pending} />
                                ) : (
                                    <Typography variant='body2'>{summary.pending}</Typography>
                                )}
                            </Box>
                        </Box>
                    </CardContent>
                    <Divider sx={{ my: '0 !important' }} />
                    <CardContent sx={{ py: theme => `${theme.spacing(2.5)} !important` }}>
                        <Box sx={{ ...summarySx }}>
                            <Typography sx={{ fontWeight: 500 }}>
                                <Trans i18nKey='lb_total' />
                            </Typography>
                            <Typography sx={{ fontWeight: 500 }}>{summary.total}</Typography>
                        </Box>
                    </CardContent>
                    <Divider sx={{ my: '0 !important' }} />
                    <CardContent sx={{ py: theme => `${theme.spacing(3.5)} !important` }}>
                        <Typography sx={{ mb: 4, fontWeight: 700 }}>
                            <Trans i18nKey='lb_payment_via' />
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Box sx={{ mb: 1, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_cash' />
                                </Typography>
                                <TextField
                                    type='number'
                                    variant='standard'
                                    InputProps={{ startAdornment: <InputAdornment position='start'>$</InputAdornment> }}
                                    placeholder={`${paymentVia.cash}`}
                                    error={Boolean(isNaN(paymentVia.cash))}
                                    onChange={e => onPaymentReceived(paymentMethods.CASH, +e.target.value)}
                                />
                            </Box>
                            <Box sx={{ mb: 1, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_credit_card' />
                                </Typography>
                                <TextField
                                    type='number'
                                    variant='standard'
                                    InputProps={{ startAdornment: <InputAdornment position='start'>$</InputAdornment> }}
                                    placeholder={`${paymentVia.credit_card}`}
                                    error={Boolean(isNaN(paymentVia.credit_card))}
                                    onChange={e => onPaymentReceived(paymentMethods.CREDIT_CARD, +e.target.value)}
                                />
                            </Box>
                            <Box sx={{ mb: 1, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_debit_card' />
                                </Typography>
                                <TextField
                                    type='number'
                                    variant='standard'
                                    InputProps={{ startAdornment: <InputAdornment position='start'>$</InputAdornment> }}
                                    placeholder={`${paymentVia.debit_card}`}
                                    error={Boolean(isNaN(paymentVia.debit_card))}
                                    onChange={e => onPaymentReceived(paymentMethods.DEBIT_CARD, +e.target.value)}
                                />
                            </Box>
                            <Box sx={{ mb: 1, ...summarySx }}>
                                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                                    <Trans i18nKey='lb_balance' />
                                </Typography>
                                <Typography variant='body2' sx={{ color: `${paymentVia.balance < 0 ? 'error.main' : 'success.main'}` }}>
                                    {paymentVia.balance}
                                </Typography>
                            </Box>
                            <Box sx={{ ...summarySx }}>
                                <RadioGroup value={adjustBalance} name='balance'>
                                    <FormControlLabel
                                        value={false}
                                        control={<Radio />}
                                        label={t('lb_balance_return')}
                                        onChange={() => setAdjustBalance(false)}
                                    />
                                    <FormControlLabel
                                        value={true}
                                        control={<Radio />}
                                        label={t('lb_balance_adjust')}
                                        onChange={() => setAdjustBalance(true)}
                                    />
                                </RadioGroup>
                            </Box>
                        </Box>
                    </CardContent>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        fullWidth
                        variant='contained'
                        disabled={!(adjustBalance || (paymentVia.balance >= 0 && paymentVia.balance <= paymentVia.cash))}
                        onClick={onCreateBill}
                    >
                        <Trans i18nKey='btn_create_bill' />
                    </Button>
                </Box>
            </Grid>
            {/* /Summary Section */}
        </Grid>
    )
}

export default BillForm
