// ** React Imports
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import { Box, Grid, IconButton, TextField, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import { statuses } from './constants'
import Icon from 'src/@core/components/icon'

const RepeatingContent = styled(Grid)(({ theme }) => ({
    paddingRight: 0,
    display: 'flex',
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    '& .col-title': {
        top: '-1.65rem',
        position: 'absolute'
    },
    [theme.breakpoints.down('md')]: {
        '& .col-title': {
            top: '0',
            position: 'relative'
        }
    }
}))

const InvoiceAction = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    padding: theme.spacing(2, 1),
    borderLeft: `1px solid ${theme.palette.divider}`
}))

const ServiceItem = props => {
    const { booking, onChangePrice, removeItem, cacnelBooking } = { ...props }
    const { t } = useTranslation()
    const MySwal = withReactContent(Swal)

    const handleRemoveItem = () => {
        return MySwal.fire({
            title: t('lb_what_to_do'),
            icon: 'question',
            showCloseButton: true,
            showCancelButton: true,
            cancelButtonText: t('btn_cancel_booking'),
            confirmButtonText: t('btn_charge_later')
        }).then(function (result) {
            if (result.value) {
                removeItem(booking.id, null)
            } else if (result.dismiss === MySwal.DismissReason.cancel) {
                cacnelBooking({ state_code: statuses.CANCELED, id: booking.id })
                removeItem(booking.id, null)
            }
        })
    }

    return (
        <Grid container>
            <RepeatingContent item xs={12}>
                <Grid container sx={{ py: 2, width: '100%', pr: { lg: 0, xs: 4 } }}>
                    <Grid item lg={8} md={6} xs={12} sx={{ px: 4, my: { lg: 0, xs: 4 }, display: 'flex', alignItems: 'center' }}>
                        <Typography className='col-title' sx={{ mb: { md: 2, xs: 0 }, color: 'text.secondary' }}>
                            <Trans i18nKey='lb_item_service' />
                        </Typography>
                        <Typography component='span' sx={{ color: 'text.primary' }}>
                            {booking.service_name}
                        </Typography>
                    </Grid>
                    <Grid item lg={2} md={3} xs={12} sx={{ px: 4, my: { lg: 0, xs: 4 }, display: 'flex', alignItems: 'center' }}>
                        <Typography className='col-title' sx={{ mb: { md: 2, xs: 0 }, color: 'text.secondary' }}>
                            <Trans i18nKey='lb_retail_price' />
                        </Typography>
                        <Typography sx={{ color: 'text.primary' }}>{booking.retail_price}</Typography>
                    </Grid>
                    <Grid item lg={2} md={3} xs={12} sx={{ px: 4, my: { lg: 0, xs: 4 } }}>
                        <Typography className='col-title' sx={{ mb: { md: 2, xs: 0 }, color: 'text.secondary' }}>
                            <Trans i18nKey='lb_price_on_bill' />
                        </Typography>
                        <TextField
                            variant='standard'
                            error={isNaN(booking.final_price)}
                            defaultValue={booking.final_price}
                            onChange={e => onChangePrice(booking.id, +e.target.value)}
                        />
                    </Grid>
                </Grid>
                <InvoiceAction>
                    <IconButton size='small' onClick={handleRemoveItem}>
                        <Icon icon='tabler:x' fontSize='1.25rem' />
                    </IconButton>
                </InvoiceAction>
            </RepeatingContent>
        </Grid>
    )
}

export default ServiceItem
