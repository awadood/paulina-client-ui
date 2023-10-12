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
import { createProduct, findProduct, updateProduct, loadProductGroups } from 'src/store/app/inventory'
import { ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import LoadingSm from 'src/views/pages/feedback'

yup.setLocale(MESSAGES)

const ProductForm = props => {
    const { t } = useTranslation()
    const router = useRouter()
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: '',
        size: '',
        barcode: '',
        color: '',
        company: '',
        company_contact: '',
        group_id: '',
        notes: ''
    })

    const handleUpsertProduct = (/*{ payload, response }*/) => {
        router.replace(ROUTE_SYSTEM_INVENTORY)

        let messageId = 'msg_created'
        if (+router.query.product > 0) {
            messageId = 'msg_updated'
        }
        toast.success(t(messageId))
    }

    const handleFindProduct = ({ response }) => {
        const product = response.data
        if (product) {
            setFormikInitialValues({
                id: product.id,
                name: product.name,
                size: product.size || '',
                barcode: product.barcode || '',
                color: product.color || '',
                company: product.company || '',
                company_contact: product.company_contact || '',
                group_id: product.group_id,
                active: product.active,
                notes: product.notes || ''
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            group_id: yup.number().positive().required(),
            size: yup.string().max(STR_MAX_LENGTH),
            barcode: yup.string().max(STR_MAX_LENGTH),
            color: yup.string().max(STR_MAX_LENGTH),
            company: yup.string().max(STR_MAX_LENGTH),
            company_contact: yup.string().max(STR_MAX_LENGTH),
            notes: yup.string().max(TXT_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (+router.query.product > 0) {
                props.updateProduct(values, handleUpsertProduct, handleValidationErrors)
            } else {
                props.createProduct(values, handleUpsertProduct, handleValidationErrors)
            }
        }
    })

    useEffect(() => {
        props.loadProductGroups()

        if (router.isReady && +router.query.product > 0) props.findProduct(router.query.product, handleFindProduct, null)
    }, [router.isReady])

    return (
        <Fragment>
            <Breadcrumbs
                title={t(router.query.product > 0 ? 'lb_update_product' : 'lb_new_product')}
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
                                <FormControl fullWidth autoFocus sx={{ mb: 1 }}>
                                    <TextField
                                        id='name'
                                        required
                                        label={t('lb_name')}
                                        placeholder={t('ph_p_name')}
                                        error={Boolean(formik.errors.name)}
                                        {...formik.getFieldProps('name')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.name}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_p_group' />
                                    </InputLabel>
                                    <Select
                                        id='group_id'
                                        label={t('lb_p_group')}
                                        value={formik.values.group_id}
                                        error={Boolean(formik.errors.group_id)}
                                        onChange={event => formik.setFieldValue('group_id', +event.target.value)}
                                    >
                                        {props.inventory.groups.data.map((group, index) => (
                                            <MenuItem key={index} value={group.id}>
                                                {group.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.group_id}</FormHelperText>
                                    <FormHelperText>{t('tt_product_group_help')}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='size'
                                        label={t('lb_p_size')}
                                        placeholder={t('ph_p_size')}
                                        error={Boolean(formik.errors.size)}
                                        {...formik.getFieldProps('size')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.size}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='barcode'
                                        label={t('lb_p_barcode')}
                                        placeholder={t('ph_p_barcode')}
                                        error={Boolean(formik.errors.barcode)}
                                        {...formik.getFieldProps('barcode')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.barcode}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='color'
                                        label={t('lb_p_color')}
                                        placeholder={t('ph_p_color')}
                                        error={Boolean(formik.errors.color)}
                                        {...formik.getFieldProps('color')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.color}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='company'
                                        label={t('lb_p_company')}
                                        placeholder={t('ph_p_company')}
                                        error={Boolean(formik.errors.company)}
                                        {...formik.getFieldProps('company')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.company}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='company_contact'
                                        label={t('lb_p_company_contact')}
                                        placeholder={t('ph_p_company_contact')}
                                        error={Boolean(formik.errors.company_contact)}
                                        {...formik.getFieldProps('company_contact')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.company_contact}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        multiline
                                        rows={1}
                                        id='notes'
                                        label={t('lb_p_notes')}
                                        placeholder={t('ph_p_notes')}
                                        error={Boolean(formik.errors.notes)}
                                        {...formik.getFieldProps('notes')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.notes}</FormHelperText>
                                </FormControl>
                            </Grid>
                            {+router.query.product > 0 && (
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth sx={{ mb: 1 }}>
                                        <InputLabel>
                                            <Trans i18nKey='lb_s_active' />
                                        </InputLabel>
                                        <Select
                                            id='active'
                                            label={t('lb_s_active')}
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
    inventory: state.inventory,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadProductGroups: () => dispatch(loadProductGroups()),
    createProduct: (payload, successHandler, errorHandler) => dispatch(createProduct(payload, successHandler, errorHandler)),
    updateProduct: (payload, successHandler, errorHandler) => dispatch(updateProduct(payload, successHandler, errorHandler)),
    findProduct: (payload, successHandler, errorHandler) => dispatch(findProduct(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(ProductForm)
