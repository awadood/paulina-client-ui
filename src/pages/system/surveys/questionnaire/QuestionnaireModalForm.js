import { Fragment, useState } from "react"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, Row, Input } from "reactstrap"
import { Plus } from "react-feather"

const QuestionnaireModalForm = () => {
    const [formModal, setFormModal] = useState(false)

    return (
        <Fragment>
            <Button color="primary" onClick={() => setFormModal(true)} outline>
                <Plus size={15} />
                <span className="align-middle ms-50">New Questionnaire</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>New Questionnaire</ModalHeader>
                <ModalBody>
                    <Row>
                        <Label for="name">Title:</Label>
                        <Input type="text" id="name" placeholder="e.g. Rate our staff expertise" />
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
export default QuestionnaireModalForm
