// ** React Imports
import { useFormik } from 'formik'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import * as yup from 'yup'

// ** MUI Imports
import { Box, Button, Dialog, DialogActions, DialogContent, FormHelperText, Grid, TextField, Typography } from '@mui/material'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import { cancelBill } from 'src/store/app/agenda'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import Up from 'src/views/pages/transition'
import CustomCloseButton from 'src/views/pages/misc/CloseButton'

yup.setLocale(MESSAGES)

const BillCancel = ({ bill, formModal, setFormModal }) => {
    // ** State
    const [formikInitialValues, setFormikInitialValues] = useState({ reason: '' })
    const { t } = useTranslation()
    const dispatch = useDispatch()

    const formik = useFormik({
        enableReinitialize: true,
        validateOnChange: false,
        initialValues: { ...formikInitialValues },

        validationSchema: yup.object().shape({
            reason: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, setSubmitting }) => {
            const handleSubmittedForm = ({ response }) => {
                if (response) toast.success(t(`Bill has been successfully canceled`))
                setFormModal(false)
                setSubmitting(false)
            }
            const handleValidationErrors = ({ payload, error }) => error.status === 422 && setErrors(error.data.errors)

            dispatch(cancelBill({ ...values, id: bill['id'] }, handleSubmittedForm, handleValidationErrors))
        }
    })

    useEffect(() => {
        setFormikInitialValues({ reason: 'There is no reason' })
    }, [])

    if (!bill) return null

    return (
        <Dialog
            fullWidth
            open={formModal}
            scroll='body'
            onClose={() => setFormModal(false)}
            TransitionComponent={Up}
            sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
        >
            <form onSubmit={formik.handleSubmit}>
                <DialogContent
                    sx={{
                        pb: theme => `${theme.spacing(8)} !important`,
                        px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
                        pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
                    }}
                >
                    <CustomCloseButton onClick={() => setFormModal(false)}>
                        <Icon icon='tabler:x' fontSize='1.25rem' />
                    </CustomCloseButton>
                    <Box sx={{ mb: 8, textAlign: 'center' }}>
                        <Typography variant='h3' sx={{ mb: 3 }}>
                            <Trans i18nKey='lb_cancel_bill' />
                        </Typography>
                        <Typography sx={{ color: 'text.secondary' }}>
                            <Trans i18nKey='lb_cancel_bill_desc' />
                        </Typography>
                    </Box>
                    <Grid container spacing={6}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                value={formik.values.reason}
                                placeholder={t('ph_cancel_reason')}
                                label={t('lb_cancel_reason')}
                                error={Boolean(formik.errors?.reason)}
                                {...formik.getFieldProps('reason')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.reason}</FormHelperText>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions
                    sx={{
                        justifyContent: 'center',
                        px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
                        pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
                    }}
                >
                    <Button variant='contained' type='submit'>
                        <Trans i18nKey='btn_save' />
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}

export default BillCancel
