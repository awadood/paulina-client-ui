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
import { createDocumentType, updateDocumentType } from 'src/store/app/document-types'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import TransitionUp from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

//{ formModal, setFormModal, createToast, documentType, documentTypes, createDocumentType, updateDocumentType, setSearchValue } = props
const DocumentTypeModalForm = props => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleUpsertDocumentType = (/*{ payload, response }*/) => {
        let messageId = 'msg_created'
        if (props.documentType) {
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
        initialValues: props.documentType ? { ...props.documentType } : { title: '' },

        validationSchema: yup.object().shape({
            title: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm, setSubmitting }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
                setSubmitting(false)
            }

            if (props.documentType) {
                props.updateDocumentType(values, handleUpsertDocumentType, handleValidationErrors)
            } else {
                props.createDocumentType(values, handleUpsertDocumentType, handleValidationErrors)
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
                {props.documentType ? t('lb_update') : t('lb_new')} {t('lb_doc_type')}
            </DialogTitle>
            <form onSubmit={formik.handleSubmit}>
                <DialogContent>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <FormControl fullWidth autoFocus>
                                <TextField
                                    id='title'
                                    label={t('lb_title')}
                                    placeholder={t('ph_doc_type_title')}
                                    error={Boolean(formik.errors.title)}
                                    {...formik.getFieldProps('title')}
                                />
                                <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.title}</FormHelperText>
                            </FormControl>
                        </Grid>
                        {props.documentType && (
                            <Grid item xs={12}>
                                <FormControl fullWidth sx={{ mb: 1 }}>
                                    <InputLabel>
                                        <Trans i18nKey='lb_doc_type_active' />
                                    </InputLabel>
                                    <Select
                                        id='active'
                                        label={t('lb_doc_type_active')}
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
    documentTypes: state.documentTypes,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    createDocumentType: (payload, successHandler, errorHandler) => dispatch(createDocumentType(payload, successHandler, errorHandler)),
    updateDocumentType: (payload, successHandler, errorHandler) => dispatch(updateDocumentType(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(DocumentTypeModalForm)
