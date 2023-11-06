// ** React Imports
import { Fragment, useEffect, useState } from 'react'
import DatePicker from 'react-datepicker'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import {
    Alert,
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControl,
    FormControlLabel,
    FormHelperText,
    IconButton,
    Grid,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Typography
} from '@mui/material'

// ** Extensions Imports
import moment from 'moment'

// ** Source Import
import BillModal from './BillModal'
import BillPreview from './bill/Preview'
import CreatableCustomer from './CreatableCustomer'
import CustomerModal from './CustomerModal'
// import RefundModal from './RefundModal'
import ServiceModal from './ServiceModal'
import { colorPayment, statuses, paymentStatuses } from './constants'
import Icon from 'src/@core/components/icon'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { createEvent, updateEvent, updateBookingState } from 'src/store/app/agenda'
import { loadTaxes } from 'src/store/app/taxes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import { getCurrency } from 'src/utility/Utils'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import LoadingSm from 'src/views/pages/feedback'
import Up from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

const colors = {
    SCHEDULED: 'info',
    ONGOING: 'warning',
    NO_SHOW_UP: 'error',
    COMPLETED: 'success',
    CANCELED: 'primary'
}

const EventModal = props => {
    // ** States
    const { formModal, setFormModal, selectedEvent } = { ...props }
    const resources = useSelector(state => state.agenda.resources.data)
    const services = useSelector(state => state.services.data)
    const [billModal, setBillModal] = useState(false)
    const [previewModal, setPreviewModal] = useState(false)
    const [customerModal, setCustomerModal] = useState(false)
    const [serviceModal, setServiceModal] = useState(false)
    const [refundModal, setRefundModal] = useState(false)
    const [createBillClicked, setCreateBillClicked] = useState(false)
    const [selectedCustomer, setSelectedCustomer] = useState()
    const [selectedService, setSelectedService] = useState()
    const [messageService, setMessageService] = useState(null)
    const { t } = useTranslation()
    const dispatch = useDispatch()

    const serviceOptions = [...services].sort((o1, o2) => o1.name.toLowerCase().localeCompare(o2.name.toLowerCase()))

    const formik = useFormik({
        enableReinitialize: true,
        validateOnChange: false,
        validateOnBlur: false,
        initialValues: { ...selectedEvent },

        validationSchema: yup.object().shape({
            contact_number: yup.string().required().min(STR_MIN_LENGTH),
            customer_name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            start_time: yup.date().required(),
            service_id: yup.number().positive('Required').required()
        }),
        onSubmit: (values, { setErrors, setSubmitting }) => {
            const startTime = moment(Array.isArray(values.start_time) ? values.start_time[0] : values.start_time)
            const payload = {
                ...values,
                start_time: startTime.format('HH:mm:ss'),
                end_time: startTime.add(values.reserved_duration, 'minutes').format('HH:mm:ss'),
                id: values.id || null,
                current_state: values.id ? values.current_state : null
            }

            const handleSubmittedForm = ({ response }) => {
                if (response) toast.success(t(`msg_${selectedEvent.id > 0 ? 'upd' : 'cre'}ated`))

                setFormModal(false)
                if (createBillClicked) {
                    setCreateBillClicked(false)
                    setBillModal(true)
                }
                setSubmitting(false)
            }

            if (
                selectedEvent.service_id === payload.service_id &&
                selectedEvent.reserved_duration === payload.reserved_duration &&
                moment(selectedEvent.start_time).format('HH:mm:ss') === payload.start_time &&
                selectedEvent.conditions === payload.conditions &&
                selectedEvent.walked_in === payload.walked_in &&
                selectedEvent.employee_preferred === payload.employee_preferred
            ) {
                handleSubmittedForm({ response: null })
            } else {
                const handleValidationErrors = ({ payload, error }) => error.status === 422 && setErrors(error.data.errors)

                if (payload.id > 0) {
                    dispatch(updateEvent(payload, handleSubmittedForm, handleValidationErrors))
                } else {
                    dispatch(createEvent(payload, handleSubmittedForm, handleValidationErrors))
                }
            }
        }
    })

    const handleBookingStateChanged = stateCode => {
        formik.setFieldValue('current_state', stateCode)
        dispatch(updateBookingState({ state_code: stateCode, id: formik.values.id }))
    }

    const handleCustomerSelected = customer => {
        const updateCustomerInfo = (customerId, contactNumber, customerName, conditions) => {
            formik.setFieldValue('customer_id', customerId)
            formik.setFieldValue('contact_number', contactNumber)
            formik.setFieldValue('customer_name', customerName)
            formik.setFieldValue('conditions', conditions)
        }
        if (!customer || customer.id === 0) {
            updateCustomerInfo(0, customer ? customer.contact_number : '', '', '')
        } else {
            updateCustomerInfo(customer.customer_id, customer.contact_number, customer.name, customer.conditions)
        }

        setSelectedCustomer(customer)
    }

    const handleServiceSelected = selected => {
        if (selected.id === 'new') {
            setSelectedService({ name: selected.name.substring(4) }) //remove "Add "
            setServiceModal(true)
        } else {
            setSelectedService(selected)
            formik.setFieldValue('service_id', selected.id)
            // formik.setFieldValue('reserved_duration', selected.duration)
            const employee = resources.find(resource => resource.id === formik.values.employee_id)
            const employeeService = employee.services.find(es => es.id === selected.id)
            setMessageService(employeeService ? null : t('msg_employee_service', { employee: employee.name, service: selected.name }))
        }
    }

    const handleCustomerProfileUpdated = customer => {
        setCustomerModal(false)
        if (!customer) return

        setSelectedCustomer({
            customer_id: customer.id,
            name: customer.name,
            contact_number: customer.contact_number,
            conditions: customer.conditions,
            group_id: customer.group_id
        })
        formik.setFieldValue('customer_id', customer.id)
        formik.setFieldValue('customer_name', customer.name)
        formik.setFieldValue('conditions', customer.conditions)
        formik.setFieldValue('customer_notes', customer.notes)
    }

    const EmployeeLabel = () => (
        <span>
            <Trans i18nKey='lb_r_employee_preferred' />
            <strong>{formik.values.employee_name}</strong>
        </span>
    )

    useEffect(() => {
        if (formModal) {
            if (selectedEvent.customer_id > 0) {
                setSelectedCustomer({
                    customer_id: selectedEvent.customer_id,
                    name: selectedEvent.customer_name,
                    contact_number: selectedEvent.contact_number,
                    conditions: selectedEvent.conditions,
                    group_id: selectedEvent.customer_group_id
                })
            } else {
                setSelectedCustomer(null)
            }

            if (selectedEvent.service_id > 0) {
                const service = serviceOptions.find(option => option.value === selectedEvent.service_id) || null
                setSelectedService({ ...service })
            } else {
                setSelectedService(null)
            }
        }

        dispatch(loadTaxes())
    }, [formModal])

    return (
        <>
            <Dialog open={props.formModal} onClose={() => props.setFormModal(!props.formModal)} TransitionComponent={Up} fullWidth={true}>
                <DialogTitle>
                    {`${formik.values.id === 0 ? t('lb_sch_new') : t('lb_sch_update')} ${t('lb_appointment', {
                        employee: formik.values.employee_name
                    })}`}
                </DialogTitle>
                <IconButton
                    size='small'
                    sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
                    onClick={() => props.setFormModal(!props.formModal)}
                >
                    <Icon icon='tabler:x' />
                </IconButton>

                <DatePickerWrapper>
                    <form onSubmit={formik.handleSubmit}>
                        <DialogContent>
                            <Grid container spacing={5}>
                                {formik.values.id > 0 && (
                                    <Grid item xs={12}>
                                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                            <ToggleButtonGroup
                                                exclusive
                                                size='small'
                                                color={colors[formik.values.current_state]}
                                                value={formik.values.current_state}
                                                onChange={(event, newState) => handleBookingStateChanged(newState)}
                                            >
                                                <ToggleButton value={statuses.SCHEDULED}>{t('lb_scheduled')}</ToggleButton>
                                                <ToggleButton value={statuses.ONGOING}>{t('lb_ongoing')}</ToggleButton>
                                                <ToggleButton value={statuses.NO_SHOW_UP}>{t('lb_no_show_up')}</ToggleButton>
                                                <ToggleButton value={statuses.COMPLETED}>{t('lb_completed')}</ToggleButton>
                                                <ToggleButton value={statuses.CANCELED}>{t('lb_canceled')}</ToggleButton>
                                            </ToggleButtonGroup>
                                        </Box>
                                    </Grid>
                                )}
                                {formik.values.id > 0 && (
                                    <Grid item xs={12}>
                                        <Alert severity={colorPayment[formik.values.payment_status]} sx={{ py: 0 }} icon={false}>
                                            <Trans i18nKey={`msg_${formik.values.payment_status.toLowerCase()}`} />
                                        </Alert>
                                    </Grid>
                                )}
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        label={t('lb_r_walked_in')}
                                        control={
                                            <Checkbox
                                                checked={formik.values.walked_in}
                                                onChange={e => formik.setFieldValue('walked_in', e.target.checked)}
                                            />
                                        }
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControlLabel
                                        label={<EmployeeLabel />}
                                        control={
                                            <Checkbox
                                                checked={formik.values.employee_preferred}
                                                onChange={e => formik.setFieldValue('employee_preferred', e.target.checked)}
                                            />
                                        }
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Box sx={{ height: '100%', display: 'flex', alignItems: 'flex-end' }}>
                                        {selectedCustomer && selectedCustomer.customer_id > 0 ? (
                                            <TextField
                                                fullWidth
                                                size='small'
                                                disabled
                                                label={t('lb_r_type_mobile_number')}
                                                defaultValue={formik.values.contact_number}
                                            />
                                        ) : (
                                            <CreatableCustomer
                                                handleCustomerSelected={handleCustomerSelected}
                                                customer={selectedCustomer}
                                            />
                                        )}
                                    </Box>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Box display={{ display: 'flex', flexDirection: 'column' }}>
                                        <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'end' }}>
                                            <Button variant='text' size='small' onClick={() => setCustomerModal(true)}>
                                                <Trans i18nKey='lb_r_customer_info' />
                                            </Button>
                                        </Box>
                                        <FormControl fullWidth required>
                                            <TextField
                                                id='customer_name'
                                                size='small'
                                                label={t('lb_r_customer_name')}
                                                placeholder={t('ph_r_customer_name')}
                                                error={Boolean(formik.errors.customer_name)}
                                                {...formik.getFieldProps('customer_name')}
                                            />
                                            {formik.errors.customer_name && (
                                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.customer_name}</FormHelperText>
                                            )}
                                        </FormControl>
                                    </Box>
                                </Grid>
                                {formik.values.amount_receivable > 0 && (
                                    <Grid item xs={12} sx={{ display: 'flex', flexDirection: 'row' }}>
                                        <Typography variant='body2' sx={{ color: 'error.main', fontWeight: 'bold' }}>
                                            **
                                        </Typography>
                                        <Typography variant='body2' sx={{ color: 'text.primary', mx: 1 }}>
                                            <Trans i18nKey='lb_r_amount_receivable' values={{ receivable: `${getCurrency()}4500` }} />
                                        </Typography>
                                    </Grid>
                                )}
                                {formik.values.amount_payable > 0 && (
                                    <Grid item xs={12} sx={{ display: 'flex', flexDirection: 'row' }}>
                                        <Typography variant='body2' sx={{ color: 'error.main', fontWeight: 'bold' }}>
                                            **
                                        </Typography>
                                        <Typography variant='body2' sx={{ color: 'text.primary', mx: 1 }}>
                                            <Trans i18nKey='lb_r_amount_payable' values={{ payable: `${getCurrency()}4500` }} />
                                        </Typography>
                                    </Grid>
                                )}
                                {formik.values.customer_notes && (
                                    <Grid item xs={12} sx={{ display: 'flex', flexDirection: 'row' }}>
                                        <Typography variant='body2' sx={{ color: 'error.main', fontWeight: 'bold' }}>
                                            **
                                        </Typography>
                                        <Typography variant='body2' sx={{ color: 'text.primary', mx: 1 }}>
                                            {formik.values.customer_notes}
                                        </Typography>
                                    </Grid>
                                )}
                                <Grid item xs={12}>
                                    <Box display={{ display: 'flex', flexDirection: 'column' }}>
                                        <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'end' }}>
                                            <Button variant='text' size='small' onClick={() => setServiceModal(true)}>
                                                <Trans i18nKey='lb_r_new_service' />
                                            </Button>
                                        </Box>
                                        {paymentStatuses.UNPAID !== formik.values.payment_status && (
                                            <FormControl fullWidth sx={{ mb: 1 }}>
                                                <TextField
                                                    disabled
                                                    size='small'
                                                    label={t('lb_r_service')}
                                                    error={Boolean(formik.errors.customer_name)}
                                                    value={serviceOptions.find(service => service.id === formik.values.service_id)?.label}
                                                />
                                            </FormControl>
                                        )}
                                        {paymentStatuses.UNPAID === formik.values.payment_status && (
                                            <FormControl>
                                                <CustomAutocomplete
                                                    selectOnFocus
                                                    clearOnBlur
                                                    handleHomeEndKeys
                                                    disableClearable
                                                    value={formik.values.service_id}
                                                    options={serviceOptions}
                                                    onChange={(event, newValue) => handleServiceSelected(newValue)}
                                                    isOptionEqualToValue={(option, value) => option.id === value}
                                                    getOptionLabel={option => {
                                                        const found = serviceOptions.find(o => o.id === option)
                                                        return found ? `${found.name} [${found.duration} min]` : ''
                                                    }}
                                                    filterOptions={(options, { inputValue }) => {
                                                        const filtered = options.filter(o =>
                                                            o.name.toLowerCase().includes(inputValue.toLowerCase())
                                                        )
                                                        if (filtered.length === 0) filtered.push({ id: 'new', name: `Add ${inputValue}` })
                                                        return filtered
                                                    }}
                                                    renderInput={params => <CustomTextField label={t('lb_r_service')} {...params} />}
                                                    renderOption={(props, option) => (
                                                        <Box component='li' {...props} key={option.id}>
                                                            <Typography key={`n${option.id}`} variant='inherit' sx={{ pr: 3 }}>
                                                                {option.name}
                                                            </Typography>
                                                            <Typography
                                                                key={`d${option.id}`}
                                                                variant='caption'
                                                                sx={{ pl: 3, color: 'primary.main' }}
                                                            >
                                                                {option.duration} min
                                                            </Typography>
                                                        </Box>
                                                    )}
                                                />
                                            </FormControl>
                                        )}
                                        {formik.values.service_id > 0 && formik.values.reserved_duration !== selectedService?.duration && (
                                            <FormHelperText sx={{ color: 'warning.main' }}>
                                                <Trans i18nKey='lb_r_service_duration' />
                                            </FormHelperText>
                                        )}
                                    </Box>
                                </Grid>
                                {/*<Grid item xs={12} md={6}>
                                    <DatePicker
                                        id='start_time'
                                        showTimeSelect
                                        showTimeSelectOnly
                                        dateFormat='HH:mm'
                                        timeIntervals={5}
                                        popperPlacement='bottom-start'
                                        disabled={paymentStatuses.REFUNDED === formik.values.payment_status}
                                        selected={formik.values.start_time ? formik.values.start_time : ''}
                                        onChange={time => time && formik.setFieldValue('start_time', time)}
                                        customInput={<CustomInput fullWidth label={t('lb_r_start_time')} size='small' />}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.start_time}</FormHelperText>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <FormControl fullWidth sx={{ mb: 1 }}>
                                        <TextField
                                            id='reserved_duration'
                                            required
                                            type='number'
                                            size='small'
                                            label={t('lb_r_duration')}
                                            disabled={paymentStatuses.REFUNDED === formik.values.payment_status}
                                            error={Boolean(formik.errors.reserved_duration)}
                                            inputProps={{ step: 5, min: 5, max: 400 }}
                                            {...formik.getFieldProps('reserved_duration')}
                                        />
                                        <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.reserved_duration}</FormHelperText>
                                        {formik.values.service_id > 0 && formik.values.reserved_duration !== selectedService?.duration && (
                                            <FormHelperText sx={{ color: 'warning.main' }}>
                                                <Trans i18nKey='lb_r_service_duration' />
                                            </FormHelperText>
                                        )}
                                    </FormControl>
                                </Grid>*/}
                                <Grid item xs={12}>
                                    <FormControl fullWidth sx={{ mb: 1 }}>
                                        <TextField
                                            multiline
                                            rows={1}
                                            id='conditions'
                                            label={t('lb_r_customer_conditions')}
                                            placeholder={t('ph_r_customer_conditions')}
                                            error={Boolean(formik.errors.conditions)}
                                            {...formik.getFieldProps('conditions')}
                                        />
                                        <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.conditions}</FormHelperText>
                                    </FormControl>
                                </Grid>
                            </Grid>
                        </DialogContent>

                        <DialogActions>
                            {paymentStatuses.REFUNDED !== formik.values.payment_status && (
                                <Button variant='contained' type='submit' disabled={formik.isSubmitting}>
                                    {formik.isSubmitting ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                                </Button>
                            )}
                            {!formik.values.bill_id && (
                                <Button
                                    variant='contained'
                                    type='submit'
                                    disabled={formik.isSubmitting}
                                    onClick={() => setCreateBillClicked(true)}
                                >
                                    {formik.isSubmitting ? <LoadingSm /> : <Trans i18nKey='btn_make_payment' />}
                                </Button>
                            )}
                            {formik.values.bill_id > 0 && (
                                <Button variant='contained' onClick={() => setRefundModal(true)}>
                                    <Trans i18nKey='btn_refund' />
                                </Button>
                            )}
                            {formik.values.bill_id > 0 && (
                                <Button variant='outlined' onClick={() => setPreviewModal(true)}>
                                    <Trans i18nKey='btn_view_bill' />
                                </Button>
                            )}
                        </DialogActions>
                    </form>
                </DatePickerWrapper>
            </Dialog>

            <ServiceModal
                formModal={serviceModal}
                setFormModal={setServiceModal}
                service={selectedService}
                callback={handleServiceSelected}
            />

            <CustomerModal
                callback={handleCustomerProfileUpdated}
                setCustomerModal={setCustomerModal}
                customerModal={customerModal}
                selectedEvent={selectedEvent}
                customer={{
                    id: formik.values.customer_id,
                    name: formik.values.customer_name,
                    contact_number: formik.values.contact_number,
                    conditions: formik.values.conditions,
                    notes: formik.values.customer_notes
                }}
            />

            <BillModal
                billModal={billModal}
                setBillModal={setBillModal}
                billId={selectedEvent.bill_id}
                {...{
                    customerId: selectedCustomer?.customer_id,
                    customerGroupId: selectedCustomer?.group_id,
                    agendaDate: selectedEvent.agenda_date
                }}
            />

            <Dialog fullScreen open={previewModal} onClose={() => setPreviewModal(false)} TransitionComponent={Up} fullWidth={true}>
                <DialogTitle>
                    <Typography variant='h5' component='span'>
                        {t('lb_bill_header', { customer: selectedEvent.customer_name, contactNumber: selectedEvent.contact_number })}
                    </Typography>
                    <IconButton
                        aria-label='close'
                        onClick={() => setPreviewModal(false)}
                        sx={{ top: 8, right: 10, position: 'absolute', color: 'grey.500' }}
                    >
                        <Icon icon='tabler:x' />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <BillPreview billId={selectedEvent.bill_id} />
                </DialogContent>
            </Dialog>

            {/* <RefundModal refundModal={refundModal} setRefundModal={setRefundModal} booking={selectedEvent} /> */}
        </>
    )
}

export default EventModal
