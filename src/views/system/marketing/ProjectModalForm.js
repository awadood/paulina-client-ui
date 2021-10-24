import { Fragment, useState } from "react"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, FormGroup, Input } from "reactstrap"
import Flatpickr from "react-flatpickr"
import { AvForm, AvInput } from "availity-reactstrap-validation-safe"
import { Plus } from "react-feather"

const ProjectModalForm = () => {
    const [formModal, setFormModal] = useState(false)
    const [projectDate, setProjectDate] = useState("")

    return (
        <Fragment>
            <Button color="primary" onClick={() => setFormModal(true)}>
                <Plus size={15} />
                <span className="align-middle ml-50">New Project</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>Project Form</ModalHeader>
                <ModalBody>
                    <AvForm onSubmit={(e) => e.preventDefault()}>
                        <FormGroup>
                            <Label for="name">Project Name:</Label>
                            <Input type="text" name="name" id="name" placeholder="Project Name" />
                        </FormGroup>
                        <FormGroup>
                            <Label for="projectDate">Date:</Label>
                            <AvInput
                                tag={Flatpickr}
                                name="projectDate"
                                className="form-control"
                                value={projectDate}
                                onChange={(date) => setProjectDate(date)}
                                id="projectDate"
                                placeholder="Project Date"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="total_expense">Total Expense:</Label>
                            <Input type="text" name="total_expense" id="total_expense" placeholder="Total Expense" />
                        </FormGroup>
                        <FormGroup>
                            <Label for="notes">Notes:</Label>
                            <Input type="textarea" name="notes" id="notes" placeholder="Any Notes" />
                        </FormGroup>
                    </AvForm>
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
export default ProjectModalForm
