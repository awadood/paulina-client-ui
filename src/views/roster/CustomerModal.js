// ** React Imports
import { Trans } from "react-i18next"
import { Modal, ModalBody, ModalHeader } from "reactstrap"

// ** Source Imports
import CustomerForm from "@src/views/customers/CustomerForm"

const CustomerModal = ({ customerModal, setCustomerModal, customerId }) => {
    const afterCreateUpdateEventHandled = () => {
        setCustomerModal(false)
    }

    return (
        <Modal isOpen={customerModal} toggle={() => setCustomerModal(!customerModal)} className="modal-dialog-centered modal-lg">
            <ModalHeader className="bg-transparent" toggle={() => setCustomerModal(!customerModal)}></ModalHeader>
            <ModalBody className="pb-5 px-sm-4 mx-50">
                <h3 className="address-title text-center mb-3">
                    <Trans i18nKey="lb_r_customer_info" />
                </h3>
                <CustomerForm customerId={customerId} callback={afterCreateUpdateEventHandled} />
            </ModalBody>
        </Modal>
    )
}

export default CustomerModal
