// ** React Imports
import { Fragment, useEffect, useState } from "react"

// ** Third Party Components
import { Copy } from "react-feather"
import { Button, Col, Row, UncontrolledTooltip } from "reactstrap"
import { useDispatch } from "react-redux"

import { serviceFetchProjects } from "@src/service/marketing.service"
import { useHistory } from "react-router-dom"

const QuestionnaireCollapseItem = (data) => {
    const history = useHistory()
    const dispatch = useDispatch()
    useEffect(() => {
        serviceFetchProjects(dispatch)
    }, [])

    const openQuestionnaireForm = () => {
        history.push("/system/questionnaires/1")
    }

    const renderResponses = () => {
        history.push("/system/questionnaires/1/responses")
    }

    const deleteQuestionnaire = (e) => {
        e.preventDefault()
    }

    return (
        <Fragment>
            <h6>Share Url</h6>
            <a target="_blank" href="https://paulina.care/1/1/slug-is-here">
                https://paulina.care/1/1/slug-is-here
            </a>
            <Copy size={15} className="ml-2 mr-25" />
            <span>Copy Link</span>

            <Row>
                <Col className="d-flex mt-2">
                    <Button.Ripple color="flat-secondary" className="text-nowrap px-1" onClick={() => openQuestionnaireForm()}>
                        <span>Modify</span>
                    </Button.Ripple>
                    <Button.Ripple color="flat-secondary" className="text-nowrap px-1" onClick={renderResponses}>
                        <span>View Responses</span>
                    </Button.Ripple>
                    <Button.Ripple
                        id={`q_${data.questionnaire_id}`}
                        color="flat-danger"
                        className="text-nowrap px-1"
                        onClick={deleteQuestionnaire}
                    >
                        <span>Delete</span>
                    </Button.Ripple>
                    <UncontrolledTooltip placement="top" target={`q_${data.questionnaire_id}`}>
                        All the responses data of this form will be lost.
                    </UncontrolledTooltip>
                </Col>
            </Row>
        </Fragment>
    )
}

export default QuestionnaireCollapseItem
