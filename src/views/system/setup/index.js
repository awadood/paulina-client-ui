import { Fragment, useState } from "react"
import Select from "react-select"
import { Alert, Card, CardHeader, CardTitle, CardBody, FormGroup, Col, Input, Form, Button, Label } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"

const options = [
    { value: true, label: "Enable" },
    { value: false, label: "Disable" }
]

const months = [
    { value: "January", label: "January" },
    { value: "February", label: "February" },
    { value: "March", label: "March" },
    { value: "April", label: "April" },
    { value: "May", label: "May" },
    { value: "June", label: "June" },
    { value: "July", label: "July" },
    { value: "August", label: "August" },
    { value: "September", label: "September" },
    { value: "October", label: "October" },
    { value: "November", label: "November" },
    { value: "December", label: "December" }
]

const currency = () => {
    return "PKR"
}

const timezone = () => {
    return "Asia/Karachi"
}

const defaultColor = "#FFFFFF"

const Setup = () => {
    const dates = []
    for (let i = 1; i <= 30; i++) {
        dates.push({ value: i, label: i })
    }

    return (
        <Fragment>
            <Breadcrumbs breadCrumbTitle="Setup" breadCrumbParentTitle="System" breadCrumbParentLink="/system" breadCrumbActive="Setup" />
            <Card>
                <CardBody>
                    <Alert color="warning">
                        <h4 className="alert-heading">Warning!</h4>
                        <div className="alert-body">Any change here effects the whole system so be careful before you make any change</div>
                    </Alert>
                    <Form>
                        <FormGroup row>
                            <Label sm="3" for="name">
                                Time Slot Lentght (in minutes)
                            </Label>
                            <Col sm="9">
                                <Input type="text" id="name" placeholder="Used in agenda page e.g 15" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="cc_rate">
                                Credit Card Deduction Rate (Percentage)
                            </Label>
                            <Col sm="9">
                                <Input type="text" id="cc_rate" placeholder="Used in agenda page e.g 0.03 - do not inclue % sign" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="dc_rate">
                                Debit Card Deduction Rate (Percentage)
                            </Label>
                            <Col sm="9">
                                <Input type="text" id="dc_rate" placeholder="Used in agenda page e.g 0.08 - do not inclue % sign" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="gst">
                                General Sales Tax (Percentage)
                            </Label>
                            <Col sm="9">
                                <Input type="text" id="gst" placeholder="GST e.g 13 - do not inclue % sign" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="vat">
                                Value Added Tax (Percentage)
                            </Label>
                            <Col sm="9">
                                <Input type="text" id="vat" placeholder="VAT e.g 6 - do not inclue % sign" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="color_code">
                                Color
                            </Label>
                            <Col sm="9">
                                <Input type="color" value={defaultColor} id="color_code" placeholder="Color" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="closing_date">
                                Month Closing Date
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="closing_date"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={dates[0]}
                                    options={dates}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="fical_year_start">
                                Fiscal Year Start
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="fical_year_start"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={months[0]}
                                    options={months}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="currency">
                                Currency
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="currency" id="currency" value={currency()} rows="3" disabled />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="timezone">
                                Timezone
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="timezone" id="timezone" value={timezone()} rows="3" disabled />
                            </Col>
                        </FormGroup>
                    </Form>
                </CardBody>
            </Card>
        </Fragment>
    )
}
export default Setup
