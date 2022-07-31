// ** React Imports
import { Fragment, useEffect } from "react"

// ** Third Party Components
import { Button, Card, CardBody, CardHeader, CardText, CardTitle, Col, ListGroup, ListGroupItem, Row } from "reactstrap"
// import { useDispatch } from "react-redux"

//import { serviceFetchProjects } from "@src/service/marketing.service"
import Breadcrumbs from "@components/breadcrumbs"

const questionnaire = {
    id: 1,
    title: "Rate our spa services",
    round_start: "21-10-2021",
    questions: [
        {
            id: 1,
            sequential_order: 1,
            title: "A Question?",
            type: "MULTIPLE_CHOICE",
            choices: [
                {
                    id: 11,
                    title: "Fabulous",
                    response: "33%"
                },
                {
                    id: 12,
                    title: "Good",
                    response: "55%"
                },
                {
                    id: 13,
                    title: "Not bad",
                    response: "12%"
                }
            ],
            status: "Enabled"
        },
        {
            id: 2,
            sequential_order: 2,
            title: "Another Question?",
            type: "MULTIPLE_CHOICE",
            choices: [
                {
                    id: 21,
                    title: "Fabulous",
                    response: "65%"
                },
                {
                    id: 22,
                    title: "Good",
                    response: "25%"
                },
                {
                    id: 23,
                    title: "Not bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad bad",
                    response: "10%"
                },
                {
                    id: 25,
                    title: "Not bad",
                    response: "10%"
                }
            ],
            status: "Enabled"
        }
    ]
}

const Responses = () => {
    // const dispatch = useDispatch()
    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="View Responses"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Customers Feedback"
                breadCrumbParent2Link="/system/questionnaires"
                breadCrumbActive="View Responses"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{questionnaire.title}</CardTitle>
                </CardHeader>
                <CardBody>
                    <h5 className="text-primary mb-3">The current round starts from {questionnaire.round_start}</h5>
                    <Row className="match-height">
                        {questionnaire.questions.map((question) => {
                            return (
                                <Col lg="6" md="12" key={"q".concat(question.id)}>
                                    <Card>
                                        <CardText className="font-medium-1">
                                            {"".concat(question.sequential_order, " - ", question.title)}
                                        </CardText>
                                        <ListGroup>
                                            {question.choices.map((choice) => {
                                                return (
                                                    <ListGroupItem key={"qc".concat(choice.id)}>
                                                        <div className="d-flex justify-content-between">
                                                            <div>{choice.title}</div>
                                                            <div className="ml-2">
                                                                <b>{choice.response}</b>
                                                            </div>
                                                        </div>
                                                    </ListGroupItem>
                                                )
                                            })}
                                        </ListGroup>
                                    </Card>
                                </Col>
                            )
                        })}
                    </Row>
                </CardBody>
            </Card>

            <div className="d-flex justify-content-center">
                <Button.Ripple color="primary" className="round" onClick={() => setFormModal(true)} outline>
                    Load Older Round ...
                </Button.Ripple>
            </div>
        </Fragment>
    )
}

export default Responses
