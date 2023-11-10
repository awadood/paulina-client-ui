// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle } from '@mui/material'

// ** Source Import
import CustomerForm from 'src/pages/customers/CustomerForm'
import Up from 'src/views/pages/transition'

const CustomerModal = ({ formModal, setFormModal, customer, callback }) => {
    const closeModalAndCallback = newCustomer => {
        if (newCustomer) callback(newCustomer)
        setFormModal(false)
    }

    return (
        <Dialog fullWidth open={formModal} onClose={() => setFormModal(!formModal)} TransitionComponent={Up} maxWidth='md'>
            <DialogTitle>
                <Trans i18nKey='lb_new_customer' />
            </DialogTitle>

            <CustomerForm customer={customer} callback={closeModalAndCallback} />
        </Dialog>
    )
}

export default CustomerModal
