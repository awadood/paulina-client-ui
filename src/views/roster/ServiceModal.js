// ** React Imports
import { Trans } from "react-i18next"
import { Modal, ModalBody, ModalHeader } from "reactstrap"

// ** Source Imports
import ServiceForm from "@src/views/system/services/ServiceForm"

const ServiceModal = ({ serviceModal, setServiceModal }) => {
    const afterCreateUpdateEventHandled = () => {
        setServiceModal(false)
    }

    return (
        <Modal isOpen={serviceModal} toggle={() => setServiceModal(!serviceModal)} className="modal-dialog-centered modal-lg">
            <ModalHeader className="bg-transparent" toggle={() => setServiceModal(!serviceModal)}></ModalHeader>
            <ModalBody className="pb-5 px-sm-4 mx-50">
                <h3 className="address-title text-center mb-3">
                    <Trans i18nKey="lb_r_new_service" />
                </h3>
                <ServiceForm serviceId={0} callback={afterCreateUpdateEventHandled} />
            </ModalBody>
        </Modal>
    )
}

export default ServiceModal
