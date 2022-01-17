// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import { Alert, Badge, Button, Card, Col, Form, FormGroup, Input, Label, Media, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteDiscount, loadDiscounts } from "@store/discounts"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import dummyData from "./data"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

const GeneralInfo = () => {
    // ** States
    const data = dummyData.accountSetting.general
    const [avatar, setAvatar] = useState(data.avatar ? data.avatar : "")

    console.log(avatar)
    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    return (
        <Fragment>
            <Media>
                <Media className="mr-25" left>
                    <Media object className="rounded mr-50" src={avatar} alt="Generic placeholder image" height="80" width="80" />
                </Media>
                <Media className="mt-75 ml-1" body>
                    <Button.Ripple tag={Label} className="mr-75" size="sm" color="primary">
                        Upload
                        <Input type="file" hidden accept="image/*" />
                    </Button.Ripple>
                    <Button.Ripple color="secondary" size="sm" outline>
                        Reset
                    </Button.Ripple>
                    <p>Allowed JPG, GIF or PNG. Max size of 800kB</p>
                </Media>
            </Media>
            <Form className="mt-2">
                <Row>
                    <Col sm="6">
                        <FormGroup>
                            <Label for="username">Username</Label>
                            <Input defaultValue={data.username} id="username" name="username" placeholder="Username" />
                        </FormGroup>
                    </Col>
                    <Col sm="6">
                        <FormGroup>
                            <Label for="name">Name</Label>
                            <Input defaultValue={data.fullName} id="name" name="fullName" placeholder="Name" />
                        </FormGroup>
                    </Col>
                    <Col sm="6">
                        <FormGroup>
                            <Label for="email">E-mail</Label>
                            <Input defaultValue={data.email} type="email" id="email" name="email" placeholder="Email" />
                        </FormGroup>
                    </Col>
                    <Col sm="6">
                        <FormGroup>
                            <Label for="company">Company</Label>
                            <Input defaultValue={data.company} id="company" name="company" placeholder="Company Name" />
                        </FormGroup>
                    </Col>
                    <Col className="mt-75" sm="12">
                        <Alert className="mb-50" color="warning">
                            <h4 className="alert-heading">Your email is not confirmed. Please check your inbox.</h4>
                            <div className="alert-body">
                                <a href="/" className="alert-link" onClick={(e) => e.preventDefault()}>
                                    Resend confirmation
                                </a>
                            </div>
                        </Alert>
                    </Col>
                    <Col className="mt-2" sm="12">
                        <Button.Ripple type="submit" className="mr-1" color="primary">
                            Save changes
                        </Button.Ripple>
                        <Button.Ripple color="secondary" outline>
                            Cancel
                        </Button.Ripple>
                    </Col>
                </Row>
            </Form>
        </Fragment>
    )
}

export default GeneralInfo
