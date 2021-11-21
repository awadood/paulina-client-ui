import { Fragment, useState } from "react"
import Select from "react-select"
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { Card, CardHeader, CardTitle, CardBody, FormGroup, Col, Input, Form, Button, Label } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"

const options = [
    { value: true, label: "Enable" },
    { value: false, label: "Disable" }
]

const ServiceForm = () => {
    const validationSchema = yup.object.shape({})
    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Services"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Services"
                breadCrumbParent2Link="/system/services"
                breadCrumbActive="Definition"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">Service Information</CardTitle>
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
                            <Label sm="3" for="duration">
                                Duration
                            </Label>
                            <Col sm="9">
                                <Input type="duration" id="duration" placeholder="Duration" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="cost_price">
                                Cost Price
                            </Label>
                            <Col sm="9">
                                <Input type="cost_price" id="cost_price" placeholder="Cost Price" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="retail_price">
                                Retail Price
                            </Label>
                            <Col sm="9">
                                <Input type="retail_price" id="retail_price" placeholder="Retail Price" />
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
