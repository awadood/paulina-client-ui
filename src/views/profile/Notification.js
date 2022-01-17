// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import Flatpickr from "react-flatpickr"
import { Alert, Badge, Button, Card, Col, CustomInput, Form, FormGroup, Input, Label, Media, Row, Spinner } from "reactstrap"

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

const Notification = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    return (
        <Row>
            <h6 className="section-label mx-1 mb-2">Activity</h6>
            <Col sm="12" className="mb-2">
                <CustomInput
                    type="switch"
                    id="commentOnArticle"
                    checked={true}
                    onChange={(e) => setCommentOnArticle(e.target.checked)}
                    name="customSwitch"
                    label="Email me when someone comments on my article"
                />
            </Col>
            <Col sm="12" className="mb-2">
                <CustomInput
                    type="switch"
                    id="answerOnForm"
                    checked={true}
                    onChange={(e) => setAnswerOnForm(e.target.checked)}
                    name="customSwitch"
                    label="Email me when someone answers on my form"
                />
            </Col>
            <Col sm="12" className="mb-2">
                <CustomInput
                    type="switch"
                    id="followMe"
                    checked={true}
                    onChange={(e) => setFollowMe(e.target.checked)}
                    name="customSwitch"
                    label="Email me when someone follows me"
                />
            </Col>
            <h6 className="section-label mx-1 mt-2">Application</h6>
            <Col sm="12" className="mt-1 mb-2">
                <CustomInput
                    type="switch"
                    id="newAnnouncements"
                    checked={true}
                    onChange={(e) => setNewAnnouncements(e.target.checked)}
                    name="customSwitch"
                    label="News and announcements"
                />
            </Col>
            <Col sm="12" className="mb-2">
                <CustomInput
                    type="switch"
                    id="productUpdates"
                    checked={true}
                    onChange={(e) => setProductUpdates(e.target.checked)}
                    name="customSwitch"
                    label="Weekly product updates"
                />
            </Col>
            <Col sm="12" className="mb-75">
                <CustomInput
                    type="switch"
                    id="blogDigest"
                    checked={true}
                    onChange={(e) => setBlogDigest(e.target.checked)}
                    name="customSwitch"
                    label="Weekly blog digest"
                />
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
    )
}

export default Notification
