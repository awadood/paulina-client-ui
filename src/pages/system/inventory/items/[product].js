// ** React Imports
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { connect } from 'react-redux'
import toast from 'react-hot-toast'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import {
    Button,
    Card,
    CardActions,
    CardContent,
    TextField,
    FormControl,
    FormHelperText,
    Grid,
    InputLabel,
    LinearProgress,
    MenuItem,
    Select
} from '@mui/material'

// ** Source Import
import { addItems, findProduct } from 'src/store/app/inventory'
import { ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import LoadingSm from 'src/views/pages/progress'

yup.setLocale(MESSAGES)

const StockItemsForm = props => {
    const { t } = useTranslation()
    const router = useRouter()
    const [formikInitialValues, setFormikInitialValues] = useState({
        quantity: '',
        cost_price: '',
        retail_price: '',
        sales_commission: '0',
        notify_stock_quantity: '5',
        notes: ''
    })

    const handleAddItems = (/*{ payload, response }*/) => {
        router.replace(ROUTE_SYSTEM_INVENTORY)
        toast.success(t('msg_items_added'))
    }

    const handleFindProduct = ({ response }) => {
        const product = response.data
        if (product) {
            setFormikInitialValues({
                product_id: product.id,
                name: product.name,
                quantity: '',
                cost_price: product.cost_price,
                retail_price: product.retail_price,
                sales_commission: product.sales_commission,
                notify_stock_quantity: product.notify_stock_quantity,
                notes: product.notes || ''
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            quantity: yup.number().positive().required(),
            cost_price: yup.number().positive().required(),
            retail_price: yup.number().positive().required(),
            sales_commission: yup.number().min(0).required(),
            notify_stock_quantity: yup.number().positive().required(),
            notes: yup.string().max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            props.addItems(values, handleAddItems, handleValidationErrors)
        }
    })

    useEffect(() => {
        if (router.isReady) props.findProduct(router.query.product, handleFindProduct, null)
    }, [router.isReady])

    return (
        <Fragment>
            <Breadcrumbs
                title={t('lb_add_item')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_inventory'), href: ROUTE_SYSTEM_INVENTORY }
                ]}
            />

            <Card>
                <form onSubmit={formik.handleSubmit}>
                    {props.api.loading && <LinearProgress />}
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField disabled label={t('lb_psi_name')} defaultValue={formik.values.name} />
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth autoFocus sx={{ mb: 1 }}>
                                    <TextField
                                        id='quantity'
                                        required
                                        type='number'
                                        label={t('lb_psi_quantity')}
                                        placeholder={t('ph_psi_quantity')}
                                        error={Boolean(formik.errors.quantity)}
                                        {...formik.getFieldProps('quantity')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.quantity}</FormHelperText>
                                    <FormHelperText>{t('tt_quantity_help')}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='cost_price'
                                        required
                                        type='number'
                                        label={t('lb_psi_cost_price')}
                                        placeholder={t('ph_psi_cost_price')}
                                        error={Boolean(formik.errors.cost_price)}
                                        {...formik.getFieldProps('cost_price')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.cost_price}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='retail_price'
                                        required
                                        type='number'
                                        label={t('lb_psi_retail_price')}
                                        placeholder={t('ph_psi_retail_price')}
                                        error={Boolean(formik.errors.retail_price)}
                                        {...formik.getFieldProps('retail_price')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.retail_price}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='sales_commission'
                                        required
                                        type='number'
                                        label={t('lb_psi_sales_commission')}
                                        placeholder={t('ph_psi_sales_commission')}
                                        error={Boolean(formik.errors.sales_commission)}
                                        {...formik.getFieldProps('sales_commission')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.sales_commission}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='notify_stock_quantity'
                                        required
                                        type='number'
                                        label={t('lb_psi_notify_stock_quantity')}
                                        placeholder={t('ph_psi_notify_stock_quantity')}
                                        error={Boolean(formik.errors.notify_stock_quantity)}
                                        {...formik.getFieldProps('notify_stock_quantity')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.notify_stock_quantity}</FormHelperText>
                                    <FormHelperText>{t('tt_notify_quantity_help')}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        multiline
                                        rows={2}
                                        id='notes'
                                        label={t('lb_p_notes')}
                                        placeholder={t('ph_p_notes')}
                                        error={Boolean(formik.errors.notes)}
                                        {...formik.getFieldProps('notes')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.notes}</FormHelperText>
                                </FormControl>
                            </Grid>
                        </Grid>
                    </CardContent>
                    <CardActions sx={{ mb: 2 }}>
                        <Button variant='contained' type='submit' disabled={props.api.loading} sx={{ mr: 4 }}>
                            {props.api.loading ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                        </Button>
                        <Button variant='outlined' component={Link} href={ROUTE_SYSTEM_INVENTORY}>
                            <Trans i18nKey='btn_cancel' />
                        </Button>
                    </CardActions>
                </form>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    findProduct: (payload, successHandler, errorHandler) => dispatch(findProduct(payload, successHandler, errorHandler)),
    addItems: (payload, successHandler, errorHandler) => dispatch(addItems(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(StockItemsForm)
