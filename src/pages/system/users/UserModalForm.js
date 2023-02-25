// ** React Imports
import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import { connect } from 'react-redux'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import * as yup from 'yup'

// ** MUI Imports
import {
    Button,
    Dialog,
    TextField,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControl,
    FormHelperText,
    Grid,
    InputLabel,
    MenuItem,
    Select
} from '@mui/material'

// ** Source Import
import LoadingSm from 'src/views/pages/progress'
import { createUser, loadRoles } from 'src/store/app/users'
import { MESSAGES } from 'src/utility/validation'
import TransitionUp from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, users, createUser, updateUser, setSearchValue } = props
const UserModalForm = props => {
    const { t } = useTranslation()
    const [emailRequired, setEmailRequired] = useState(false)
    let formikResetForm = null

    useEffect(() => {
        //
    }, [])

    const handleAddUser = ({ /*payload,*/ response }) => {
        let messageId = 'msg_created'
        if (props.user) {
            messageId = 'msg_updated'
        }
        toast.success(t(messageId))
        props.setFormModal(!props.formModal)
        props.setSearchValue('')
        formik.setSubmitting(false)
        if (formikResetForm) formikResetForm()
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.user ? props.user : { employee_id: '', email: '', role_id: '', password: '' },

        validationSchema: yup.object().shape({
            employee_id: yup.number().required(),
            email: yup.string().email().required(),
            role_id: yup.number().required(),
            password: yup.string().required()
        }),
        onSubmit: (values, { setErrors, resetForm, setSubmitting }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
                setSubmitting(false)
            }

            if (props.user) {
                props.updateUser(values, handleAddUser, handleValidationErrors)
            } else {
                props.createUser(values, handleAddUser, handleValidationErrors)
            }
        }
    })

    const renderEmployees = () => {
        return props.employees.map((employee, index) => {
            let label = employee.legal_name
            if (employee.calling_name) label = `${employee.calling_name}`
            const isUser = props.users.find(user => {
                return user.email === employee.email
            })
            if (!isUser)
                return (
                    <MenuItem key={`emp_${index}`} value={employee.id}>
                        {label}
                    </MenuItem>
                )
        })
    }

    return (
        <Dialog
            open={props.formModal}
            onClose={() => props.setFormModal(!props.formModal)}
            TransitionComponent={TransitionUp}
            fullWidth={true}
        >
            <DialogTitle>
                {props.user ? t('lb_update') : t('lb_new')} {t('lb_user')}
            </DialogTitle>
            <form onSubmit={formik.handleSubmit}>
                <DialogContent>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <FormControl autoFocus fullWidth sx={{ mb: 1 }}>
                                <InputLabel>
                                    <Trans i18nKey='lb_u_employees' />
                                </InputLabel>
                                <Select
                                    id='employee_id'
                                    label={t('lb_u_employees')}
                                    value={formik.values.employee_id}
                                    error={Boolean(formik.errors.employee_id)}
                                    onChange={event => {
                                        const employee = props.employees.find(e => e.id === +event.target.value)
                                        formik.setFieldValue('employee_id', employee.id)
                                        formik.setFieldValue('email', employee.email)
                                        setEmailRequired(!employee.email && true)
                                    }}
                                >
                                    {renderEmployees()}
                                </Select>
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.employee_id}</FormHelperText>
                            </FormControl>
                        </Grid>
                        {emailRequired && (
                            <Grid item xs={12}>
                                <FormControl fullWidth>
                                    <TextField
                                        id='email'
                                        label={t('lb_email')}
                                        error={Boolean(formik.errors.email)}
                                        {...formik.getFieldProps('email')}
                                    />
                                    <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.email}</FormHelperText>
                                </FormControl>
                            </Grid>
                        )}
                        <Grid item xs={12}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <InputLabel>
                                    <Trans i18nKey='lb_u_roles' />
                                </InputLabel>
                                <Select
                                    id='role_id'
                                    label={t('lb_u_roles')}
                                    value={formik.values.role_id}
                                    error={Boolean(formik.errors.role_id)}
                                    onChange={event => formik.setFieldValue('role_id', +event.target.value)}
                                >
                                    {props.roles.map((role, index) => (
                                        <MenuItem key={`r_${index}`} value={role.id}>
                                            {role.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.role_id}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <TextField
                                    id='password'
                                    type='password'
                                    label={t('lb_password')}
                                    error={Boolean(formik.errors.password)}
                                    {...formik.getFieldProps('password')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.password}</FormHelperText>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions>
                    <Button variant='contained' type='submit' disabled={formik.isSubmitting}>
                        {formik.isSubmitting ? <LoadingSm /> : <Trans i18nKey='btn_add_user' />}
                    </Button>
                    <Button variant='outlined' onClick={() => props.setFormModal(!props.formModal)}>
                        <Trans i18nKey='btn_cancel' />
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}

const mapStateToProps = state => ({
    employees: state.employees.data,
    roles: state.users.roles.data,
    users: state.users.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadRoles: () => dispatch(loadRoles()),
    createUser: (payload, successHandler, errorHandler) => dispatch(createUser(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(UserModalForm)
