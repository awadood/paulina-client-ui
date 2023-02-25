// ** React Imports
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import DatePicker from 'react-datepicker'
import { connect } from 'react-redux'
import toast from 'react-hot-toast'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import {
    Button,
    CardActions,
    CardContent,
    Divider,
    FormControl,
    FormControlLabel,
    FormHelperText,
    Grid,
    InputLabel,
    LinearProgress,
    MenuItem,
    Select,
    Switch,
    TextField
} from '@mui/material'

// ** Source Import
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { createCustomer, findCustomer, updateCustomer, loadCustomerGroups } from 'src/store/app/customers'
import { ROUTE_CUSTOMERS } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from 'src/utility/validation'
import CustomInput from 'src/views/pages/pickers/CustomInput'
import LoadingSm from 'src/views/pages/progress'
import { COUNTRIES } from 'src/pages/system/users/constants'

yup.setLocale(MESSAGES)

const CustomerForm = props => {
    const { t } = useTranslation()
    const router = useRouter()
    const [formikInitialValues, setFormikInitialValues] = useState({
        id: props.customer?.id || 0,
        name: props.customer?.name || '',
        contact_number: props.customer?.contact_number || '',
        email: '',
        profession: '',
        dob: '',
        nationality: '',
        booking_allowed: true,
        conditions: props.customer?.conditions || '',
        notes: props.customer?.notes || '',
        group_id: ''
    })

    const handleUpsertCustomer = ({ payload, response }) => {
        if (props.callback && typeof props.callback === 'function') props.callback(response.data)

        toast.success(t(`msg_${props.customer.id > 0 ? 'upd' : 'cre'}ated`))
    }

    const handleCancelClicked = () => {
        props.callback && typeof props.callback === 'function' ? props.callback() : router.replace(ROUTE_CUSTOMERS)
    }

    const handleFindCustomer = ({ response }) => {
        const customer = response.data
        if (customer) {
            setFormikInitialValues({
                id: customer.id,
                name: customer.name,
                contact_number: customer.contact_number,
                email: customer.email || '',
                profession: customer.profession || '',
                dob: customer.dob ? [moment(customer.dob, 'YYYY-MM-DD').toDate()] : '',
                nationality: customer.nationality || '',
                booking_allowed: customer.booking_allowed || false,
                conditions: customer.conditions || '',
                notes: customer.notes || '',
                group_id: customer.group_id || ''
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            contact_number: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            email: yup.string().email(),
            group_id: yup.number().positive().required(),
            conditions: yup.string().max(TXT_MAX_LENGTH),
            notes: yup.string().max(TXT_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const payload = { ...values }
            payload.dob = values.dob[0] ? moment(values.dob[0]).format('YYYY-MM-DD') : null
            payload.contact_number = `${values.contact_number}` //converting number to string

            const handleValidationErrors = ({ /*payload,*/ error }) => setErrors(error.status === 422 ? error.data.errors : {})

            const method = props.customer.id > 0 ? 'updateCustomer' : 'createCustomer'
            props[method](payload, handleUpsertCustomer, handleValidationErrors)
        }
    })

    useEffect(() => {
        props.loadCustomerGroups()

        if (props.customer.id > 0) {
            props.findCustomer(props.customer.id, handleFindCustomer, null)
        }
    }, [props.customer.id])

    return (
        <DatePickerWrapper>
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
                                    placeholder={t('ph_c_name')}
                                    error={Boolean(formik.errors.name)}
                                    {...formik.getFieldProps('name')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.name}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth required sx={{ mb: 1 }}>
                                <InputLabel>
                                    <Trans i18nKey='lb_c_group_id' />
                                </InputLabel>
                                <Select
                                    id='group_id'
                                    label={t('lb_c_group_id')}
                                    value={formik.values.group_id}
                                    onChange={event => formik.setFieldValue('group_id', +event.target.value)}
                                >
                                    {props.customerGroups.map(group => (
                                        <MenuItem key={`cg_${group.id}`} value={group.id}>
                                            {group.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                                <FormHelperText>{t('tt_customer_group_help')}</FormHelperText>
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.group_id}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <TextField
                                    id='contact_number'
                                    required
                                    type='number'
                                    label={t('lb_c_contact_number')}
                                    placeholder={t('ph_c_contact_number')}
                                    error={Boolean(formik.errors.contact_number)}
                                    {...formik.getFieldProps('contact_number')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.contact_number}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <TextField
                                    id='email'
                                    label={t('lb_c_email')}
                                    placeholder={t('ph_c_email')}
                                    error={Boolean(formik.errors.email)}
                                    {...formik.getFieldProps('email')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.email}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <DatePicker
                                    id='dob'
                                    showMonthDropdown
                                    showYearDropdown
                                    selected={formik.values.dob}
                                    shouldCloseOnSelect={true}
                                    popperPlacement='bottom-start'
                                    dateFormat='MMMM d, yyyy'
                                    error={Boolean(formik.errors.dob)}
                                    onChange={date => formik.setFieldValue('dob', date)}
                                    customInput={<CustomInput fullWidth label={t('lb_c_dob')} />}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.dob}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={formik.values.booking_allowed}
                                        onChange={e => formik.setFieldValue('booking_allowed', e.target.checked)}
                                    />
                                }
                                label={t('ph_c_booking_allowed')}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <TextField
                                    id='profession'
                                    label={t('lb_c_profession')}
                                    placeholder={t('ph_c_profession')}
                                    error={Boolean(formik.errors.profession)}
                                    {...formik.getFieldProps('profession')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.profession}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <InputLabel>
                                    <Trans i18nKey='lb_c_nationality' />
                                </InputLabel>
                                <Select
                                    id='nationality'
                                    label={t('lb_c_nationality')}
                                    value={formik.values.nationality}
                                    error={Boolean(formik.errors.nationality)}
                                    onChange={event => formik.setFieldValue('nationality', event.target.value)}
                                >
                                    {COUNTRIES.map((country, index) => (
                                        <MenuItem key={`co_${index}`} value={country}>
                                            {country}
                                        </MenuItem>
                                    ))}
                                </Select>
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.nationality}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <TextField
                                    multiline
                                    rows={2}
                                    id='conditions'
                                    label={t('lb_c_conditions')}
                                    placeholder={t('ph_c_conditions')}
                                    error={Boolean(formik.errors.conditions)}
                                    {...formik.getFieldProps('conditions')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.conditions}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <TextField
                                    multiline
                                    rows={2}
                                    id='notes'
                                    label={t('lb_c_notes')}
                                    placeholder={t('ph_c_notes')}
                                    error={Boolean(formik.errors.notes)}
                                    {...formik.getFieldProps('notes')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.notes}</FormHelperText>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
                <Divider sx={{ mt: 10 }} />
                <CardActions sx={{ mb: 2 }}>
                    <Button variant='contained' type='submit' disabled={props.api.loading} sx={{ mr: 4 }}>
                        {props.api.loading ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                    </Button>
                    <Button variant='outlined' onClick={handleCancelClicked}>
                        <Trans i18nKey='btn_cancel' />
                    </Button>
                </CardActions>
            </form>
        </DatePickerWrapper>
    )
}

const mapStateToProps = state => ({
    customers: state.customers.data,
    customerGroups: state.customers.groups.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadCustomerGroups: () => dispatch(loadCustomerGroups()),
    createCustomer: (payload, successHandler, errorHandler) => dispatch(createCustomer(payload, successHandler, errorHandler)),
    updateCustomer: (payload, successHandler, errorHandler) => dispatch(updateCustomer(payload, successHandler, errorHandler)),
    findCustomer: (payload, successHandler, errorHandler) => dispatch(findCustomer(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(CustomerForm)
