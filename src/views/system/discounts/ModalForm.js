import { Fragment, useState } from "react"
import Select from "react-select"
import { Button, CustomInput, Modal, ModalHeader, ModalBody, ModalFooter, Label, FormGroup, Input } from "reactstrap"
import { Plus } from "react-feather"

import { selectThemeColors } from "@utils"

const options = [
    { value: true, label: "Enable" },
    { value: false, label: "Disable" }
]
const ModalForm = () => {
    const [formModal, setFormModal] = useState(false)

    return (
        <Fragment>
            <Button className="ml-2" color="primary" onClick={() => setFormModal(true)}>
                <Plus size={15} />
                <span className="align-middle ml-50">New Discount</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>New Discount Form</ModalHeader>
                <ModalBody>
                    <FormGroup>
                        <Label for="name">Title:</Label>
                        <Input type="name" id="name" placeholder="Title" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="description">Description:</Label>
                        <Input type="textarea" name="description" id="description" rows="3" placeholder="Description" />
                    </FormGroup>
                    <FormGroup>
                        <Label for="active">Status:</Label>
                        <Select
                            id="active"
                            theme={selectThemeColors}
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
                    </Button>{" "}
                </ModalFooter>
            </Modal>
        </Fragment>
    )
}
export default ModalForm
