import { Fragment, useState } from "react"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, Row, Input } from "reactstrap"
import { Plus } from "react-feather"
import Flatpickr from "react-flatpickr"

const SummaryModalForm = () => {
    const [formModal, setFormModal] = useState(false)
    const [summaryDate, setSummaryDate] = useState(new Date())

    return (
        <Fragment>
            <Button color="primary" onClick={() => setFormModal(true)} outline>
                <Plus size={15} />
                <span className="align-middle ms-50">Add Survey Summary</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered modal-lg">
                <ModalHeader toggle={() => setFormModal(!formModal)}>Survey Summary Form</ModalHeader>
                <ModalBody>
                    <Row>
                        <Label for="summary_date">Summary Date</Label>
                        <Flatpickr className="form-control" value={summaryDate} onChange={(date) => setSummaryDate(date)} id="summary_date" />
                    </Row>
                    <Row>
                        <Label for="summary">Summary</Label>
                        <Input type="textarea" name="summary" id="summary" rows="3" placeholder="Write your summary of the survey" />
                    </Row>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={() => setFormModal(!formModal)}>
                        Save
                    </Button>
                </ModalFooter>
            </Modal>
        </Fragment>
    )
}
export default SummaryModalForm
