// ** React Imports
import DatePicker from 'react-datepicker'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { useFormik } from 'formik'
import * as yup from 'yup'

// ** MUI Imports
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, FormControl, FormHelperText, Grid } from '@mui/material'

// ** Extensions Imports
import { format } from 'date-fns'

// ** Source Import
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import LoadingSm from 'src/views/pages/feedback'
import { updatePromotionPatch } from 'src/store/app/promotions'
import { DF_DATE } from 'src/utility/formats'
import { MESSAGES } from 'src/utility/validation'
import CustomInput from 'src/views/pages/pickers/CustomInput'
import Up from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

const RenewModalForm = ({ formModal, setFormModal, promotionId }) => {
    const { t } = useTranslation()
    const dispatch = useDispatch()

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: { from_date: '', to_date: '' },
        validationSchema: yup.object().shape({
            from_date: yup.date().required(),
            to_date: yup.date().required()
        }),
        onSubmit: (values, { setErrors, resetForm, setSubmitting }) => {
            const handleRenewPromotion = (/*{ payload, response }*/) => {
                setSubmitting(false)
                setFormModal(!formModal)
                resetForm()
                toast.success(t('msg_updated'))
            }
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
                setSubmitting(false)
            }
            const payload = {
                id: promotionId,
                from_date: format(values.from_date, `${DF_DATE} 00:00:00`, new Date()),
                to_date: format(values.to_date, `${DF_DATE} 23:59:59`, new Date()),
                patch: 'renew'
            }

            dispatch(updatePromotionPatch(payload, handleRenewPromotion, handleValidationErrors))
        }
    })

    const handleOnCloseDialog = () => {
        setFormModal(!formModal)
        formik.resetForm()
    }

    return (
        <Dialog open={formModal} onClose={handleOnCloseDialog} TransitionComponent={Up} fullWidth={true}>
            <form onSubmit={formik.handleSubmit}>
                <DialogTitle>
                    <Trans i18nKey='lb_renew_promotion' />
                </DialogTitle>
                <DialogContent sx={{ minHeight: 350 }}>
                    <DatePickerWrapper>
                        <FormControl fullWidth>
                            <DatePicker
                                selectsRange
                                required
                                id='duration'
                                monthsShown={2}
                                dateFormat=' MMMM d '
                                endDate={formik.values.to_date}
                                selected={formik.values.from_date}
                                startDate={formik.values.from_date}
                                onChange={dates => {
                                    const [start, end] = dates
                                    formik.setFieldValue('from_date', start)
                                    formik.setFieldValue('to_date', end)
                                }}
                                shouldCloseOnSelect={true}
                                popperPlacement='bottom-start'
                                customInput={
                                    <CustomInput
                                        fullWidth
                                        size='small'
                                        error={Boolean(formik.errors?.from_date || formik.errors?.to_date)}
                                        label={t('lb_pr_from_to')}
                                        start={formik.values.from_date}
                                        end={formik.values.to_date}
                                    />
                                }
                            />
                            <FormHelperText>{t('tt_effective_dates_help')}</FormHelperText>
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.from_date}</FormHelperText>
                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.to_date}</FormHelperText>
                        </FormControl>
                    </DatePickerWrapper>
                </DialogContent>

                <DialogActions>
                    <Button variant='contained' type='submit' disabled={formik.isSubmitting}>
                        {formik.isSubmitting ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                    </Button>
                    <Button variant='outlined' onClick={handleOnCloseDialog}>
                        <Trans i18nKey='btn_cancel' />
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}

export default RenewModalForm
