// ** React Imports
import Link from 'next/link'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { Margin, usePDF } from 'react-to-pdf'
import { format, parse } from 'date-fns'

// ** MUI Imports
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Divider,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    // Toolt
    Typography
} from '@mui/material'
import { styled, useTheme } from '@mui/material/styles'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import { cancelBill, findBill } from 'src/store/app/sales'
import LoadingSm from 'src/views/pages/feedback'
import { DF_DATE, DF_FRIENDLY1 } from 'src/utility/formats'
import CancelBillDialog from 'src/views/pages/dialogs/SingleInput'

const MUITableCell = styled(TableCell)(({ theme }) => ({
    borderBottom: 0,
    paddingLeft: '0 !important',
    paddingRight: '0 !important',
    '&:not(:last-child)': {
        paddingRight: `${theme.spacing(2)} !important`
    }
}))

const CalcWrapper = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '&:not(:last-of-type)': {
        marginBottom: theme.spacing(2)
    }
}))

const BillPreview = props => {
    // ** State
    const theme = useTheme()
    const [bill, setBill] = useState(null)
    const [cancelModal, setCancelModal] = useState(false)
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(false)
    const { t } = useTranslation()
    const dispatch = useDispatch()

    const MySwal = withReactContent(Swal)
    const handleConfirm = () => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_cancel_bill'),
            icon: 'warning',
            showCancelButton: true,
            cancelButtonText: t('btn_no'),
            confirmButtonText: t('btn_yes'),
            confirmButtonColor: 'danger'
        }).then(function (result) {
            if (result.value) {
                setCancelModal(true)
            }
        })
    }

    const { toPDF, targetRef } = usePDF({
        filename: `${props.customerName?.toLowerCase()} ${props.customerContact}.pdf`,
        page: { margin: Margin.MEDIUM }
    })

    useEffect(() => {
        const billFound = ({ response }) => {
            setBill(response.data)
            setLoading(false)
        }

        const billNotFound = response => {
            setError(response)
            setLoading(false)
        }

        if (props.billId) {
            setLoading(true)
            dispatch(findBill(props.billId, billFound, billNotFound))
        }
        // add some condition to open print dialog
        // setTimeout(() => {
        //     window.print()
        // }, 100)
    }, [props.billId])

    if (error) {
        return (
            <Grid container spacing={6}>
                <Grid item xs={12}>
                    <Alert severity='error'>
                        Bill with the invoice# {props.billId} does not exist. Check your <Link href='/sales'>sales</Link>.
                    </Alert>
                </Grid>
            </Grid>
        )
    }

    return (
        <>
            {loading && <LoadingSm />}
            {!loading && (
                <Grid container spacing={6}>
                    <CancelBillDialog
                        titleKey='lb_cancel_bill'
                        subtitleKey='lb_cancel_bill_desc'
                        inputLabelKey='lb_cancel_reason'
                        inputPlaceholderKey='ph_cancel_reason'
                        submitButtonLabel='btn_save'
                        formModal={cancelModal}
                        setFormModal={setCancelModal}
                        handleSubmit={(input, setSubmitting, setErrors) => {
                            const successHandler = ({ response }) => {
                                if (response) {
                                    toast.success(t(`Bill has been successfully canceled`))
                                    setBill(response.data)
                                }
                                setCancelModal(false)
                                setSubmitting(false)
                            }
                            const errorHandler = ({ error }) => error && error.status === 422 && setErrors(error.data.errors)

                            dispatch(cancelBill({ reason: input, id: bill['id'] }, successHandler, errorHandler))
                        }}
                    />

                    <Grid item xl={9} md={8} xs={12}>
                        <Card ref={targetRef}>
                            <CardContent sx={{ p: [`${theme.spacing(6)} !important`, `${theme.spacing(10)} !important`] }}>
                                <Grid container>
                                    <Grid item sm={6} xs={12} sx={{ mb: { sm: 0, xs: 4 } }}>
                                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                            <Box sx={{ mb: 6, display: 'flex', alignItems: 'center' }}>
                                                <img src='/images/logos/full-logo.svg' height={26} />
                                            </Box>
                                            <div>
                                                <Typography sx={{ mb: 2, color: 'text.secondary' }}>client address line 1</Typography>
                                                <Typography sx={{ mb: 2, color: 'text.secondary' }}>client address line 2</Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>+1 (123) 456 7891</Typography>
                                            </div>
                                        </Box>
                                    </Grid>
                                    <Grid item sm={6} xs={12}>
                                        <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
                                            <Table sx={{ maxWidth: '210px' }}>
                                                <TableBody sx={{ '& .MuiTableCell-root': { py: `${theme.spacing(1.5)} !important` } }}>
                                                    <TableRow>
                                                        <MUITableCell>
                                                            <Typography variant='h4'>
                                                                <Trans i18nKey='lb_invoice' />
                                                            </Typography>
                                                        </MUITableCell>
                                                        <MUITableCell>
                                                            {bill && <Typography variant='h4'>{`#${bill.id}`}</Typography>}
                                                        </MUITableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                        <MUITableCell>
                                                            <Typography sx={{ color: 'text.secondary' }}>
                                                                <Trans i18nKey='lb_invoice_date' />
                                                            </Typography>
                                                        </MUITableCell>
                                                        <MUITableCell>
                                                            {bill && (
                                                                <Typography sx={{ fontWeight: 500, color: 'text.secondary' }}>
                                                                    {format(
                                                                        parse(bill['billing_date'], DF_DATE, new Date()),
                                                                        DF_FRIENDLY1,
                                                                        new Date()
                                                                    )}
                                                                </Typography>
                                                            )}
                                                        </MUITableCell>
                                                    </TableRow>
                                                </TableBody>
                                            </Table>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </CardContent>

                            <Divider />

                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>
                                                <Trans i18nKey='lb_item' />
                                            </TableCell>
                                            <TableCell>
                                                <Trans i18nKey='lb_quantity' />
                                            </TableCell>
                                            <TableCell>
                                                <Trans i18nKey='lb_price' />
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody
                                        sx={{ '& .MuiTableCell-root': { fontSize: '1rem', py: `${theme.spacing(2.5)} !important` } }}
                                    >
                                        {bill &&
                                            bill['bookings_serialized'].map((booking, index) => (
                                                <TableRow key={`bk_${index}`}>
                                                    <TableCell>{booking['service_name']}</TableCell>
                                                    <TableCell>{'-'}</TableCell>
                                                    <TableCell>{booking['final_price']}</TableCell>
                                                </TableRow>
                                            ))}
                                        {bill &&
                                            bill['products_serialized'] &&
                                            bill['products_serialized'].map((product, index) => (
                                                <TableRow key={`pr_${index}`}>
                                                    <TableCell>{product['name'] || 'will come soon'}</TableCell>
                                                    <TableCell>{product['quantity_sold']}</TableCell>
                                                    <TableCell>{product['final_price']}</TableCell>
                                                </TableRow>
                                            ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            <CardContent sx={{ p: [`${theme.spacing(6)} !important`, `${theme.spacing(10)} !important`] }}>
                                <Grid container>
                                    <Grid item xs={12} sm={7} lg={9} sx={{ order: { sm: 1, xs: 2 } }}>
                                        {bill && bill['promotions_serialized'] && (
                                            <Box sx={{ mb: 3 }}>
                                                <Typography variant='h6'>Promotion</Typography>

                                                {bill['promotions_serialized'].calculations.map((promotion, index) => (
                                                    <Typography key={`p${index}`} sx={{ color: 'text.secondary' }}>
                                                        {promotion['description']}
                                                    </Typography>
                                                ))}
                                            </Box>
                                        )}
                                        {bill && bill['discount_serialized'] && (
                                            <Box sx={{ mb: 3 }}>
                                                <Typography variant='h6'>Discount</Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>{bill['discount_serialized'].name}</Typography>
                                            </Box>
                                        )}
                                        <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                                            <Typography sx={{ mr: 2, fontWeight: 500, color: 'text.secondary' }}>Salesperson:</Typography>
                                            <Typography sx={{ color: 'text.secondary' }}>Tommy Shelby</Typography>
                                        </Box>
                                    </Grid>

                                    {bill && (
                                        <Grid item xs={12} sm={5} lg={3} sx={{ mb: { sm: 0, xs: 4 }, order: { sm: 2, xs: 1 } }}>
                                            <CalcWrapper>
                                                <Typography sx={{ color: 'text.secondary' }}>
                                                    <Trans i18nKey='lb_subtotal' />
                                                </Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>{bill['subtotal']}</Typography>
                                            </CalcWrapper>
                                            <CalcWrapper>
                                                <Typography sx={{ color: 'text.secondary' }}>
                                                    <Trans i18nKey='lb_promotion' />
                                                </Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>{bill['promotion']}</Typography>
                                            </CalcWrapper>
                                            <CalcWrapper>
                                                <Typography sx={{ color: 'text.secondary' }}>
                                                    <Trans i18nKey='lb_discount' />
                                                </Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>{bill['discount']}</Typography>
                                            </CalcWrapper>
                                            <CalcWrapper>
                                                <Typography sx={{ color: 'text.secondary' }}>
                                                    <Trans i18nKey='lb_tax' />
                                                </Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>{bill['tax']}</Typography>
                                            </CalcWrapper>
                                            <CalcWrapper>
                                                <Typography sx={{ color: 'text.secondary' }}>
                                                    <Trans i18nKey='lb_pending' />
                                                </Typography>
                                                <Typography sx={{ color: 'text.secondary' }}>{bill['previous_balance']}</Typography>
                                            </CalcWrapper>
                                            <Divider sx={{ my: `${theme.spacing(2)} !important` }} />
                                            <CalcWrapper>
                                                <Typography sx={{ fontWeight: 600, color: 'text.secondary' }}>
                                                    <Trans i18nKey='lb_total' />
                                                </Typography>
                                                <Typography sx={{ fontWeight: 600, color: 'text.secondary' }}>{bill['total']}</Typography>
                                            </CalcWrapper>
                                        </Grid>
                                    )}
                                </Grid>
                            </CardContent>

                            <Divider />

                            <CardContent sx={{ px: [6, 10], py: '1.2rem !important' }}>
                                <Typography sx={{ color: 'text.primary', fontSize: '0.875rem' }}>
                                    <Trans i18nKey='lb_invoice_notes' />
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xl={3} md={4} xs={12}>
                        <Card>
                            <CardContent>
                                <Button fullWidth variant='contained' sx={{ mb: 2, '& svg': { mr: 2 } }} onClick={toPDF}>
                                    <Icon fontSize='1.125rem' icon='tabler:file-download' />
                                    <Trans i18nKey='btn_download_pdf' />
                                </Button>
                                <Button fullWidth variant='contained' sx={{ mb: 2, '& svg': { mr: 2 } }}>
                                    <Icon fontSize='1.125rem' icon='tabler:printer' />
                                    <Trans i18nKey='btn_print' />
                                </Button>
                                <Button fullWidth sx={{ mb: 2, '& svg': { mr: 2 } }} color='primary' variant='contained'>
                                    <Icon fontSize='1.125rem' icon='tabler:edit' />
                                    <Trans i18nKey='btn_edit_bill' />
                                </Button>
                                <Button
                                    fullWidth
                                    sx={{ mb: 2, '& svg': { mr: 2 } }}
                                    color='primary'
                                    variant='outlined'
                                    onClick={handleConfirm}
                                    disabled={bill?.is_canceled}
                                >
                                    <Icon fontSize='1.125rem' icon='tabler:address-book-off' />
                                    <Trans i18nKey='btn_cancel' />
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}
        </>
    )
}

export default BillPreview
