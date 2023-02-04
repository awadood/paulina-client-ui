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
import LoadingSm from 'src/views/pages/progress'
import { createExpense, updateExpense } from 'src/store/app/expenses'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import TransitionUp from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, expense, expenses, createExpense, updateExpense, setSearchValue } = props
const ExpenseModalForm = props => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleCreateOrUpdateExpense = (/*{ payload, response }*/) => {
        let messageId = 'msg_created'
        if (props.expense) {
            messageId = 'msg_updated'
        }
        toast.success(t(messageId))
        props.setFormModal(!props.formModal)
        props.setSearchValue('')
        formik.setSubmitting(false)
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.expense ? { ...props.expense } : { name: "", description: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            description: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, {setErrors, resetForm, setSubmitting}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
                setSubmitting(false)
            }

            if (props.expense) {
                props.updateExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            } else {
                props.createExpense(values, handleCreateOrUpdateExpense, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    return (
        <Dialog
            open={props.formModal}
            onClose={() => props.setFormModal(!props.formModal)}
            TransitionComponent={TransitionUp}
            fullWidth={true}
        >
            <DialogTitle>
                {props.expense ? t('lb_update') : t('lb_new')} {t('lb_expense')}
            </DialogTitle>
            <form onSubmit={formik.handleSubmit}>
                <DialogContent>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <FormControl fullWidth autoFocus>
                                <TextField
                                    id='name'
                                    label={t('lb_title')}
                                    placeholder={t('ph_e_name')}
                                    error={Boolean(formik.errors?.name)}
                                    {...formik.getFieldProps('name')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.name}</FormHelperText>
                            </FormControl>
                        </Grid>
                        {props.expense && (
                            <Grid item xs={12}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_e_active' />
                                    </InputLabel>
                                    <Select
                                        id='active'
                                        label={t('lb_e_active')}
                                        value={formik.values.active ?? false}
                                        onChange={event => formik.setFieldValue('active', event.target.value)}
                                    >
                                        <MenuItem value={true}>{t('lb_active_continued')}</MenuItem>
                                        <MenuItem value={false}>{t('lb_active_discontinued')}</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                        )}
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <TextField
                                    multiline
                                    rows={2}
                                    id='description'
                                    label={t('lb_e_description')}
                                    placeholder={t('ph_e_description')}
                                    error={Boolean(formik.errors?.description)}
                                    {...formik.getFieldProps('description')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.description}</FormHelperText>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions>
                    <Button variant='contained' type='submit' disabled={formik.isSubmitting}>
                        {formik.isSubmitting ? <LoadingSm color='inherit' size='1.5rem' /> : <Trans i18nKey='btn_save' />}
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
    expenses: state.expenses,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    createExpense: (payload, successHandler, errorHandler) => dispatch(createExpense(payload, successHandler, errorHandler)),
    updateExpense: (payload, successHandler, errorHandler) => dispatch(updateExpense(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(ExpenseModalForm)
