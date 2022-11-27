// ** React Imports
import { Trans } from "react-i18next"
import { Modal, ModalBody, ModalHeader } from "reactstrap"

// ** Source Imports
import BillForm from "./BillForm"

const BillModal = (props) => {
    const { billModal, setBillModal, customerId, agendaDate } = { ...props }
    const afterCreateUpdateEventHandled = () => {
        setBillModal(false)
    }

    return (
        <Modal isOpen={billModal} toggle={() => setBillModal(!billModal)} className="modal-dialog-centered modal-fullscreen">
            <ModalHeader className="bg-transparent" toggle={() => setBillModal(!billModal)}>
                <span className="h3 address-title text-center m-1">
                    <Trans i18nKey="Billing Information" />
                </span>
            </ModalHeader>
            <ModalBody className="pb-5 px-sm-4 mx-50">
                <BillForm discountId={0} callback={afterCreateUpdateEventHandled} {...props} />
            </ModalBody>
        </Modal>
    )
}

export default BillModal
