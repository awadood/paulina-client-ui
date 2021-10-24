import { Fragment, useState } from "react"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, FormGroup, Input } from "reactstrap"
import Select from "react-select"
import Flatpickr from "react-flatpickr"
import { AvForm, AvInput } from "availity-reactstrap-validation-safe"
import { Plus } from "react-feather"

const importantDates = [
    { value: 1, label: "Import Date 1" },
    { value: 2, label: "Import Date 2" }
]

const DateModalForm = () => {
    const [formModal, setFormModal] = useState(false)
    const [marketingDate, setMarketingDate] = useState("")

    return (
        <Fragment>
            <Button color="primary" onClick={() => setFormModal(true)}>
                <Plus size={15} />
                <span className="align-middle ml-50">New Date</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>Date Form</ModalHeader>
                <ModalBody>
                    <AvForm onSubmit={(e) => e.preventDefault()}>
                        <FormGroup>
                            <Label for="marketingDate">Date:</Label>
                            <AvInput
                                tag={Flatpickr}
                                name="marketingDate"
                                className="form-control"
                                value={marketingDate}
                                onChange={(date) => setMarketingDate(date)}
                                id="marketingDate"
                                placeholder="Project Date"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="dates">Date Type:</Label>
                            <Select
                                id="dates"
                                className="react-select"
                                classNamePrefix="select"
                                defaultValue={importantDates[0]}
                                options={importantDates}
                                isClearable={false}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="date">Description:</Label>
                            <Input type="textarea" name="" id="" placeholder="Write description here" />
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
export default DateModalForm
