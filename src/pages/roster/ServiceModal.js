// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle, DialogContent } from '@mui/material'

// ** Source Import
import ServiceForm from 'src/pages/system/services/ServiceForm'
import TransitionUp from 'src/views/pages/transition'

const ServiceModal = ({ serviceModal, setServiceModal }) => {
    return (
        <Dialog
            fullWidth
            open={serviceModal}
            onClose={() => setServiceModal(!serviceModal)}
            TransitionComponent={TransitionUp}
            maxWidth='md'
        >
            <DialogTitle>
                <Trans i18nKey='lb_r_new_service' />
            </DialogTitle>
            <ServiceForm serviceId={0} callback={() => setServiceModal(false)} />
        </Dialog>
    )
}

export default ServiceModal
