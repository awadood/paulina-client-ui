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
import InputPasswordToggle from "@components/input-password-toggle"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteDiscount, loadDiscounts } from "@store/discounts"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import dummyData from "./data"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

const ChangePassword = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    return (
        <Form>
            <Row>
                <Col sm="6">
                    <FormGroup>
                        <InputPasswordToggle label="Old Password" htmlFor="old-password" name="old-password" />
                    </FormGroup>
                </Col>
            </Row>
            <Row>
                <Col sm="6">
                    <FormGroup>
                        <InputPasswordToggle label="New Password" htmlFor="new-password" name="new-password" />
                    </FormGroup>
                </Col>
                <Col sm="6">
                    <FormGroup>
                        <InputPasswordToggle label="Retype New Password" htmlFor="retype-new-password" name="retype-new-password" />
                    </FormGroup>
                </Col>
                <Col className="mt-1" sm="12">
                    <Button.Ripple type="submit" className="mr-1" color="primary">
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

export default ChangePassword
