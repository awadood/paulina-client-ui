// ** React Imports
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import DatePicker from 'react-datepicker'
import { connect } from 'react-redux'
import toast from 'react-hot-toast'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Divider,
    FormControl,
    FormHelperText,
    Grid,
    InputLabel,
    LinearProgress,
    MenuItem,
    Select,
    TextField,
    Typography
} from '@mui/material'

// ** Extensions Imports
import moment from 'moment'

// ** Source Import
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { createSchedule, findSchedule, updateSchedule } from 'src/store/app/schedules'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_SCHEDULES } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import LoadingSm from 'src/views/pages/feedback'
import CustomInput from 'src/views/pages/pickers/CustomInput'

yup.setLocale(MESSAGES)

export const DEFAULT = 'DEFAULT'
export const SELECTORS = ['DATE', 'DAY', 'HOLIDAY']
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const ScheduleForm = props => {
    const { t } = useTranslation()
    const router = useRouter()
    const [workingShiftsError, setWorkingShiftsError] = useState('')
    const [formikInitialValues, setFormikInitialValues] = useState({
        title: '',
        selector: '',
        effective_from: moment().toDate(),
        effective_to: moment().add(3, 'days').toDate(),
        day_name: '',
        work_hours_0: { start_time: moment('10:00', 'HH:mm').toDate(), end_time: moment('19:00', 'HH:mm').toDate() },
        work_hours_1: { start_time: '', end_time: '' },
        work_hours_2: { start_time: '', end_time: '' }
    })

    const handleFindSchedule = ({ response }) => {
        const schedule = response.data
        if (schedule) {
            const workHours0 = {
                start_time: moment(schedule.work_hours[0].start_time, 'HH:mm').toDate(),
                end_time: moment(schedule.work_hours[0].end_time, 'HH:mm').toDate()
            }
            const workHours1 = {
                start_time: schedule.work_hours[1] ? moment(schedule.work_hours[1].start_time, 'HH:mm').toDate() : '',
                end_time: schedule.work_hours[1] ? moment(schedule.work_hours[1].end_time, 'HH:mm').toDate() : ''
            }
            const workHours2 = {
                start_time: schedule.work_hours[2] ? moment(schedule.work_hours[2].start_time, 'HH:mm').toDate() : '',
                end_time: schedule.work_hours[2] ? moment(schedule.work_hours[2].end_time, 'HH:mm').toDate() : ''
            }
            setFormikInitialValues({
                id: schedule.id,
                title: schedule.title,
                selector: schedule.selector,
                effective_from: moment(schedule.effective_from).toDate(),
                effective_to: moment(schedule.effective_to).toDate(),
                day_name: schedule.day_name,
                work_hours_0: workHours0,
                work_hours_1: workHours1,
                work_hours_2: workHours2
            })
        }
    }

    useEffect(() => {
        if (router.isReady && +router.query.schedule > 0) props.findSchedule(+router.query.schedule, handleFindSchedule, null)
    }, [router.isReady])

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validate: values => {
            const errors = {}
            const selectors = [...SELECTORS, 'DEFAULT']
            const validationObject = {
                title: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
                selector: yup.string().oneOf(selectors).required()
            }
            if (values.selector === 'DAY') {
                validationObject.day_name = yup.string().oneOf(DAYS).required()
            }
            if (values.selector === 'DATE' || values.selector === 'HOLIDAY') {
                validationObject.effective_from = yup.date().required()
                validationObject.effective_to = yup.date().required()
            }
            if (values.selector !== 'HOLIDAY') {
                validationObject.work_hours_0 = yup.object().shape({
                    start_time: yup.date().required(),
                    end_time: yup.date().required()
                })
                if (values.work_hours_1.start_time || values.work_hours_1.end_time) {
                    validationObject.work_hours_1 = yup.object().shape({
                        start_time: yup.date().required(),
                        end_time: yup.date().required()
                    })
                }
                if (values.work_hours_2.start_time || values.work_hours_2.end_time) {
                    validationObject.work_hours_2 = yup.object().shape({
                        start_time: yup.date().required(),
                        end_time: yup.date().required()
                    })
                }
            }
            const schema = yup.object(validationObject)
            try {
                schema.validateSync(values, { abortEarly: false })
            } catch (err) {
                err.inner.forEach(er => {
                    errors[er.path] = er.message
                })
            }
            return errors
        },

        onSubmit: (values, { setErrors, setSubmitting }) => {
            if (values.work_hours_0.start_time && values.work_hours_0.end_time) {
                values.work_hours = [
                    {
                        start_time: moment(values.work_hours_0.start_time).format('HH:mm:ss'),
                        end_time: moment(values.work_hours_0.end_time).format('HH:mm:ss')
                    }
                ]
            }
            if (values.work_hours_1.start_time && values.work_hours_1.end_time) {
                values.work_hours.push({
                    start_time: moment(values.work_hours_1.start_time).format('HH:mm:ss'),
                    end_time: moment(values.work_hours_1.end_time).format('HH:mm:ss')
                })
            }
            if (values.work_hours_2.start_time && values.work_hours_2.end_time) {
                values.work_hours.push({
                    start_time: moment(values.work_hours_2.start_time).format('HH:mm:ss'),
                    end_time: moment(values.work_hours_2.end_time).format('HH:mm:ss')
                })
            }
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)

                if (error.status === 423) {
                    console.log('setting error')
                    console.log(error.data.message)
                    setWorkingShiftsError(error.data.message)
                }
                setSubmitting(false)
            }

            const handleUpsertSchedule = (/*{ payload, response }*/) => {
                router.replace(ROUTE_SYSTEM_SCHEDULES)

                let messageId = 'msg_created'
                if (+router.query.schedule > 0) {
                    messageId = 'msg_updated'
                }
                toast.success(t(messageId))
                setSubmitting(false)
            }

            console.log(values)
            if (+router.query.schedule > 0) {
                props.updateSchedule(values, handleUpsertSchedule, handleValidationErrors)
            } else {
                props.createSchedule(values, handleUpsertSchedule, handleValidationErrors)
            }
        }
    })

    const WorkingShift = ({ index }) => (
        <Grid item xs={12}>
            <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
                <Grid item md={3}>
                    <Typography variant='body2'>
                        <Trans i18nKey={`lb_bh_work_hours_${index + 1}`} />
                        {index === 0 && ' *'}
                        {index > 0 && <Trans i18nKey='lb_bh_work_hours_optional' />}
                    </Typography>
                </Grid>
                <Grid item md={3}>
                    <DatePicker
                        id={`work_hours_${index}.start_time`}
                        showTimeSelect
                        selected={formik.values[`work_hours_${index}`].start_time}
                        timeIntervals={15}
                        showTimeSelectOnly
                        dateFormat='HH:mm'
                        popperPlacement='bottom-start'
                        onChange={time => time && formik.setFieldValue(`work_hours_${index}.start_time`, time)}
                        customInput={<CustomInput fullWidth label={t('lb_bh_work_hours_start')} size='small' />}
                    />
                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors[`work_hours_${index}.start_time`]}</FormHelperText>
                </Grid>
                <Grid item md={1} sx={{ textAlign: 'center' }}>
                    <Typography variant='body2' sx={{ fontWeight: 600 }}>
                        <Trans i18nKey='lb_bh_work_hours_to' />
                    </Typography>
                </Grid>
                <Grid item md={3}>
                    <DatePicker
                        id={`work_hours_${index}.end_time`}
                        showTimeSelect
                        selected={formik.values[`work_hours_${index}`].end_time}
                        timeIntervals={30}
                        showTimeSelectOnly
                        dateFormat='H:mm'
                        popperPlacement='bottom-start'
                        onChange={time => time && formik.setFieldValue(`work_hours_${index}.end_time`, time)}
                        customInput={<CustomInput fullWidth label={t('lb_bh_work_hours_end')} size='small' />}
                    />
                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors[`work_hours_${index}.end_time`]}</FormHelperText>
                </Grid>
                <Grid item md={2}>
                    <Button
                        variant='text'
                        sx={{ mx: 3 }}
                        onClick={() => formik.setFieldValue(`work_hours_${index}`, { start_time: '', end_time: '' })}
                    >
                        <Trans i18nKey='btn_clear' />
                    </Button>
                </Grid>
            </Box>
        </Grid>
    )

    return (
        <DatePickerWrapper>
            <Breadcrumbs
                title={t(router.query.schedule > 0 ? 'lb_update_schedule' : 'lb_new_schedule')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_schedules'), href: ROUTE_SYSTEM_SCHEDULES }
                ]}
            />
            <Card>
                <form onSubmit={formik.handleSubmit}>
                    {props.api.loading && <LinearProgress />}
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12}>
                                <Typography variant='body2' sx={{ fontWeight: 600 }}>
                                    <Trans i18nKey='lb_bh_info' />
                                </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth autoFocus sx={{ mb: 1 }}>
                                    <TextField
                                        id='title'
                                        required
                                        label={t('lb_bh_title')}
                                        placeholder={t('lb_bh_title')}
                                        error={Boolean(formik.errors.title)}
                                        {...formik.getFieldProps('title')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.title}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_bh_selector' />
                                    </InputLabel>
                                    <Select
                                        id='selector'
                                        label={t('lb_bh_selector')}
                                        value={formik.values.selector}
                                        error={Boolean(formik.errors.selector)}
                                        onChange={event => formik.setFieldValue('selector', event.target.value)}
                                    >
                                        {formik.values.selector === DEFAULT ? (
                                            <MenuItem value={DEFAULT}>{t('lb_bh_selector_default')}</MenuItem>
                                        ) : (
                                            SELECTORS.map((select, index) => (
                                                <MenuItem key={`selector_${index}`} value={select}>
                                                    {t(`lb_bh_selector_${select.toLowerCase()}`)}
                                                </MenuItem>
                                            ))
                                        )}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.selector}</FormHelperText>
                                </FormControl>
                            </Grid>
                            {(formik.values.selector === 'DATE' || formik.values.selector === 'HOLIDAY') && (
                                <Grid item xs={12}>
                                    <FormControl fullWidth sx={{ mb: 1 }}>
                                        <DatePicker
                                            id='effective'
                                            selectsRange
                                            required
                                            endDate={formik.values.effective_to}
                                            selected={formik.values.effective_from}
                                            startDate={formik.values.effective_from}
                                            onChange={dates => {
                                                const [start, end] = dates
                                                formik.setFieldValue('effective_from', start)
                                                formik.setFieldValue('effective_to', end)
                                            }}
                                            shouldCloseOnSelect={false}
                                            popperPlacement='bottom-start'
                                            customInput={
                                                <CustomInput
                                                    fullWidth
                                                    error={Boolean(formik.errors?.effective_from || formik.errors?.effective_to)}
                                                    label={t('lb_bh_effective')}
                                                    start={formik.values.effective_from}
                                                    end={formik.values.effective_to}
                                                />
                                            }
                                        />
                                        <FormHelperText>{t('tt_effective_dates_help')}</FormHelperText>
                                        <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.effective_from}</FormHelperText>
                                        <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.effective_to}</FormHelperText>
                                    </FormControl>
                                </Grid>
                            )}
                            {formik.values.selector === 'DAY' && (
                                <Grid item xs={12}>
                                    <FormControl fullWidth required sx={{ mb: 1 }}>
                                        <InputLabel>
                                            <Trans i18nKey='lb_bh_day_name' />
                                        </InputLabel>
                                        <Select
                                            id='day_name'
                                            label={t('lb_bh_day_name')}
                                            value={formik.values.day_name}
                                            error={Boolean(formik.errors.day_name)}
                                            onChange={event => formik.setFieldValue('day_name', event.target.value)}
                                        >
                                            {DAYS.map((day, index) => (
                                                <MenuItem key={`day_${index}`} value={day}>
                                                    {t(`lb_bh_${day.toLowerCase()}`)}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.day_name}</FormHelperText>
                                    </FormControl>
                                </Grid>
                            )}

                            <Grid item xs={12}>
                                <Typography variant='body2' sx={{ fontWeight: 600 }}>
                                    <Trans i18nKey='lb_bh_timing' />
                                </Typography>
                            </Grid>

                            {workingShiftsError && (
                                <Grid item xs={12}>
                                    <FormHelperText sx={{ color: 'error.main' }}>{`*** ${workingShiftsError}`}</FormHelperText>
                                </Grid>
                            )}

                            <WorkingShift index={0} />
                            <WorkingShift index={1} />
                            <WorkingShift index={2} />
                        </Grid>
                    </CardContent>
                    <Divider sx={{ m: '0 !important' }} />
                    <CardActions sx={{ mb: 2 }}>
                        <Button variant='contained' type='submit' disabled={formik.isSubmitting} sx={{ mr: 4 }}>
                            {formik.isSubmitting ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                        </Button>
                        <Button variant='outlined' component={Link} href={ROUTE_SYSTEM_SCHEDULES}>
                            <Trans i18nKey='btn_cancel' />
                        </Button>
                    </CardActions>
                </form>
            </Card>
        </DatePickerWrapper>
    )
}

const mapStateToProps = state => ({
    schedules: state.schedules,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    createSchedule: (payload, successHandler, errorHandler) => dispatch(createSchedule(payload, successHandler, errorHandler)),
    updateSchedule: (payload, successHandler, errorHandler) => dispatch(updateSchedule(payload, successHandler, errorHandler)),
    findSchedule: (payload, successHandler, errorHandler) => dispatch(findSchedule(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(ScheduleForm)
