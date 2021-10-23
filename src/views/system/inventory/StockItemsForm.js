import { Fragment, useState } from "react"
import Select from "react-select"
import { Card, CardHeader, CardTitle, CardBody, FormGroup, Col, Input, Form, Button, CustomInput, Label } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"

const options = [
    { value: true, label: "Enable" },
    { value: false, label: "Disable" }
]
const ServiceForm = () => {
    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Add Item"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Inventory"
                breadCrumbParent2Link="/system/inventory"
                breadCrumbActive="Add Item"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">Product Item Information</CardTitle>
                </CardHeader>

                <CardBody>
                    <Form>
                        <FormGroup row>
                            <Label sm="3" for="name">
                                Product
                            </Label>
                            <Label sm="9">Product Name</Label>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="quantity">
                                Quantity
                            </Label>
                            <Col sm="9">
                                <Input type="text" id="quantity" placeholder="Quantity" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="cost_price">
                                Cost Price
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="cost_price" id="cost_price" placeholder="Cost Price" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="retail_price">
                                Retail Price
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="retail_price" id="retail_price" placeholder="Retail Price" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="sales_commission">
                                Sales Commission
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="sales_commission" id="sales_commission" placeholder="Sales Commission" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="notify_qty">
                                Notify Quantity
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="notify_qty" id="notify_qty" rows="3" placeholder="Notify Quantity" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="cost_notes">
                                Cost Notes
                            </Label>
                            <Col sm="9">
                                <Input type="textarea" name="cost_notes" id="cost_notes" rows="3" placeholder="Cost Notes" />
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
export default ServiceForm
