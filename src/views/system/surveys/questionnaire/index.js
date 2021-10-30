import { Card, CardBody, CardText, Col, Row } from "reactstrap"
import AppCollapse from "@components/app-collapse"

import QuestionnaireBody from "./QuestionnaireBody"
import QuestionnaireModalForm from "./QuestionnaireModalForm"
import { Fragment } from "react"

const data = [
    {
        title: <h4 className="text-darkk">Rate your salon experience</h4>,
        content: <QuestionnaireBody />
    },
    {
        title: <h4 className="text-darkk">Rate your spa experience</h4>,
        content: <QuestionnaireBody />
    },
    {
        title: <h4 className="text-darkk">Rate our products</h4>,
        content: <QuestionnaireBody />
    }
]

const openCollapse = () => {
    const accordions = []
    data.map((item, index) => {
        //accordions.push(index)
    })
    return accordions
}

const Questionnaires = () => {
    return (
        <Fragment>
            <Card className="mb-0">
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
