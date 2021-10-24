import { Fragment, useState } from "react"
import Select from "react-select"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, FormGroup, Input } from "reactstrap"
import { Plus } from "react-feather"

const documentTypes = [
    { value: "Add New Type", label: "Add New Type" },
    { value: "Type One", label: "Type One" }
]

const onChange = (e) => {
    const reader = new FileReader(),
        files = e.target.files
    reader.readAsDataURL(files[0])
    console.log(reader)
}

const DocumentModalForm = () => {
    const [formModal, setFormModal] = useState(false)

    return (
        <Fragment>
            <Button color="primary" onClick={() => setFormModal(true)}>
                <Plus size={15} />
                <span className="align-middle ml-50">New Document</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>Document Form</ModalHeader>
                <ModalBody>
                    <FormGroup>
                        <Label for="name">Document Name:</Label>
                        <Input type="text" name="name" id="name" placeholder="Document Name" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="date">Upload Document:</Label>
                        <Button.Ripple tag={Label} className="ml-2 mr-75" size="sm" color="primary">
                            Browse
                            <Input type="file" onChange={onChange} hidden accept="image/*" />
                        </Button.Ripple>
                    </FormGroup>
                    <FormGroup>
                        <Label for="documentType">Document Type:</Label>
                        <Select
                            id="documentType"
                            className="react-select"
                            classNamePrefix="select"
                            defaultValue={documentTypes[0]}
                            options={documentTypes}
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
export default DocumentModalForm
