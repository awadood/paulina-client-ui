// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle, DialogContent } from '@mui/material'

// ** Source Import
import ServiceForm from 'src/pages/system/services/ServiceForm'
import TransitionUp from 'src/views/pages/transition'

const ServiceModal = ({ serviceModal, setServiceModal }) => {
    return (
        <Dialog open={serviceModal} onClose={() => setServiceModal(!serviceModal)} TransitionComponent={TransitionUp} fullWidth={true}>
            <DialogTitle>
                <Trans i18nKey='lb_r_new_service' />
            </DialogTitle>
            <DialogContent>
                <ServiceForm serviceId={0} callback={() => setServiceModal(false)} />
            </DialogContent>
        </Dialog>
    )
}

export default ServiceModal
