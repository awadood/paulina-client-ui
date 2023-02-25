// ** React Imports
import { Fragment, useEffect, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { connect } from 'react-redux'
import { useFormik } from 'formik'
import * as yup from 'yup'

// ** MUI Imports
import {
    Alert,
    AlertTitle,
    Card,
    CardContent,
    FormControl,
    FormHelperText,
    Grid,
    InputAdornment,
    InputLabel,
    LinearProgress,
    MenuItem,
    Select,
    TextField
} from '@mui/material'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import { CURRENCIES, MONTHS, TIME_ZONES } from 'src/pages/system/users/constants'
import { loadProfile, updateCoreConfig } from 'src/store/app/auth'
import { ROUTE_SYSTEM } from 'src/utility/routes'
import { MESSAGES } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

yup.setLocale(MESSAGES)

const Setup = props => {
    const { t } = useTranslation()
    const [formikInitialValues, setFormikInitialValues] = useState({
        time_slot_length: '',
        credit_card_rate: '',
        debit_card_rate: '',
        gst_rate: '',
        vat_rate: '',
        month_closing_date: '',
        fiscal_year_start_month: '',
        currency: '',
        time_zone: '',
        color_code: '#FFFFFF'
    })

    const handleLoadProfile = ({ response }) => {
        const config = response.data.config
        setFormikInitialValues({
            time_slot_length: config.TIME_SLOT_LENGTH,
            credit_card_rate: +config.CREDIT_CARD_RATE,
            debit_card_rate: +config.DEBIT_CARD_RATE,
            gst_rate: +config.GST_RATE,
            vat_rate: +config.VAT_RATE,
            month_closing_date: config.MONTH_CLOSING_DATE,
            fiscal_year_start_month: config.FISCAL_YEAR_START_MONTH,
            currency: config.CURRENCY,
            time_zone: config.TIME_ZONE,
            color_code: config.COLOR_CODE
        })
    }

    const MySwal = withReactContent(Swal)

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            // prettier-ignore
            time_slot_length: yup.number().required().positive().integer().test('', t('msg_duration'), (value) => value % 5 === 0),
            // prettier-ignore-end
            credit_card_rate: yup.number().required(),
            debit_card_rate: yup.number().required(),
            gst_rate: yup.number().required(),
            vat_rate: yup.number().required(),
            month_closing_date: yup.number().integer().required().positive(),
            fiscal_year_start_month: yup.string().required(),
            currency: yup.string().required().length(3),
            time_zone: yup.string().required(),
            color_code: yup.string().required()
        }),
        onSubmit: () => {
            const handleValidationErrors = ({ payload, error }) => {
                if (error.status === 422) formik.setErrors({ [payload.config_code]: error.data.errors.config_value })
            }

            const handleConfigUpdated = (/*{ payload, response }*/) => {
                return MySwal.fire({
                    title: t('msg_updated'),
                    icon: 'success',
                    showConfirmButton: false,
                    showCancelButton: true,
                    cancelButtonText: t('btn_ok')
                })
            }

            const updateConfigValue = (code, value) => {
                if (props.config[code.toUpperCase()] !== value) {
                    props.updateCoreConfig(code, value, handleConfigUpdated, handleValidationErrors)
                }
            }

            Object.keys(props.config).forEach(key => {
                if (props.config[key] !== `${formik.values[key.toLowerCase()]}`) {
                    updateConfigValue(key.toLowerCase(), `${formik.values[key.toLowerCase()]}`, handleConfigUpdated, handleValidationErrors)
                }
            })
        }
    })

    const dateOptions = []
    for (let i = 1; i <= 30; i++) {
        dateOptions.push({ value: i.toLocaleString('en-US', { minimumIntegerDigits: 2 }), label: i })
    }

    useEffect(() => {
        props.loadProfile(handleLoadProfile, null)
    }, [])

    return (
        <Fragment>
            <Breadcrumbs title={t('system_setup')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                {props.api.loading && <LinearProgress />}
                <form>
                    <CardContent>
                        <Alert severity='warning'>
                            <AlertTitle>
                                <Trans i18nKey='lb_warning' />
                            </AlertTitle>
                            <Trans i18nKey='lb_warning_desc' />
                        </Alert>
                    </CardContent>
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_time_slot_length' />
                                    </InputLabel>
                                    <Select
                                        id='time_slot_length'
                                        label={t('lb_time_slot_length')}
                                        value={formik.values.time_slot_length}
                                        error={Boolean(formik.error?.time_slot_length)}
                                        onChange={event => {
                                            formik.setFieldValue('time_slot_length', event.target.value)
                                            formik.submitForm()
                                        }}
                                    >
                                        <MenuItem value={10}>{'10 minutes'}</MenuItem>
                                        <MenuItem value={15}>{'15 minutes'}</MenuItem>
                                        <MenuItem value={20}>{'20 minutes'}</MenuItem>
                                        <MenuItem value={25}>{'25 minutes'}</MenuItem>
                                        <MenuItem value={30}>{'30 minutes'}</MenuItem>
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.time_slot_length}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='credit_card_rate'
                                        type='number'
                                        label={t('lb_credit_card_rate')}
                                        placeholder={t('ph_credit_card_rate')}
                                        InputProps={{ startAdornment: <InputAdornment position='start'>%</InputAdornment> }}
                                        error={Boolean(formik.errors.name)}
                                        value={formik.values.credit_card_rate}
                                        onChange={event => formik.setFieldValue('credit_card_rate', +event.target.value)}
                                        onBlur={() => formik.submitForm()}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.credit_card_rate}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='debit_card_rate'
                                        type='number'
                                        label={t('lb_debit_card_rate')}
                                        placeholder={t('ph_debit_card_rate')}
                                        InputProps={{ startAdornment: <InputAdornment position='start'>%</InputAdornment> }}
                                        error={Boolean(formik.errors.name)}
                                        value={formik.values.debit_card_rate}
                                        onChange={event => formik.setFieldValue('debit_card_rate', +event.target.value)}
                                        onBlur={() => formik.submitForm()}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.debit_card_rate}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='gst_rate'
                                        type='number'
                                        label={t('lb_gst_rate')}
                                        placeholder={t('ph_gst_rate')}
                                        InputProps={{ startAdornment: <InputAdornment position='start'>%</InputAdornment> }}
                                        error={Boolean(formik.errors.name)}
                                        value={formik.values.gst_rate}
                                        onChange={event => formik.setFieldValue('gst_rate', +event.target.value)}
                                        onBlur={() => formik.submitForm()}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.gst_rate}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='vat_rate'
                                        type='number'
                                        label={t('lb_vat_rate')}
                                        placeholder={t('ph_vat_rate')}
                                        InputProps={{ startAdornment: <InputAdornment position='start'>%</InputAdornment> }}
                                        error={Boolean(formik.errors.name)}
                                        value={formik.values.vat_rate}
                                        onChange={event => formik.setFieldValue('vat_rate', +event.target.value)}
                                        onBlur={() => formik.submitForm()}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.vat_rate}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_month_closing_date' />
                                    </InputLabel>
                                    <Select
                                        id='month_closing_date'
                                        label={t('lb_month_closing_date')}
                                        value={formik.values.month_closing_date}
                                        error={Boolean(formik.error?.month_closing_date)}
                                        onChange={event => {
                                            formik.setFieldValue('month_closing_date', event.target.value)
                                            formik.submitForm()
                                        }}
                                    >
                                        {dateOptions.map((option, index) => (
                                            <MenuItem key={`do_${index}`} value={option.value}>
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.month_closing_date}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_fiscal_year_start_month' />
                                    </InputLabel>
                                    <Select
                                        id='fiscal_year_start_month'
                                        label={t('lb_fiscal_year_start_month')}
                                        value={formik.values.fiscal_year_start_month}
                                        error={Boolean(formik.error?.fiscal_year_start_month)}
                                        onChange={event => {
                                            formik.setFieldValue('fiscal_year_start_month', event.target.value)
                                            formik.submitForm()
                                        }}
                                    >
                                        {MONTHS.map((month, index) => (
                                            <MenuItem key={`mo_${index}`} value={month}>
                                                {t(`lb_month_${month}`)}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.fiscal_year_start_month}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_currency' />
                                    </InputLabel>
                                    <Select
                                        id='currency'
                                        label={t('lb_currency')}
                                        value={formik.values.currency}
                                        error={Boolean(formik.error?.currency)}
                                        onChange={event => {
                                            formik.setFieldValue('currency', event.target.value)
                                            formik.submitForm()
                                        }}
                                    >
                                        {CURRENCIES.map((currency, index) => (
                                            <MenuItem key={`cu_${index}`} value={currency.code}>
                                                {`${currency.code}  -  ${currency.name}`}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.currency}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_time_zone' />
                                    </InputLabel>
                                    <Select
                                        id='time_zone'
                                        label={t('lb_time_zone')}
                                        value={formik.values.time_zone}
                                        error={Boolean(formik.error?.time_zone)}
                                        onChange={event => {
                                            formik.setFieldValue('time_zone', event.target.value)
                                            formik.submitForm()
                                        }}
                                    >
                                        {TIME_ZONES.map((tz, index) => (
                                            <MenuItem key={`cu_${index}`} value={tz}>
                                                {tz}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.time_zone}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='color_code'
                                        type='color'
                                        label={t('lb_color_code')}
                                        placeholder={t('ph_color_code')}
                                        InputProps={{ startAdornment: <InputAdornment position='start'>%</InputAdornment> }}
                                        error={Boolean(formik.errors.color_code)}
                                        value={formik.values.color_code}
                                        onChange={event => {
                                            formik.setFieldValue('color_code', event.target.value)
                                            formik.submitForm()
                                        }}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.color_code}</FormHelperText>
                                </FormControl>
                            </Grid>
                        </Grid>
                    </CardContent>
                </form>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    config: state.auth.user.config,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadProfile: (successHandler, errorHandler) => dispatch(loadProfile(successHandler, errorHandler)),
    updateCoreConfig: (code, value, successHandler, errorHandler) => dispatch(updateCoreConfig(code, value, successHandler, errorHandler)),
    logout: (successHandler, errorHandler) => dispatch(logout(successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(Setup)
