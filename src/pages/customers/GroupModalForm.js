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
import { createCustomerGroup, updateCustomerGroup } from 'src/store/app/customers'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import TransitionUp from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, customerGroup, customerGroups, createCustomerGroup, updateCustomerGroup, setSearchValue } = props
const GroupModalForm = props => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleUpsertCustomerGroup = (/*{ payload, response }*/) => {
        let messageId = 'msg_created'
        if (props.customerGroup) {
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
        initialValues: props.customerGroup ? { ...props.customerGroup } : { name: '' },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm, setSubmitting }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
                setSubmitting(false)
            }

            if (props.customerGroup) {
                props.updateCustomerGroup(values, handleUpsertCustomerGroup, handleValidationErrors)
            } else {
                props.createCustomerGroup(values, handleUpsertCustomerGroup, handleValidationErrors)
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
                {props.customerGroup ? t('lb_update') : t('lb_new')} {t('lb_customer_group')}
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
                        {props.customerGroup && (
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
    customerGroups: state.customers.groups.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    createCustomerGroup: (payload, successHandler, errorHandler) => dispatch(createCustomerGroup(payload, successHandler, errorHandler)),
    updateCustomerGroup: (payload, successHandler, errorHandler) => dispatch(updateCustomerGroup(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(GroupModalForm)
