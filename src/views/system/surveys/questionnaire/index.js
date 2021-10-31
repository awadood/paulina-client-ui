import { Fragment } from "react"
import { Link } from "react-router-dom"
import { Card, Col, Row } from "reactstrap"
import { Edit, Edit2, Edit3 } from "react-feather"

import AppCollapse from "@components/app-collapse"

import QuestionnaireCollapseItem from "./QuestionnaireCollapseItem"
import QuestionnaireModalForm from "./QuestionnaireModalForm"

const data = [
    {
        title: <h4 className="text-dark">Rate your salon experience</h4>,
        content: <QuestionnaireCollapseItem data={{ questionnaire_id: 1 }} />
    },
    {
        title: <h4 className="text-darkk">Rate your spa experience</h4>,
        content: <QuestionnaireCollapseItem data={[{ questionnaire_id: 2 }]} />
    },
    {
        title: <h4 className="text-darkk">Rate our products</h4>,
        content: <QuestionnaireCollapseItem data={[{ questionnaire_id: 3 }]} />
    }
]

const openCollapse = () => {
    const accordions = []
    data.map((item, index) => {
        accordions.push(index)
    })
    return accordions
}

const Questionnaires = () => {
    return (
        <Fragment>
            <Card className="mb-0 surveys-card">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <QuestionnaireModalForm />
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1 mb-2" md="6" sm="12"></Col>
                </Row>
            </Card>
            <AppCollapse data={data} active={openCollapse()} />
        </Fragment>
    )
}

export default Questionnaires
