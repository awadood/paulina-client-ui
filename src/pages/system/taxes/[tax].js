// ** React Imports
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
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
import { createTax, findTax, updateTax } from 'src/store/app/taxes'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_TAXES } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import LoadingSm from 'src/views/pages/feedback'

yup.setLocale(MESSAGES)

const TaxForm = () => {
    const api = useSelector(state => state.api)
    const router = useRouter()
    const dispatch = useDispatch()
    const { t } = useTranslation()
    const [formikInitialValues, setFormikInitialValues] = useState({
        code: '',
        amount: '',
        is_percentage: true,
        refundable: true,
        active: true
    })

    const handleUpsertTax = (/*{ payload, response }*/) => {
        router.replace(ROUTE_SYSTEM_TAXES)

        toast.success(t(`msg_${+router.query.tax > 0 ? 'upd' : 'cre'}ated`))
    }

    const handleFindTax = ({ response }) => {
        const tax = response.data
        if (tax) {
            setFormikInitialValues({
                id: tax.id,
                code: tax.code,
                amount: tax.amount,
                is_percentage: tax.is_percentage,
                refundable: tax.refundable,
                active: tax.active
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,
        validationSchema: yup.object().shape({
            code: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            amount: yup.number().required().positive()
        }),
        onSubmit: (values, { setErrors }) => {
            const payload = { ...values }
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (+router.query.tax > 0) {
                dispatch(updateTax(payload, handleUpsertTax, handleValidationErrors))
            } else {
                dispatch(createTax(payload, handleUpsertTax, handleValidationErrors))
            }
        }
    })

    useEffect(() => {
        if (router.isReady && +router.query.tax > 0) dispatch(findTax(router.query.tax, handleFindTax, null))
    }, [router.isReady])

    return (
        <Fragment>
            <Breadcrumbs
                title={t(router.query.tax > 0 ? 'lb_update_tax' : 'lb_new_tax')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_taxes'), href: ROUTE_SYSTEM_TAXES }
                ]}
            />
            <Card>
                {api.loading && <LinearProgress />}
                <form onSubmit={formik.handleSubmit}>
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth autoFocus sx={{ mb: 1 }}>
                                    <TextField
                                        id='code'
                                        required
                                        label={t('lb_tx_code')}
                                        placeholder={t('ph_tx_code')}
                                        error={Boolean(formik.errors.code)}
                                        {...formik.getFieldProps('code')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.code}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_tx_refundable' />
                                    </InputLabel>
                                    <Select
                                        id='refundable'
                                        label={t('lb_tx_refundable')}
                                        value={formik.values.refundable ?? false}
                                        onChange={event => formik.setFieldValue('refundable', event.target.value)}
                                    >
                                        <MenuItem value={true}>{t('btn_yes')}</MenuItem>
                                        <MenuItem value={false}>{t('btn_no')}</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_tx_is_percentage' />
                                    </InputLabel>
                                    <Select
                                        id='is_percentage'
                                        label={t('lb_tx_is_percentage')}
                                        value={formik.values.is_percentage}
                                        onChange={event => formik.setFieldValue('is_percentage', +event.target.value)}
                                    >
                                        <MenuItem value={true}>{t('lb_d_type_percentage')}</MenuItem>
                                        <MenuItem value={false}>{t('lb_d_type_fixed')}</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='amount'
                                        required
                                        type='number'
                                        label={t('lb_tx_amount')}
                                        placeholder={t('ph_tx_amount')}
                                        error={Boolean(formik.errors.amount)}
                                        {...formik.getFieldProps('amount')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.amount}</FormHelperText>
                                </FormControl>
                            </Grid>
                            {+router.query.tax > 0 && (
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
                        <Button variant='contained' type='submit' disabled={api.loading} sx={{ mr: 4 }}>
                            {api.loading ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                        </Button>
                        <Button variant='outlined' component={Link} href={ROUTE_SYSTEM_TAXES}>
                            <Trans i18nKey='btn_cancel' />
                        </Button>
                    </CardActions>
                </form>
            </Card>
        </Fragment>
    )
}

export default TaxForm
