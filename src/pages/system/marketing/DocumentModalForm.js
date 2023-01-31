import { Fragment, useState } from "react"
import Select from "react-select"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, Row, Input } from "reactstrap"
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
                <span className="align-middle ms-50">New Document</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>Document Form</ModalHeader>
                <ModalBody>
                    <Row>
                        <Label for="name">Document Name:</Label>
                        <Input type="text" name="name" id="name" placeholder="Document Name" />
                    </Row>
                    <Row>
                        <Label for="date">Upload Document:</Label>
                        <Button tag={Label} className="ms-2 me-75" size="sm" color="primary">
                            Browse
                            <Input type="file" onChange={onChange} hidden accept="image/*" />
                        </Button>
                    </Row>
                    <Row>
                        <Label for="documentType">Document Type:</Label>
                        <Select
                            id="documentType"
                            className="react-select"
                            classNamePrefix="select"
                            defaultValue={documentTypes[0]}
                            options={documentTypes}
                            isClearable={false}
                        />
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
export default DocumentModalForm
