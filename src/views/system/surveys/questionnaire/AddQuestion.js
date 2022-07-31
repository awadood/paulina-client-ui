import { Fragment, useState } from "react"
import { Button } from "reactstrap"

import QuestionModalForm from "./QuestionModalForm"

const AddQuestion = (/*props*/) => {
    const [formModal, setFormModal] = useState(false)

    return (
        <Fragment>
            <Button.Ripple color="primary" onClick={(/*e*/) => setFormModal(true)} outline>
                Add Question
            </Button.Ripple>

            <QuestionModalForm formModal={formModal} setFormModal={setFormModal} />
        </Fragment>
    )
}
export default AddQuestion
