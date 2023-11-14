// ** React Imports
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import {
    Button,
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
import { createService, findService, updateService, loadServiceGroups } from 'src/store/app/services'
import { loadTaxClasses } from 'src/store/app/taxes'
import { ROUTE_SYSTEM_SERVICES } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from 'src/utility/validation'
import LoadingSm from 'src/views/pages/feedback'

yup.setLocale(MESSAGES)

const SALON = 'SALON'
const SPA = 'SPA'

const ServiceForm = ({ service, callback }) => {
    const serviceGroups = useSelector(state => state.services.groups.data)
    const taxClasses = useSelector(state => state.taxes.classes.data)
    const api = useSelector(state => state.api)
    const { t } = useTranslation()
    const dispatch = useDispatch()
    const router = useRouter()
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: service?.name || '',
        duration: service?.duration || '',
        cost_price: service?.cost_price || '',
        commission: service?.commission || '',
        retail_price: service?.retail_price || '',
        income_source_code: SALON,
        group_id: service?.group_id || '',
        tax_class_id: service?.tax_class_id || '',
        notes: service?.notes || ''
    })

    const handleUpsertService = ({ payload, response }) => {
        if (callback && typeof callback === 'function') callback(response.data)

        let messageId = 'msg_created'
        if (+router.query.service > 0) {
            messageId = 'msg_updated'
        }
        toast.success(t(messageId))
    }

    const handleCancelClicked = () => {
        callback && typeof callback === 'function' ? callback() : router.replace(ROUTE_SYSTEM_SERVICES)
    }

    const handleFindService = ({ response }) => {
        const service = response.data
        if (service) {
            setFormikInitialValues({
                id: service.id,
                name: service.name,
                duration: service.duration,
                cost_price: service.cost_price,
                commission: service.commission,
                retail_price: service.retail_price,
                income_source_code: service.income_source_code,
                active: service.active,
                group_id: service.group_id,
                tax_class_id: service.tax_class_id,
                notes: service.notes || ''
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,
        validateOnBlur: false,
        validateOnChange: false,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            // prettier-ignore
            duration: yup.number().required().positive().integer().test("", t("msg_duration"), function (value) {
                return value % 5 === 0
            }),
            // prettier-ignore-end
            cost_price: yup.number().required().positive(),
            commission: yup.number().required(),
            retail_price: yup.number().required().positive(),
            income_source_code: yup.string().required().oneOf(['SALON', 'SPA']),
            group_id: yup.number().positive().required(),
            notes: yup.string().max(TXT_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (+router.query.service > 0) {
                dispatch(updateService(values, handleUpsertService, handleValidationErrors))
            } else {
                dispatch(createService(values, handleUpsertService, handleValidationErrors))
            }
        }
    })

    useEffect(() => {
        dispatch(loadServiceGroups())
        dispatch(loadTaxClasses())

        if (router.isReady && +router.query.service > 0) {
            dispatch(findService(router.query.service, handleFindService, null))
        }
    }, [router.isReady])

    return (
        <form onSubmit={formik.handleSubmit}>
            {api.loading && <LinearProgress />}
            <CardContent>
                <Grid container spacing={5}>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth autoFocus sx={{ mb: 1 }}>
                            <TextField
                                id='name'
                                required
                                label={t('lb_title')}
                                placeholder={t('ph_s_name')}
                                error={Boolean(formik.errors?.name)}
                                {...formik.getFieldProps('name')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.name}</FormHelperText>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth sx={{ mb: 1 }}>
                            <TextField
                                id='duration'
                                required
                                type='number'
                                inputProps={{ step: 5 }}
                                label={t('lb_s_duration')}
                                placeholder={t('ph_s_duration')}
                                error={Boolean(formik.errors?.duration)}
                                {...formik.getFieldProps('duration')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.duration}</FormHelperText>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth sx={{ mb: 1 }}>
                            <TextField
                                id='cost_price'
                                required
                                type='number'
                                label={t('lb_s_cost_price')}
                                placeholder={t('ph_s_cost_price')}
                                error={Boolean(formik.errors?.cost_price)}
                                {...formik.getFieldProps('cost_price')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.cost_price}</FormHelperText>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth sx={{ mb: 1 }}>
                            <TextField
                                id='retail_price'
                                required
                                type='number'
                                label={t('lb_s_retail_price')}
                                placeholder={t('ph_s_retail_price')}
                                error={Boolean(formik.errors?.retail_price)}
                                {...formik.getFieldProps('retail_price')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.retail_price}</FormHelperText>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth sx={{ mb: 1 }}>
                            <TextField
                                id='commission'
                                required
                                type='number'
                                label={t('lb_s_commission')}
                                placeholder={t('ph_s_commission')}
                                error={Boolean(formik.errors?.commission)}
                                {...formik.getFieldProps('commission')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.commission}</FormHelperText>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth required sx={{ mb: 1 }}>
                            <InputLabel>
                                <Trans i18nKey='lb_s_income_source_code' />
                            </InputLabel>
                            <Select
                                id='income_source_code'
                                label={t('lb_s_income_source_code')}
                                value={formik.values.income_source_code}
                                onChange={event => formik.setFieldValue('income_source_code', event.target.value)}
                            >
                                <MenuItem value={SALON}>{t('lb_s_income_source_code_salon')}</MenuItem>
                                <MenuItem value={SPA}>{t('lb_s_income_source_code_spa')}</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth required sx={{ mb: 1 }}>
                            <InputLabel>
                                <Trans i18nKey='lb_s_group_id' />
                            </InputLabel>
                            <Select
                                id='group_id'
                                label={t('lb_s_group_id')}
                                value={formik.values.group_id}
                                error={Boolean(formik.errors?.group_id)}
                                onChange={event => formik.setFieldValue('group_id', +event.target.value)}
                            >
                                {serviceGroups.map((group, index) => (
                                    <MenuItem key={index} value={group.id}>
                                        {group.name}
                                    </MenuItem>
                                ))}
                            </Select>
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.group_id}</FormHelperText>
                            <FormHelperText>{t('tt_service_group_help')}</FormHelperText>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth required sx={{ mb: 1 }}>
                            <InputLabel>
                                <Trans i18nKey='lb_s_tax_class_id' />
                            </InputLabel>
                            <Select
                                id='tax_class_id'
                                label={t('lb_s_tax_class_id')}
                                value={formik.values.tax_class_id}
                                error={Boolean(formik.errors?.tax_class_id)}
                                onChange={event => formik.setFieldValue('tax_class_id', +event.target.value)}
                            >
                                {taxClasses.map(
                                    (taxClass, index) =>
                                        taxClass.name.startsWith('Taxable') && (
                                            <MenuItem key={index} value={taxClass.id}>
                                                {taxClass.name}
                                            </MenuItem>
                                        )
                                )}
                            </Select>
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.tax_class_id}</FormHelperText>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth sx={{ mb: 1 }}>
                            <TextField
                                multiline
                                rows={1}
                                id='notes'
                                label={t('lb_s_notes')}
                                placeholder={t('ph_s_notes')}
                                error={Boolean(formik.errors?.notes)}
                                {...formik.getFieldProps('notes')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.notes}</FormHelperText>
                        </FormControl>
                    </Grid>
                    {+router.query.service > 0 && (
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
                <Button variant='contained' type='submit' disabled={api.loading} sx={{ mr: 4 }}>
                    {api.loading ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                </Button>
                <Button variant='outlined' onClick={handleCancelClicked}>
                    <Trans i18nKey='btn_cancel' />
                </Button>
            </CardActions>
        </form>
    )
}

export default ServiceForm
