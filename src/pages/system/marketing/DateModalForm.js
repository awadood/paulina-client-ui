import { Fragment, useState } from "react"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Form, Row, Input, Label } from "reactstrap"
import Select from "react-select"
import Flatpickr from "react-flatpickr"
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
                <span className="align-middle ms-50">New Date</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>Date Form</ModalHeader>
                <ModalBody>
                    <Form onSubmit={(e) => e.preventDefault()}>
                        <Row>
                            <Label for="marketingDate">Date:</Label>
                            <Input
                                tag={Flatpickr}
                                name="marketingDate"
                                className="form-control"
                                value={marketingDate}
                                onChange={(date) => setMarketingDate(date)}
                                id="marketingDate"
                                placeholder="Project Date"
                            />
                        </Row>
                        <Row>
                            <Label for="dates">Date Type:</Label>
                            <Select
                                id="dates"
                                className="react-select"
                                classNamePrefix="select"
                                defaultValue={importantDates[0]}
                                options={importantDates}
                                isClearable={false}
                            />
                        </Row>
                        <Row>
                            <Label for="date">Description:</Label>
                            <Input type="textarea" name="" id="" placeholder="Write description here" />
                        </Row>
                    </Form>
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
