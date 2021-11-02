import Select from "react-select"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, FormGroup, Input } from "reactstrap"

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
                <FormGroup>
                    <Label for="type">Type</Label>
                    <Select
                        id="type"
                        className="react-select"
                        classNamePrefix="select"
                        defaultValue={detailTypes[0]}
                        options={detailTypes}
                        isClearable={false}
                    />
                </FormGroup>
                <FormGroup>
                    <Label for="description">Description</Label>
                    <Input type="text" name="description" id="description" rows="3" placeholder="Description" />
                </FormGroup>
                <FormGroup>
                    <Label for="action_plan">Action Plan</Label>
                    <Input type="textarea" name="action_plan" id="action_plan" rows="3" placeholder="Write your action plan if any" />
                </FormGroup>
                <FormGroup>
                    <Label for="action_plan_status">Action Plan Status</Label>
                    <Select
                        id="action_plan_status"
                        className="react-select"
                        classNamePrefix="select"
                        defaultValue={actionStatuses[1]}
                        options={actionStatuses}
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
    )
}
export default DetailModalForm
