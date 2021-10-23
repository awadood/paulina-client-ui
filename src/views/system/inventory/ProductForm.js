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
                breadCrumbTitle="Product"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Inventory"
                breadCrumbParent2Link="/system/inventory"
                breadCrumbActive="Define Product"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">Product Information</CardTitle>
                </CardHeader>

                <CardBody>
                    <Form>
                        <FormGroup row>
                            <Label sm="3" for="name">
                                Name
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="name" id="name" placeholder="Product Name e.g. Shampoo" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="size">
                                Size
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="size" id="size" placeholder="Size e.g 500ml" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="barcode">
                                Barcode
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="barcode" id="barcode" placeholder="Barcode" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="color">
                                Color
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="color" id="color" placeholder="Color" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="company">
                                Company
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="company" id="company" placeholder="Company" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="company_contact">
                                Company Contact
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="company_contact" id="company_contact" placeholder="Company Contact" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="status">
                                Status
                            </Label>
                            <Col sm="9">
                                <Select
                                    id="status"
                                    className="react-select"
                                    classNamePrefix="select"
                                    defaultValue={options[0]}
                                    options={options}
                                    isClearable={false}
                                />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="notes">
                                Notes
                            </Label>
                            <Col sm="9">
                                <Input type="textarea" name="notes" id="notes" rows="3" placeholder="Any notes or comments" />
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
