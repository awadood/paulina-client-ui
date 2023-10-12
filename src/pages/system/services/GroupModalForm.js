// ** React Imports
import { connect } from 'react-redux'
import toast from 'react-hot-toast'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Trans, useTranslation } from 'react-i18next'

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
import LoadingSm from 'src/views/pages/feedback'
import { createServiceGroup, updateServiceGroup } from 'src/store/app/services'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import TransitionUp from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, serviceGroup, serviceGroups, createServiceGroup, updateServiceGroup, setSearchValue } = props
const GroupModalForm = props => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleUpsertServiceGroup = (/*{ payload, response }*/) => {
        let messageId = 'msg_created'
        if (props.serviceGroup) {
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
        initialValues: props.serviceGroup ? { ...props.serviceGroup } : { name: '' },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm, setSubmitting }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
                setSubmitting(false)
            }

            if (props.serviceGroup) {
                props.updateServiceGroup(values, handleUpsertServiceGroup, handleValidationErrors)
            } else {
                props.createServiceGroup(values, handleUpsertServiceGroup, handleValidationErrors)
            }
        }
    })

    return (
        <Dialog
            open={props.formModal}
            onClose={() => props.setFormModal(!props.formModal)}
            TransitionComponent={TransitionUp}
            fullWidth={true}
        >
            <DialogTitle>
                {props.serviceGroup ? t('lb_update') : t('lb_new')} {t('lb_service_group')}
            </DialogTitle>
            <form onSubmit={formik.handleSubmit}>
                <DialogContent>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <FormControl fullWidth autoFocus>
                                <TextField
                                    id='name'
                                    label={t('lb_title')}
                                    placeholder={t('ph_sg_name')}
                                    error={Boolean(formik.errors.name)}
                                    {...formik.getFieldProps('name')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.name}</FormHelperText>
                            </FormControl>
                        </Grid>
                        {props.serviceGroup && (
                            <Grid item xs={12}>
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
    serviceGroups: state.services.groups.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    createServiceGroup: (payload, successHandler, errorHandler) => dispatch(createServiceGroup(payload, successHandler, errorHandler)),
    updateServiceGroup: (payload, successHandler, errorHandler) => dispatch(updateServiceGroup(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(GroupModalForm)
