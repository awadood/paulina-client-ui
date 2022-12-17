// ** React Imports
import { Trans } from "react-i18next"
import { Modal, ModalBody, ModalHeader } from "reactstrap"

// ** Source Imports
import BillForm from "./BillForm"

const BillModal = (props) => {
    const { billModal, setBillModal } = { ...props }

    return (
        <Modal isOpen={billModal} toggle={() => setBillModal(!billModal)} className="modal-dialog-centered modal-fullscreen">
            <ModalHeader className="bg-transparent" toggle={() => setBillModal(!billModal)}>
                <span className="h3 address-title text-center m-1">
                    <Trans i18nKey="Billing Information" />
                </span>
            </ModalHeader>
            <ModalBody className="pb-5 px-sm-4 mx-50">
                <BillForm {...props} />
            </ModalBody>
        </Modal>
    )
}

export default BillModal
