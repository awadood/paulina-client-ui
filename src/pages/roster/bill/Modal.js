// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle, DialogContent, IconButton, Typography } from '@mui/material'

// ** Source Import
import BillPreview from './Preview'
import Icon from 'src/@core/components/icon'
import Up from 'src/views/pages/transition'

const EventModal = props => {
    // ** States
    const { formModal, setFormModal, billId, customerName, customerContact } = { ...props }

    return (
        <Dialog fullScreen open={formModal} onClose={() => setFormModal(false)} TransitionComponent={Up}>
            <DialogTitle>
                <Typography variant='h5' component='span'>
                    <Trans i18nKey='lb_bill_header' values={{ customerName, customerContact }} />
                </Typography>
                <IconButton
                    aria-label='close'
                    onClick={() => setFormModal(false)}
                    sx={{ top: 8, right: 10, position: 'absolute', color: 'grey.500' }}
                >
                    <Icon icon='tabler:x' />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                <BillPreview billId={billId} customerName={customerName} customerContact={customerContact} />
            </DialogContent>
        </Dialog>
    )
}

export default EventModal
