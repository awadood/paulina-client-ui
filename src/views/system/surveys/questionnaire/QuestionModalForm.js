import Select from "react-select"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, FormGroup, Input } from "reactstrap"

const options = [
    { value: "MULTIPLE_CHOICE", label: "Multiple Choice" },
    { value: "SINGLE_CHOICE", label: "Single Choice" },
    { value: "TEXT", label: "Text" }
]

const QuestionModalForm = (props) => {
    const { formModal, setFormModal, question } = props
    return (
        <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered modal-lg">
            <ModalHeader toggle={() => setFormModal(!formModal)}>{question ? "Update" : "New"} Question Form</ModalHeader>
            <ModalBody>
                <FormGroup>
                    <Label for="question">Question:</Label>
                    <Input type="text" id="question" placeholder="e.g. How much are you satisfied?" />
                    <Label className="text-dark">Ask simple and to-the-point question for best results</Label>
                </FormGroup>
                <FormGroup>
                    <Label for="name">Type:</Label>
                    <Select
                        id="question_type"
                        className="react-select"
                        classNamePrefix="select"
                        defaultValue={options[0]}
                        options={options}
                        isClearable={false}
                    />
                </FormGroup>

                <h4 className="mt-2">Choices</h4>
                <Label className="text-primary mb-2">
                    Give choices that give you the most insight into your question. Max 4 choices allowed.
                </Label>

                <FormGroup>
                    <Label for="choice1">Choice 1:</Label>
                    <Input type="text" id="choice1" placeholder="" />
                </FormGroup>
                <FormGroup>
                    <Label for="choice2">Choice 2:</Label>
                    <Input type="text" id="choice2" placeholder="" />
                </FormGroup>
                <FormGroup>
                    <Label for="choice3">Choice 3:</Label>
                    <Input type="text" id="choice3" placeholder="" />
                </FormGroup>
                <FormGroup>
                    <Label for="choice4">Choice 4:</Label>
                    <Input type="text" id="choice4" placeholder="" />
                </FormGroup>
            </ModalBody>
            <ModalFooter>
                <Button color="primary" onClick={() => setFormModal(!formModal)}>
                    Add Question
                </Button>
            </ModalFooter>
        </Modal>
    )
}
export default QuestionModalForm
