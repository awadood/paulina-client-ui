// ** React Imports
import { Fragment, useEffect, useState } from "react"

//import { serviceFetchDiscounts } from "@src/service/discount.service"
import Breadcrumbs from "@components/breadcrumbs"

// ** Third Party Components
import { Edit3 } from "react-feather"
import { useDispatch } from "react-redux"
import {
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    CardTitle,
    Col,
    FormGroup,
    Input,
    Label,
    ListGroup,
    ListGroupItem,
    UncontrolledTooltip
} from "reactstrap"

import AddQuestion from "./AddQuestion"
import UpdateQuestion from "./UpdateQuestion"

const questionnaire = {
    id: 1,
    title: "Rate our spa services",
    questions: [
        {
            id: 1,
            sequential_order: 1,
            name: "An Question",
            value: 25,
            choices: {
                code: "PERCENTAGE",
                name: "Percentage"
            },
            status: "Enabled"
        },
        {
            id: 2,
            sequential_order: 2,
            name: "Another Question",
            value: 12,
            choices: {
                code: "NEW_PRICE",
                name: "New Price"
            },
            status: "Disabled"
        },
        {
            id: 3,
            sequential_order: 3,
            name: "One More Question",
            value: 12,
            choices: {
                code: "NEW_PRICE",
                name: "New Price"
            },
            status: "Disabled"
        }
    ]
}

const Questionnaire = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        //serviceFetchDiscounts(dispatch)
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Modify Questionnaire"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Customers Feedback"
                breadCrumbParent2Link="/system/questionnaires"
                breadCrumbActive="Modify Questionnaire"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">
                        {questionnaire.title}
                        <Edit3 size={17} className="ml-1" />
                        {/* TODO how to reuse QuestionnaireModalForm */}
                    </CardTitle>
                </CardHeader>
                <CardBody>
                    <AddQuestion question={""} />
                </CardBody>
            </Card>

            {questionnaire.questions.map((question) => {
                return (
                    <Card key={question.id}>
                        <CardHeader>
                            <CardTitle tag="h4">{question.sequential_order} - How do you rate our staff expertise?</CardTitle>
                        </CardHeader>

                        <CardBody>
                            <FormGroup row>
                                <Label sm="3" for="question_type">
                                    Question Type
                                </Label>
                                <Col sm="9">
                                    <Input type="text" id="question_type" placeholder="Question Type" disabled />
                                </Col>
                            </FormGroup>

                            <FormGroup row>
                                <Label sm="3" for="sequential_order">
                                    Sequential Order
                                </Label>
                                <Col sm="9">
                                    <Input type="text" id="sequential_order" placeholder="Sequential Order" disabled />
                                </Col>
                            </FormGroup>

                            <CardTitle tag="h4" className="mt-3">
                                Choices
                            </CardTitle>

                            <ListGroup>
                                <ListGroupItem>Cras justo odio</ListGroupItem>
                                <ListGroupItem>Dapibus ac facilisis in</ListGroupItem>
                                <ListGroupItem>Morbi leo risus</ListGroupItem>
                                <ListGroupItem>Porta ac consectetur ac</ListGroupItem>
                                <ListGroupItem>Vestibulum at eros</ListGroupItem>
                            </ListGroup>
                        </CardBody>

                        <CardFooter>
                            <UpdateQuestion question={question} />

                            <Button.Ripple color="flat-danger" className="text-nowrap px-1">
                                <span>Delete</span>
                            </Button.Ripple>
                        </CardFooter>
                    </Card>
                )
            })}
        </Fragment>
    )
}

export default Questionnaire
