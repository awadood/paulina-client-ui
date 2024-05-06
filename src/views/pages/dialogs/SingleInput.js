// ** React Imports
import { useFormik } from 'formik'
import { useState, useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import * as yup from 'yup'

// ** MUI Imports
import { Box, Button, Dialog, DialogActions, DialogContent, FormHelperText, Grid, TextField, Typography } from '@mui/material'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import Up from 'src/views/pages/transition'
import CustomCloseButton from 'src/views/pages/misc/CloseButton'

yup.setLocale(MESSAGES)

const SingleInputDialog = props => {
    // ** State
    const { titleKey, subtitleKey, inputLabelKey, inputPlaceholderKey, submitButtonLabel, formModal, setFormModal, handleSubmit } = props
    const [formikInitialValues, setFormikInitialValues] = useState({ input: '' })
    const { t } = useTranslation()

    const formik = useFormik({
        enableReinitialize: true,
        validateOnChange: false,
        initialValues: { ...formikInitialValues },

        validationSchema: yup.object().shape({
            input: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),

        onSubmit: (values, { setErrors, setSubmitting }) => handleSubmit(values.input, setSubmitting, setErrors)
    })

    useEffect(() => {
        setFormikInitialValues({ input: '' })
    }, [])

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
                            <Trans i18nKey={titleKey} />
                        </Typography>
                        <Typography sx={{ color: 'text.secondary' }}>
                            <Trans i18nKey={subtitleKey} />
                        </Typography>
                    </Box>
                    <Grid container spacing={6}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                value={formik.values.input}
                                placeholder={t(inputPlaceholderKey)}
                                label={t(inputLabelKey)}
                                error={Boolean(formik.errors?.input)}
                                {...formik.getFieldProps('input')}
                            />
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.input}</FormHelperText>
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
                        <Trans i18nKey={submitButtonLabel || 'btn_save'} />
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}

export default SingleInputDialog
