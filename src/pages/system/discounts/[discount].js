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
import { loadCustomerGroups } from 'src/store/app/customers'
import { createDiscount, findDiscount, updateDiscount } from 'src/store/app/discounts'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_DISCOUNTS } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import LoadingSm from 'src/views/pages/progress'

yup.setLocale(MESSAGES)

const FIXED = 'FIXED'
const PERCENTAGE = 'PERCENTAGE'
const NEW_PRICE = 'NEW_PRICE'

//{ formModal, setFormModal, discounts, createDiscount, updateDiscount } = props
const DiscountForm = props => {
    const { t } = useTranslation()
    const router = useRouter()
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: '',
        amount: '',
        discount_type_code: PERCENTAGE,
        customer_group_id: -1
    })

    const handleUpsertDiscount = (/*{ payload, response }*/) => {
        router.replace(ROUTE_SYSTEM_DISCOUNTS)

        let messageId = 'msg_created'
        if (+router.query.discount > 0) {
            messageId = 'msg_updated'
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
                customer_group_id: discount.customer_group_id ?? -1,
                active: discount.active
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            amount: yup.number().required().positive(),
            discount_type_code: yup.string().required()
        }),
        onSubmit: (values, { setErrors }) => {
            const payload = { ...values, customer_group_id: values.customer_group_id === -1 ? null : values.customer_group_id }
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (+router.query.discount > 0) {
                props.updateDiscount(payload, handleUpsertDiscount, handleValidationErrors)
            } else {
                props.createDiscount(payload, handleUpsertDiscount, handleValidationErrors)
            }
        }
    })

    useEffect(() => {
        props.loadCustomerGroups()

        if (router.isReady && +router.query.discount > 0) props.findDiscount(router.query.discount, handleFindDiscount, null)
    }, [router.isReady])

    return (
        <Fragment>
            <Breadcrumbs
                title={t(router.query.discount > 0 ? 'lb_update_discount' : 'lb_new_discount')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_discounts'), href: ROUTE_SYSTEM_DISCOUNTS }
                ]}
            />
            <Card>
                {props.api.loading && <LinearProgress />}
                <form onSubmit={formik.handleSubmit}>
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth autoFocus sx={{ mb: 1 }}>
                                    <TextField
                                        id='name'
                                        required
                                        label={t('lb_title')}
                                        placeholder={t('ph_d_name')}
                                        error={Boolean(formik.errors.name)}
                                        {...formik.getFieldProps('name')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.name}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_d_customer_group_id' />
                                    </InputLabel>
                                    <Select
                                        id='customer_group_id'
                                        label={t('lb_d_customer_group_id')}
                                        value={formik.values.customer_group_id}
                                        onChange={event => formik.setFieldValue('customer_group_id', +event.target.value)}
                                    >
                                        <MenuItem value={-1}>{t('lb_any')}</MenuItem>
                                        {props.customerGroups.map((group, index) => (
                                            <MenuItem key={index} value={group.id}>
                                                {group.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText>{t('tt_d_customer_group_help')}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_d_discount_type_code' />
                                    </InputLabel>
                                    <Select
                                        id='discount_type_code'
                                        label={t('lb_d_discount_type_code')}
                                        value={formik.values.discount_type_code}
                                        onChange={event => formik.setFieldValue('discount_type_code', event.target.value)}
                                    >
                                        <MenuItem value={FIXED}>{t('lb_d_type_fixed')}</MenuItem>
                                        <MenuItem value={PERCENTAGE}>{t('lb_d_type_percentage')}</MenuItem>
                                        <MenuItem value={NEW_PRICE}>{t('lb_d_type_new_price')}</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='amount'
                                        required
                                        type='number'
                                        label={t('lb_d_amount')}
                                        placeholder={t('ph_d_amount')}
                                        error={Boolean(formik.errors.amount)}
                                        {...formik.getFieldProps('amount')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.amount}</FormHelperText>
                                </FormControl>
                            </Grid>
                            {+router.query.discount > 0 && (
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth sx={{ mb: 1 }}>
                                        <InputLabel>
                                            <Trans i18nKey='lb_e_active' />
                                        </InputLabel>
                                        <Select
                                            id='active'
                                            label={t('lb_e_active')}
                                            value={formik.values.active ?? false}
                                            onChange={event => formik.setFieldValue('active', event.target.value)}
                                        >
                                            <MenuItem value={true}>{t('lb_active_continued')}</MenuItem>
                                            <MenuItem value={false}>{t('lb_active_discontinued')}</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                            )}
                        </Grid>
                    </CardContent>
                    <CardActions sx={{ mb: 2 }}>
                        <Button variant='contained' type='submit' disabled={props.api.loading} sx={{ mr: 4 }}>
                            {props.api.loading ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                        </Button>
                        <Button variant='outlined' component={Link} href={ROUTE_SYSTEM_DISCOUNTS}>
                            <Trans i18nKey='btn_cancel' />
                        </Button>
                    </CardActions>
                </form>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    discounts: state.discounts,
    customerGroups: state.customers.groups.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadCustomerGroups: () => dispatch(loadCustomerGroups()),
    createDiscount: (payload, successHandler, errorHandler) => dispatch(createDiscount(payload, successHandler, errorHandler)),
    updateDiscount: (payload, successHandler, errorHandler) => dispatch(updateDiscount(payload, successHandler, errorHandler)),
    findDiscount: (payload, successHandler, errorHandler) => dispatch(findDiscount(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(DiscountForm)
