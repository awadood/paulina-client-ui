import { Fragment, useState } from "react"
import Select from "react-select"
import Flatpickr from "react-flatpickr"
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Form, FormGroup, Input, Label } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"

import Hours from "./Hours"

import "react-slidedown/lib/slidedown.css"

const selectors = [
    { value: "DEFAULT", label: "Standard Work Hours" },
    { value: "DATE", label: "Date Based Working Hours" },
    { value: "DAY", label: "Day Based Working Hours" },
    { value: "HOLIDAY", label: "Holiday" }
]

const days = [
    { value: "Sunday", label: "Sunday" },
    { value: "Monday", label: "Monday" },
    { value: "Tuesday", label: "Tuesday" },
    { value: "Wednesday", label: "Wednesday" },
    { value: "Thursday", label: "Thursday" },
    { value: "Friday", label: "Friday" },
    { value: "Saturday", label: "Saturday" }
]

const ScheduleForm = () => {
    const [from, setFrom] = useState()
    const [to, setTo] = useState()

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="New Schedule"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Business Hours"
                breadCrumbParent2Link="/system/business-hours"
                breadCrumbActive="New Schedule"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">Basic Information</CardTitle>
                </CardHeader>

                <CardBody>
                    <Form>
                        <FormGroup row>
                            <Label sm="3" for="name">
                                Title
                            </Label>
                            <Col sm="9">
                                <Input type="text" id="name" placeholder="Title" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="selector">
                                Type
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="selector"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={selectors[1]}
                                    options={selectors}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="from">
                                Effective From
                            </Label>
                            <Col sm="9">
                                <Flatpickr value={from} id="from" className="form-control" onChange={(date) => setFrom(date)} />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="to">
                                Effective Till
                            </Label>
                            <Col sm="9">
                                <Flatpickr value={to} id="to" className="form-control" onChange={(date) => setTo(date)} />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="day">
                                Day
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="day"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={""}
                                    options={days}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>

                        <CardTitle tag="h4" className="mt-3">
                            Timings
                        </CardTitle>

                        <FormGroup row>
                            <Label sm="3">Working Shifts</Label>
                            <Col sm="9">
                                <Hours />
                            </Col>
                        </FormGroup>

                        <Col sm={12}>
                            <hr />
                        </Col>

                        <FormGroup className="mb-0" row>
                            <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                <div className="mr-1">
                                    <Button.Ripple color="primary" type="submit" onClick={(e) => e.preventDefault()}>
                                        Save Schedule
                                    </Button.Ripple>
                                </div>
                            </Col>
                        </FormGroup>
                    </Form>
                </CardBody>
            </Card>
        </Fragment>
    )
}
export default ScheduleForm
