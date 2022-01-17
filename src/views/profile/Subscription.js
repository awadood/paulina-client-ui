// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import Flatpickr from "react-flatpickr"
import { Alert, Badge, Button, Card, Col, Form, FormGroup, Input, Label, Media, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import InputPasswordToggle from "@components/input-password-toggle"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteDiscount, loadDiscounts } from "@store/discounts"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import dummyData from "./data"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

const Subscription = () => {
    // ** States
    const data = dummyData.accountSetting.social
    const [twitter, setTwitter] = useState(data.socialLinks.twitter ? data.socialLinks.twitter : "")
    const [facebook, setFacebook] = useState(data.socialLinks.facebook ? data.socialLinks.facebook : "")
    const [google, setGoogle] = useState(data.socialLinks.google ? data.socialLinks.google : "")
    const [linkedIn, setLinkedIn] = useState(data.socialLinks.linkedIn ? data.socialLinks.linkedIn : "")
    const [instagram, setInstagram] = useState(data.socialLinks.instagram ? data.socialLinks.instagram : "")
    const [quora, setQuora] = useState(data.socialLinks.quora ? data.socialLinks.quora : "")

    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    return (
        <Form onSubmit={(e) => e.preventDefault()}>
            <Row>
                <Col sm="12">
                    <div className="d-flex align-items-center mb-2">
                        <Link to="" size={18} />
                        <h4 className="mb-0 ml-75">Social Links</h4>
                    </div>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="account-twitter">Twitter</Label>
                        <Input id="account-twitter" value={twitter} onChange={(e) => setTwitter(e.target.value)} placeholder="Add Link" />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="account-facebook">Facebook</Label>
                        <Input id="account-facebook" value={facebook} onChange={(e) => setFacebook(e.target.value)} placeholder="Add Link" />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="account-google">Google</Label>
                        <Input id="account-google" value={google} onChange={(e) => setGoogle(e.target.value)} placeholder="Add Link" />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="account-linkedIn">LinkedIn</Label>
                        <Input id="account-linkedIn" value={linkedIn} onChange={(e) => setLinkedIn(e.target.value)} placeholder="Add Link" />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="account-instagram">Instagram</Label>
                        <Input id="account-instagram" value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="Add Link" />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="account-quora">Quora</Label>
                        <Input id="account-quora" value={quora} onChange={(e) => setQuora(e.target.value)} placeholder="Add Link" />
                    </FormGroup>
                </Col>
                <Col sm="12">
                    <hr className="my-2" />
                </Col>
                <Col className="mt-1" sm="12">
                    <Button.Ripple className="mr-1" color="primary">
                        Save changes
                    </Button.Ripple>
                    <Button.Ripple color="secondary" outline>
                        Cancel
                    </Button.Ripple>
                </Col>
            </Row>
        </Form>
    )
}

export default Subscription
