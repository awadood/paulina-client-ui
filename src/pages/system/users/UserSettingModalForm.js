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
import { USER_STATUSES } from './constants'
import LoadingSm from 'src/views/pages/progress'
import { loadEmployees } from 'src/store/app/employees'
import { loadRoles, updateUser } from 'src/store/app/users'
import { MESSAGES } from 'src/utility/validation'
import TransitionUp from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, user, users, updateUser, setSearchValue } = props
const UserSettingModalForm = props => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleSaveChanges = ({ payload, response }) => {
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
        initialValues: {
            id: props.user?.id || '',
            user_status_code: props.user?.user_status_code || '',
            role_id: props.user?.role_id || '',
            password: props.user?.password || ''
        },
        validationSchema: yup.object().shape({
            user_status_code: yup.string().required(),
            role_id: yup.number().required(),
            password: yup.string().nullable()
        }),
        onSubmit: (values, { setErrors, resetForm }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            props.updateUser(values, handleSaveChanges, handleValidationErrors)
        }
    })

    useEffect(() => {
        props.loadEmployees()
    }, [])

    return (
        <Dialog
            open={props.formModal}
            onClose={() => props.setFormModal(!props.formModal)}
            TransitionComponent={TransitionUp}
            fullWidth={true}
        >
            <DialogTitle>{t('lb_user_settings')}</DialogTitle>

            <form onSubmit={formik.handleSubmit}>
                <DialogContent>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <FormControl fullWidth sx={{ mb: 1 }}>
                                <TextField disabled label={t('lb_name')} defaultValue={props.user?.name} />
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl autoFocus fullWidth>
                                <InputLabel>
                                    <Trans i18nKey='lb_u_change_status' />
                                </InputLabel>
                                <Select
                                    id='user_status_code'
                                    label={t('lb_u_change_status')}
                                    value={formik.values.user_status_code}
                                    error={Boolean(formik.errors.user_status_code)}
                                    onChange={event => formik.setFieldValue('user_status_code', event.target.value)}
                                >
                                    {USER_STATUSES.map((status, index) => (
                                        <MenuItem key={`status_${index}`} value={status}>
                                            {t(`lb_us_${status.toLowerCase()}`)}
                                        </MenuItem>
                                    ))}
                                </Select>
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.user_status_code}</FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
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
                                    label={t('lb_u_reset_password')}
                                    error={Boolean(formik.errors.password)}
                                    {...formik.getFieldProps('password')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.password}</FormHelperText>
                                <FormHelperText>{t('ph_u_reset_password')}</FormHelperText>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions>
                    <Button variant='contained' type='submit' disabled={formik.isSubmitting}>
                        {formik.isSubmitting ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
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
    loadEmployees: () => dispatch(loadEmployees()),
    loadRoles: () => dispatch(loadRoles()),
    updateUser: (payload, successHandler, errorHandler) => dispatch(updateUser(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(UserSettingModalForm)
