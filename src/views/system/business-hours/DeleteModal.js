import React, { useState } from "react"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap"
import Spinner from "reactstrap/lib/Spinner"

export default function DeleteModal({ deleteModal, setDeleteModal, row, deleteSchedule }) {
    const [isLoading, setIsLoading] = useState(false)
    const yesButtonClickHandler = () => {
        setIsLoading(true)
        const callback = (success) => {
            setIsLoading(false)
            if (success) {
                setDeleteModal(success)
            }
        }
        deleteSchedule(row.id, callback)
    }
    return (
        <Modal isOpen={deleteModal} toggle={() => (isLoading ? null : setDeleteModal(!deleteModal))} className="modal-dialog-centered">
            <ModalHeader toggle={() => (isLoading ? null : setDeleteModal(!deleteModal))}>Delete Schedule</ModalHeader>
            <ModalBody>
                <p>Are you sure?</p>
            </ModalBody>
            <ModalFooter>
                <Button color="secondary" onClick={() => setDeleteModal(!deleteModal)} disabled={isLoading}>
                    No
                </Button>
                <Button color="danger" onClick={yesButtonClickHandler}>
                    {isLoading && <Spinner size="sm" color="white" />} Yes
                </Button>
            </ModalFooter>
        </Modal>
    )
}
