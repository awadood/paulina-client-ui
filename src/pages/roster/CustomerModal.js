// ** React Imports
import { Trans } from 'react-i18next'

// ** MUI Imports
import { Dialog, DialogTitle, DialogContent } from '@mui/material'

// ** Source Import
import CustomerForm from 'src/pages/customers/CustomerForm'
import TransitionUp from 'src/views/pages/transition'

const CustomerModal = ({ customerModal, setCustomerModal, customer, callback }) => {
    return (
        <Dialog open={customerModal} onClose={() => setCustomerModal(!customerModal)} TransitionComponent={TransitionUp} fullWidth={true}>
            <DialogTitle>
                <Trans i18nKey='lb_update_customer' />
            </DialogTitle>
            <DialogContent>
                <CustomerForm customer={customer} callback={callback} />
            </DialogContent>
        </Dialog>
    )
}

export default CustomerModal
