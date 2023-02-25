import Select from "react-select"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, Row, Input } from "reactstrap"

const detailTypes = [
    { value: "COMPLAINT", label: "Complaint" },
    { value: "SUGGESTION", label: "Suggestion" },
    { value: "POSITIVE_COMMENT", label: "Positive Comment" }
]

const actionStatuses = [
    { value: "ATTENDED", label: "Attended" },
    { value: "UNATTENDED", label: "Unattended" }
]

const DetailModalForm = (props) => {
    const { formModal, setFormModal } = props

    return (
        <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered modal-lg">
            <ModalHeader toggle={() => setFormModal(!formModal)}>Summary Detail Form</ModalHeader>
            <ModalBody>
                <Row>
                    <Label for="type">Type</Label>
                    <Select
                        id="type"
                        className="react-select"
                        classNamePrefix="select"
                        defaultValue={detailTypes[0]}
                        options={detailTypes}
                        isClearable={false}
                    />
                </Row>
                <Row>
                    <Label for="description">Description</Label>
                    <Input type="text" name="description" id="description" rows="3" placeholder="Description" />
                </Row>
                <Row>
                    <Label for="action_plan">Action Plan</Label>
                    <Input type="textarea" name="action_plan" id="action_plan" rows="3" placeholder="Write your action plan if any" />
                </Row>
                <Row>
                    <Label for="action_plan_status">Action Plan Status</Label>
                    <Select
                        id="action_plan_status"
                        className="react-select"
                        classNamePrefix="select"
                        defaultValue={actionStatuses[1]}
                        options={actionStatuses}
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
    )
}
export default DetailModalForm
