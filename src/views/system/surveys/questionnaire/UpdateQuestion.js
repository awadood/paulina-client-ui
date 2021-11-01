import { Fragment, useState } from "react"
import { Button } from "reactstrap"

import QuestionModalForm from "./QuestionModalForm"

const UpdateQuestion = (props) => {
    const [formModal, setFormModal] = useState(false)

    return (
        <Fragment>
            <Button.Ripple color="success" onClick={(e) => setFormModal(true)} outline>
                Update
            </Button.Ripple>

            <QuestionModalForm formModal={formModal} setFormModal={setFormModal} question={props.question} />
        </Fragment>
    )
}
export default UpdateQuestion
