import { Fragment, useState } from "react"
import { Button } from "reactstrap"

import QuestionModalForm from "./QuestionModalForm"

const AddQuestion = (/*props*/) => {
    const [formModal, setFormModal] = useState(false)

    return (
        <Fragment>
            <Button color="primary" onClick={(/*e*/) => setFormModal(true)} outline>
                Add Question
            </Button>

            <QuestionModalForm formModal={formModal} setFormModal={setFormModal} />
        </Fragment>
    )
}
export default AddQuestion
