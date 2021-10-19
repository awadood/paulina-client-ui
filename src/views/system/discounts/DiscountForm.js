import { Fragment, useState } from "react"
import Select from "react-select"
import { Card, CardHeader, CardTitle, CardBody, FormGroup, Col, Input, Form, Button, CustomInput, Label } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"

const options = [
    { value: true, label: "Enable" },
    { value: false, label: "Disable" }
]
const DiscountForm = () => {
    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Discounts"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Discounts"
                breadCrumbParent2Link="/system/discounts"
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
                            <Label sm="3" for="description">
                                Description
                            </Label>
                            <Col sm="9">
                                <Input type="textarea" name="description" id="description" rows="3" placeholder="Description" />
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
