// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle } from '@mui/material'

// ** Source Import
import ServiceForm from 'src/pages/system/services/ServiceForm'
import Up from 'src/views/pages/transition'

const ServiceModal = ({ formModal, setFormModal, service, callback }) => {
    const closeModalAndCallback = newService => {
        if (newService) callback(newService)
        setFormModal(false)
    }

    return (
        <Dialog fullWidth open={formModal} onClose={() => setFormModal(!formModal)} TransitionComponent={Up} maxWidth='md'>
            <DialogTitle>
                <Trans i18nKey='lb_r_new_service' />
            </DialogTitle>

            <ServiceForm service={service} callback={closeModalAndCallback} />
        </Dialog>
    )
}

export default ServiceModal
