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
    Chip,
    Divider,
    FormControl,
    FormHelperText,
    Grid,
    InputLabel,
    LinearProgress,
    MenuItem,
    Select,
    TextField
} from '@mui/material'

// ** Extensions Imports
import moment from 'moment'

// ** Source Import
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { loadDepartments, loadDesignations } from 'src/store/app/auth'
import { createEmployee, findEmployee, updateEmployee } from 'src/store/app/employees'
import { loadServices } from 'src/store/app/services'
import { ROUTE_EMPLOYEES, ROUTE_SYSTEM } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import CustomInput from 'src/views/pages/pickers/CustomInput'
import LoadingSm from 'src/views/pages/progress'
import { EDUCATION_LEVELS, GENDERS, COUNTRIES } from 'src/pages/system/users/constants'

yup.setLocale(MESSAGES)

const EmployeeForm = props => {
    const { t } = useTranslation()
    const router = useRouter()
    const [formikInitialValues, setFormikInitialValues] = useState({
        resident_id: '',
        legal_name: '',
        calling_name: '',
        legal_designation: '',
        dob: '',
        nationality: 'Pakistan', // should be of client's country
        contact_number: '',
        has_dependants: false,
        employee_number: '',
        joining_date: '',
        termination_date: '',
        termination_reason: '',
        email: '',
        address: '',
        emergency_contact_person: '',
        emergency_contact_number: '',
        additional_info: '',
        photo: '',
        specialist: '',
        services: [],
        gender: 'Female',
        department_id: '',
        education_level_id: 2, //high school
        designation_id: ''
    })

    const handleFindEmployee = ({ response }) => {
        const employee = response.data
        if (employee) {
            const services = []
            employee.services.map(service => services.push(service.id))
            setFormikInitialValues({
                id: employee.id,
                resident_id: employee.resident_id,
                legal_name: employee.legal_name,
                calling_name: employee.calling_name || '',
                legal_designation: employee.legal_designation || '',
                dob: employee.dob ? moment(employee.dob, 'YYYY-MM-DD').toDate() : '',
                nationality: employee.nationality || '',
                contact_number: employee.contact_number,
                has_dependants: employee.has_dependants || '',
                employee_number: employee.employee_number || '',
                joining_date: employee.joining_date ? moment(employee.joining_date, 'YYYY-MM-DD').toDate() : '',
                termination_date: employee.termination_date ? moment(employee.termination_date, 'YYYY-MM-DD').toDate() : '',
                termination_reason: employee.termination_reason || '',
                email: employee.email || '',
                address: employee.address || '',
                emergency_contact_person: employee.emergency_contact_person || '',
                emergency_contact_number: employee.emergency_contact_number || '',
                additional_info: employee.additional_info || '',
                photo: employee.photo || '',
                specialist: employee.specialist,
                services,
                gender: employee.gender,
                department_id: employee.department_id,
                education_level_id: employee.education_level_id,
                designation_id: employee.designation_id
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            resident_id: yup.string().required().min(STR_MIN_LENGTH),
            legal_name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            calling_name: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            legal_designation: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            dob: yup.date().nullable(),
            nationality: yup.string().required(),
            contact_number: yup.string().required(),
            has_dependants: yup.boolean().required(),
            employee_number: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            joining_date: yup.date().nullable(),
            termination_date: yup.date().nullable(),
            termination_reason: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            email: yup.string().email().nullable(),
            address: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            emergency_contact_person: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            emergency_contact_number: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            additional_info: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            photo: yup.string().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH).nullable(),
            specialist: yup.boolean().required(),
            services: yup.array().when('specialist', { is: true, then: yup.array().min(1).required() }),
            gender: yup.string().required(),
            department_id: yup.number().integer().required(),
            education_level_id: yup.number().integer().required(),
            designation_id: yup.string().required()
        }),
        onSubmit: (values, { setErrors, setSubmitting }) => {
            const formData = { ...values }
            formData.joining_date = values.joining_date ? moment(values.joining_date).format('YYYY-MM-DD') : null
            formData.dob = values.dob ? moment(values.dob).format('YYYY-MM-DD') : null
            formData.termination_date = values.termination_date ? moment(values.termination_date).format('YYYY-MM-DD') : null

            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) {
                    console.log(error)
                    setErrors(error.data.errors)
                }
                setSubmitting(false)
            }

            const handleUpsertEmployee = ({ payload, response }) => {
                router.replace(ROUTE_EMPLOYEES)

                let messageId = 'msg_created'
                if (+router.query.employee > 0) {
                    messageId = 'msg_updated'
                }
                toast.success(t(messageId))
                setSubmitting(false)
            }

            if (+router.query.employee > 0) {
                props.updateEmployee(formData, handleUpsertEmployee, handleValidationErrors)
            } else {
                props.createEmployee(formData, handleUpsertEmployee, handleValidationErrors)
            }
        }
    })

    useEffect(() => {
        if (router.isReady) {
            props.loadDepartments()
            props.loadDesignations()
            props.loadServices()

            if (+router.query.employee > 0) props.findEmployee(router.query.employee, handleFindEmployee, null)
        }
    }, [router.isReady])

    return (
        <DatePickerWrapper>
            <Breadcrumbs
                title={t(`lb_${+router.query.employee > 0 ? 'update' : 'new'}_employee`)}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('employees'), href: ROUTE_EMPLOYEES }
                ]}
            />
            <Card>
                {props.api.loading && <LinearProgress />}
                <form onSubmit={formik.handleSubmit}>
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth autoFocus sx={{ mb: 1 }}>
                                    <TextField
                                        id='legal_name'
                                        required
                                        label={t('lb_emp_legal_name')}
                                        placeholder={t('ph_emp_legal_name')}
                                        error={Boolean(formik.errors.legal_name)}
                                        {...formik.getFieldProps('legal_name')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.legal_name}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='calling_name'
                                        label={t('lb_emp_calling_name')}
                                        placeholder={t('ph_emp_calling_name')}
                                        error={Boolean(formik.errors.calling_name)}
                                        {...formik.getFieldProps('calling_name')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.calling_name}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='resident_id'
                                        required
                                        label={t('lb_emp_resident_id')}
                                        placeholder={t('ph_emp_resident_id')}
                                        error={Boolean(formik.errors.resident_id)}
                                        {...formik.getFieldProps('resident_id')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.resident_id}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='contact_number'
                                        required
                                        label={t('lb_emp_contact_number')}
                                        placeholder={t('ph_emp_contact_number')}
                                        error={Boolean(formik.errors.contact_number)}
                                        {...formik.getFieldProps('contact_number')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.contact_number}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_emp_nationality' />
                                    </InputLabel>
                                    <Select
                                        id='nationality'
                                        label={t('lb_emp_nationality')}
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
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_emp_has_dependants' />
                                    </InputLabel>
                                    <Select
                                        id='has_dependants'
                                        label={t('lb_emp_has_dependants')}
                                        value={formik.values.has_dependants}
                                        error={Boolean(formik.errors.has_dependants)}
                                        onChange={event => formik.setFieldValue('has_dependants', event.target.value)}
                                    >
                                        <MenuItem value={true}>{t('btn_yes')}</MenuItem>
                                        <MenuItem value={false}>{t('btn_no')}</MenuItem>
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.has_dependants}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_emp_gender' />
                                    </InputLabel>
                                    <Select
                                        id='gender'
                                        label={t('lb_emp_gender')}
                                        value={formik.values.gender}
                                        error={Boolean(formik.errors.gender)}
                                        onChange={event => formik.setFieldValue('gender', event.target.value)}
                                    >
                                        {GENDERS.map(gender => (
                                            <MenuItem key={gender} value={gender}>
                                                {gender}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.gender}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_emp_department_id' />
                                    </InputLabel>
                                    <Select
                                        id='department_id'
                                        label={t('lb_emp_department_id')}
                                        value={formik.values.department_id}
                                        error={Boolean(formik.errors.department_id)}
                                        onChange={event => formik.setFieldValue('department_id', +event.target.value)}
                                    >
                                        {props.departments.map(dept => (
                                            <MenuItem key={`dept_${dept.id}`} value={dept.id}>
                                                {dept.title}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.department_id}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_emp_education_level_id' />
                                    </InputLabel>
                                    <Select
                                        id='education_level_id'
                                        label={t('lb_emp_education_level_id')}
                                        value={formik.values.education_level_id}
                                        error={Boolean(formik.errors.education_level_id)}
                                        onChange={event => formik.setFieldValue('education_level_id', +event.target.value)}
                                    >
                                        {EDUCATION_LEVELS.map(edu => (
                                            <MenuItem key={`edu_${edu.id}`} value={edu.id}>
                                                {t(`lb_emp_education_level_id_${edu.id}`)}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.education_level_id}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_emp_designation_id' />
                                    </InputLabel>
                                    <Select
                                        id='designation_id'
                                        label={t('lb_emp_designation_id')}
                                        value={formik.values.designation_id}
                                        error={Boolean(formik.errors.designation_id)}
                                        onChange={event => formik.setFieldValue('designation_id', +event.target.value)}
                                    >
                                        {props.designations.map(des => (
                                            <MenuItem key={`des_${des.id}`} value={des.id}>
                                                {des.title}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.designation_id}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth required sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_emp_specialist' />
                                    </InputLabel>
                                    <Select
                                        id='specialist'
                                        label={t('lb_emp_specialist')}
                                        value={formik.values.specialist}
                                        error={Boolean(formik.errors.specialist)}
                                        onChange={event => formik.setFieldValue('specialist', event.target.value)}
                                    >
                                        <MenuItem value={true}>{t('btn_yes')}</MenuItem>
                                        <MenuItem value={false}>{t('btn_no')}</MenuItem>
                                    </Select>
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.specialist}</FormHelperText>
                                </FormControl>
                            </Grid>
                            {formik.values.specialist && (
                                <Grid item xs={12} md={6} lg={4} xl={3}>
                                    <FormControl fullWidth required sx={{ mb: 1 }}>
                                        <InputLabel>
                                            <Trans i18nKey='lb_emp_services' />
                                        </InputLabel>
                                        <Select
                                            multiple
                                            id='services'
                                            MenuProps={{ PaperProps: { style: { maxHeight: 48 * 4.5 + 8 } } }}
                                            label={t('lb_emp_services')}
                                            value={formik.values.services}
                                            error={Boolean(formik.errors.services)}
                                            onChange={event => {
                                                console.log(event.target.value)
                                                formik.setFieldValue('services', event.target.value)
                                            }}
                                            renderValue={selected => (
                                                <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                                                    {selected.map(value => (
                                                        <Chip key={value} label={value} sx={{ m: 0.75 }} />
                                                    ))}
                                                </Box>
                                            )}
                                        >
                                            {props.services.map(service => (
                                                <MenuItem key={service.id} value={service.id}>
                                                    {service.name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.services}</FormHelperText>
                                    </FormControl>
                                </Grid>
                            )}
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='legal_designation'
                                        label={t('lb_emp_legal_designation')}
                                        placeholder={t('ph_emp_legal_designation')}
                                        error={Boolean(formik.errors.legal_designation)}
                                        {...formik.getFieldProps('legal_designation')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.legal_designation}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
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
                                        customInput={<CustomInput fullWidth label={t('lb_emp_dob')} />}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.dob}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='email'
                                        label={t('lb_emp_email')}
                                        placeholder={t('ph_emp_email')}
                                        error={Boolean(formik.errors.email)}
                                        {...formik.getFieldProps('email')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.email}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <DatePicker
                                        id='joining_date'
                                        selected={formik.values.joining_date}
                                        shouldCloseOnSelect={true}
                                        popperPlacement='bottom-start'
                                        dateFormat='MMMM d, yyyy'
                                        error={Boolean(formik.errors.joining_date)}
                                        onChange={date => formik.setFieldValue('joining_date', date)}
                                        customInput={<CustomInput fullWidth label={t('lb_emp_joining_date')} />}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.joining_date}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <DatePicker
                                        id='termination_date'
                                        selected={formik.values.termination_date}
                                        shouldCloseOnSelect={true}
                                        popperPlacement='bottom-start'
                                        dateFormat='MMMM d, yyyy'
                                        error={Boolean(formik.errors.termination_date)}
                                        onChange={date => formik.setFieldValue('termination_date', date)}
                                        customInput={<CustomInput fullWidth label={t('lb_emp_termination_date')} />}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.termination_date}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='termination_reason'
                                        label={t('lb_emp_termination_reason')}
                                        placeholder={t('ph_emp_termination_reason')}
                                        error={Boolean(formik.errors.termination_reason)}
                                        {...formik.getFieldProps('termination_reason')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.termination_reason}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='employee_number'
                                        label={t('lb_emp_employee_number')}
                                        placeholder={t('ph_emp_employee_number')}
                                        error={Boolean(formik.errors.employee_number)}
                                        {...formik.getFieldProps('employee_number')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.employee_number}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='address'
                                        label={t('lb_emp_address')}
                                        placeholder={t('ph_emp_address')}
                                        error={Boolean(formik.errors.address)}
                                        {...formik.getFieldProps('address')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.address}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='emergency_contact_person'
                                        label={t('lb_emp_emergency_contact_person')}
                                        placeholder={t('ph_emp_emergency_contact_person')}
                                        error={Boolean(formik.errors.emergency_contact_person)}
                                        {...formik.getFieldProps('emergency_contact_person')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.emergency_contact_person}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='emergency_contact_number'
                                        label={t('lb_emp_emergency_contact_number')}
                                        placeholder={t('ph_emp_emergency_contact_number')}
                                        error={Boolean(formik.errors.emergency_contact_number)}
                                        {...formik.getFieldProps('emergency_contact_number')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.emergency_contact_number}</FormHelperText>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12} md={6} lg={4} xl={3}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <TextField
                                        id='additional_info'
                                        label={t('lb_emp_additional_info')}
                                        placeholder={t('ph_emp_additional_info')}
                                        error={Boolean(formik.errors.additional_info)}
                                        {...formik.getFieldProps('additional_info')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.additional_info}</FormHelperText>
                                </FormControl>
                            </Grid>
                        </Grid>
                    </CardContent>
                    <Divider sx={{ m: '0 !important' }} />
                    <CardActions sx={{ mb: 2 }}>
                        <Button variant='contained' type='submit' disabled={formik.isSubmitting} sx={{ mr: 4 }}>
                            {formik.isSubmitting ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                        </Button>
                        <Button variant='outlined' component={Link} href={ROUTE_EMPLOYEES}>
                            <Trans i18nKey='btn_cancel' />
                        </Button>
                    </CardActions>
                </form>
            </Card>
        </DatePickerWrapper>
    )
}

const mapStateToProps = state => ({
    designations: state.auth.user.designations,
    departments: state.auth.user.departments,
    services: state.services.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadServices: () => dispatch(loadServices()),
    loadDepartments: () => dispatch(loadDepartments()),
    loadDesignations: () => dispatch(loadDesignations()),
    createEmployee: (payload, successHandler, errorHandler) => dispatch(createEmployee(payload, successHandler, errorHandler)),
    updateEmployee: (payload, successHandler, errorHandler) => dispatch(updateEmployee(payload, successHandler, errorHandler)),
    findEmployee: (payload, successHandler, errorHandler) => dispatch(findEmployee(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(EmployeeForm)
