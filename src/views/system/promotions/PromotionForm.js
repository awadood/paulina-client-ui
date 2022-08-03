import { Fragment } from "react"
import { Card, CardHeader, CardTitle, CardBody, FormGroup, Col, Input, Form, Button, Label } from "reactstrap"

import Breadcrumbs from "@src/views/util/breadcrumbs"
import { ROUTE_SYSTEM_PROMOTIONS, ROUTE_SYSTEM } from "@src/router/routes/Modules"
import { useTranslation } from "react-i18next"

const HorizontalForm = () => {
    const { t } = useTranslation()
    return (
        <Fragment>
            <Breadcrumbs
                title={t("New Promotion")}
                data={[
                    { title: t("system"), link: ROUTE_SYSTEM },
                    { title: t("Promotions"), link: ROUTE_SYSTEM_PROMOTIONS },
                    { title: t("New Promotion") }
                ]}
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
                                <div className="form-check form-check-inline">
                                    <Input type="checkbox" defaultChecked id="basic-cb-checked" />
                                    <Label for="basic-cb-checked" className="form-check-label">
                                        Remember Me
                                    </Label>
                                </div>
                            </Col>
                        </FormGroup>

                        <FormGroup className="mb-0" row>
                            <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                <Button color="primary" type="submit" className="me-1" onClick={(e) => e.preventDefault()}>
                                    Submit
                                </Button>
                                <Button outline color="danger" type="reset">
                                    Delete Promotion!
                                </Button>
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
