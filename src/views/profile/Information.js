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

const Information = () => {
    // ** States
    const data = dummyData.accountSetting.info
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    return (
        <Form>
            <Row>
                <Col sm="12">
                    <FormGroup>
                        <Label for="bio">Bio</Label>
                        <Input id="bio" rows="4" name="bio" type="textarea" defaultValue={data.bio || ""} placeholder="Your Bio data here..." />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="birth-date">Birth Date</Label>
                        <Flatpickr
                            id="birth-date"
                            value={new Date()}
                            options={{ dateFormat: "F j, Y", minDate: "today" }}
                            className="form-control flatpickr-input"
                        />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="country">Country</Label>
                        <Input id="country" type="select" name="country" defaultValue={data.country || ""}>
                            <option value="USA">USA</option>
                            <option value="France">France</option>
                            <option value="Canada">Canada</option>
                        </Input>
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="website">Website</Label>
                        <Input type="url" id="website" name="website" defaultValue={data.website || ""} placeholder="Website Address" />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <Label for="phone">Phone</Label>
                        <Input id="phone" name="phone" defaultValue={data.phone || ""} placeholder="Phone Number" />
                    </FormGroup>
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

export default Information
