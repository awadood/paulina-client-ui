// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle } from '@mui/material'

// ** Source Import
import CustomerForm from 'src/pages/customers/CustomerForm'
import TransitionUp from 'src/views/pages/transition'

const CustomerModal = ({ customerModal, setCustomerModal, customer, callback }) => {
    return (
        <Dialog fullWidth open={customerModal} onClose={() => setCustomerModal(!customerModal)} TransitionComponent={TransitionUp}>
            <DialogTitle>
                <Trans i18nKey='lb_update_customer' />
            </DialogTitle>
            <CustomerForm customer={customer} callback={callback} />
        </Dialog>
    )
}

export default CustomerModal
