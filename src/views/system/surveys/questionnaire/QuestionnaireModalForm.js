import { Fragment, useState } from "react"
import Select from "react-select"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, FormGroup, Input } from "reactstrap"
import { Plus } from "react-feather"

const options = [
    { value: "Enabled", label: "Enable" },
    { value: "Disabled", label: "Disable" }
]
const QuestionnaireModalForm = () => {
    const [formModal, setFormModal] = useState(false)

    return (
        <Fragment>
            <Button color="primary" onClick={() => setFormModal(true)} outline>
                <Plus size={15} />
                <span className="align-middle ml-50">New Survey Form</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>New Survey Form</ModalHeader>
                <ModalBody>
                    <FormGroup>
                        <Label for="name">Title:</Label>
                        <Input type="name" id="name" placeholder="Title" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="active">Status:</Label>
                        <Select
                            id="active"
                            className="react-select"
                            classNamePrefix="select"
                            defaultValue={options[0]}
                            options={options}
                            isClearable={false}
                        />
                    </FormGroup>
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
