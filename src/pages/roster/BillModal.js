// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle, DialogContent, IconButton, Typography } from '@mui/material'

// ** Source Import
import BillForm from './BillForm'
import Icon from 'src/@core/components/icon'
import TransitionUp from 'src/views/pages/transition'

// ** Source Imports

const BillModal = props => {
    const { billModal, setBillModal } = { ...props }

    return (
        <Dialog fullScreen open={billModal} onClose={() => setBillModal(false)} TransitionComponent={TransitionUp} fullWidth={true}>
            <DialogTitle>
                <Typography variant='h6' component='span'>
                    <Trans i18nKey='lb_billing_info' />
                </Typography>
                <IconButton
                    aria-label='close'
                    onClick={() => setBillModal(false)}
                    sx={{ top: 8, right: 10, position: 'absolute', color: 'grey.500' }}
                >
                    <Icon icon='tabler:x' />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                <BillForm {...props} />
            </DialogContent>
        </Dialog>
    )
}

export default BillModal
