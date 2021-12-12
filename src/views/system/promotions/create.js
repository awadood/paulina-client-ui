import { Fragment } from "react"
import { Card, CardHeader, CardTitle, CardBody, FormGroup, Col, Input, Form, Button, CustomInput, Label } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"
import { ROUTE_SYSTEM_PROMOTIONS, ROUTE_SYSTEM } from "@src/router/routes"

const HorizontalForm = () => {
    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="New Promotion"
                breadCrumbParentTitle="System"
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title="Promotions"
                breadCrumbParent2Link={ROUTE_SYSTEM_PROMOTIONS}
                breadCrumbActive="New Promotion"
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">Basic Information</CardTitle>
                </CardHeader>
                <CardBody>
                    <Form>
                        <FormGroup row>
                            <Label sm="3" for="name">
                                First Name
                            </Label>
                            <Col sm="9">
                                <Input type="text" name="name" id="name" placeholder="First Name" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="Email">
                                Email
                            </Label>
                            <Col sm="9">
                                <Input type="email" name="Email" id="Email" placeholder="Email" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="mobile">
                                Mobile
                            </Label>
                            <Col sm="9">
                                <Input type="number" name="mobile" id="mobile" placeholder="Mobile" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Label sm="3" for="password">
                                Password
                            </Label>
                            <Col sm="9">
                                <Input type="password" name="password" id="password" placeholder="Password" />
                            </Col>
                        </FormGroup>

                        <FormGroup row>
                            <Col md={{ size: 9, offset: 3 }}>
                                <CustomInput type="checkbox" id="remember-me" label="Remember Me" defaultChecked={false} />
                            </Col>
                        </FormGroup>

                        <FormGroup className="mb-0" row>
                            <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                <div className="mr-1">
                                    <Button.Ripple color="primary" type="submit" onClick={(e) => e.preventDefault()}>
                                        Submit
                                    </Button.Ripple>
                                </div>
                                <Button.Ripple outline color="danger" type="reset">
                                    Delete Promotion!
                                </Button.Ripple>
                            </Col>
                        </FormGroup>
                    </Form>
                    <div>
                        <hr />
                    </div>
                    <CardTitle tag="h4">Conditions</CardTitle>
                    <div>
                        <hr />
                    </div>
                    <CardTitle tag="h4">Actions</CardTitle>
                </CardBody>
            </Card>
        </Fragment>
    )
}
export default HorizontalForm
