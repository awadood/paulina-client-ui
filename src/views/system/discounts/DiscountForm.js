import { Fragment, useState } from "react"
import Select from "react-select"
import { Card, CardHeader, CardTitle, CardBody, FormGroup, Col, Input, Form, Button, CustomInput, Label } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_SYSTEM } from "@src/router/routes"

const options = [
    { value: "Enabled", label: "Enable" },
    { value: "Disabled", label: "Disable" }
]

const discountTypes = [
    { value: "FIXED", label: "Fixed" },
    { value: "PERCENTAGE", label: "Percentage" },
    { value: "NEW_PRICE", label: "New Price" }
]

const customerGroups = [
    { value: "GENERAL", label: "General" },
    { value: "VIP", label: "VIP" }
]

const DiscountForm = () => {
    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Discounts"
                breadCrumbParentTitle="System"
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title="Discounts"
                breadCrumbParent2Link={ROUTE_SYSTEM_DISCOUNTS}
                breadCrumbActive="Definition"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">Discount Information</CardTitle>
                </CardHeader>

                <CardBody>
                    <Form>
                        <FormGroup row>
                            <Label sm="3" for="name">
                                Title
                            </Label>
                            <Col sm="9">
                                <Input type="name" id="name" placeholder="Title" />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label sm="3" for="value">
                                Value
                            </Label>
                            <Col sm="9">
                                <Input name="value" id="value" rows="3" placeholder="Value" />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label sm="3" for="discount_type">
                                Discount Type
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="discount_type"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={discountTypes[0]}
                                    options={discountTypes}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>
                        <FormGroup row>
                            <Label sm="3" for="customer_group">
                                Customer Group
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="customer_group"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={customerGroups[0]}
                                    options={customerGroups}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="active">
                                Status
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="active"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={options[0]}
                                    options={options}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>
                        <FormGroup className="mb-0" row>
                            <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                <div className="mr-1">
                                    <Button.Ripple color="primary" type="submit" onClick={(e) => e.preventDefault()}>
                                        Submit
                                    </Button.Ripple>
                                </div>
                                <Button.Ripple outline color="secondary" type="reset">
                                    Reset
                                </Button.Ripple>
                            </Col>
                        </FormGroup>
                    </Form>
                </CardBody>
            </Card>
        </Fragment>
    )
}
export default DiscountForm
