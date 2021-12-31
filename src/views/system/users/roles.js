// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import { Button, Card, CardBody, Col, Input, Row } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import RoleModalForm from "./RoleModalForm"
import Breadcrumbs from "@components/breadcrumbs"
import AppCollapse from "@components/app-collapse"
import UILoader from "@components/ui-loader"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteRole, loadRoles } from "@store/users"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_USERS, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

import RoleCollapseItem from "./RoleCollapseItem"

const roles = [
    {
        id: 1,
        name: "Owner",
        groups: [
            {
                name: "Dashboard",
                permissions: [
                    {
                        id: 1,
                        name: "View Sales Statistics"
                    },
                    {
                        id: 2,
                        name: "View Ongoing Promotions"
                    },
                    {
                        id: 3,
                        name: "View Absentees"
                    },
                    {
                        id: 4,
                        name: "View Sales"
                    }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Sales",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Accounts",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Manager",
        groups: [
            {
                name: "Dashboard",
                permissions: ["View Sales Statistics", "View Ongoing Promotions", "View Absentees", "View Sales"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            }
        ]
    },
    {
        id: 3,
        name: "Supervisor",
        groups: [
            {
                name: "Dashboard",
                permissions: ["View Sales Statistics", "View Ongoing Promotions", "View Absentees", "View Sales"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            }
        ]
    },
    {
        id: 4,
        name: "Consultant",
        groups: [
            {
                name: "Dashboard",
                permissions: ["View Sales Statistics", "View Ongoing Promotions", "View Absentees", "View Sales"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            }
        ]
    }
]

const data = [
    {
        title: <h4>{roles[0].name}</h4>,
        content: <RoleCollapseItem role={roles[0]} />
    },
    {
        title: <h4>{roles[1].name}</h4>,
        content: <RoleCollapseItem role={roles[1]} />
    },
    {
        title: <h4>{roles[2].name}</h4>,
        content: <RoleCollapseItem role={roles[2]} />
    },
    {
        title: <h4>{roles[3].name}</h4>,
        content: <RoleCollapseItem role={roles[3]} />
    }
]

const openCollapse = () => {
    const accordions = []
    data.map((item, index) => {
        //accordions.push(index)
    })
    return accordions
}

const Roles = (props) => {
    // ** States
    const intl = useIntl()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const [formModal, setFormModal] = useState(false)
    const [role, setRole] = useState()

    useEffect(() => {
        props.loadRoles()
    }, [])

    const handleDeleteRole = ({ payload, response }) => {
        setSearchValue("")
        props.createToast({ title: intl.formatMessage({ id: "msg_deleted" }), type: TOAST_SUCCESS, id: "msg_role_group_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (roleId) => {
        return MySwal.fire({
            title: intl.formatMessage({ id: "lb_confirmation" }),
            text: intl.formatMessage({ id: "msg_role_group_delete_alert" }),
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: intl.formatMessage({ id: "btn_delete" }),
            customClass: {
                confirmButton: "btn btn-danger",
                cancelButton: "btn btn-outline-success ml-1"
            },
            buttonsStyling: false
        }).then(function (result) {
            if (result.value) {
                props.deleteRole(roleId, handleDeleteRole)
            }
        })
    }

    const displayModalForm = (roleId) => {
        const index = props.roles.data.findIndex((group) => {
            return group.id === roleId
        })
        setRole(index >= 0 ? props.roles.data[index] : null)
        setFormModal(true)
    }

    const roleCols = props.roles.map((role) => {
        return (
            <Col xl="4" lg="6" md="6">
                <Card>
                    <CardBody className="justify-content-end mx-0">
                        <span>Total 4 users</span>
                        <h4 className="mt-1 pt-25">Owner</h4>
                        <Link href="">
                            <small className="font-weight-bolder">Edit Role</small>
                        </Link>
                    </CardBody>
                </Card>
            </Col>
        )
    })

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle={intl.formatMessage({ id: "btn_role_groups" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title={intl.formatMessage({ id: "users" })}
                breadCrumbParent2Link={ROUTE_SYSTEM_USERS}
                breadCrumbActive={intl.formatMessage({ id: "btn_role_groups" })}
            />

            <ToastShowcase />

            <Row className="justify-content-end mx-0">
                <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                    <div className="d-flex mt-md-0 mt-1">
                        <Button color="primary" onClick={() => displayModalForm()}>
                            <Plus size={15} />
                            <span className="align-middle ml-50">
                                <FormattedMessage id="btn_new_role_group" />
                            </span>
                        </Button>
                        <RoleModalForm formModal={formModal} setFormModal={setFormModal} role={role} setSearchValue={setSearchValue} />
                    </div>
                </Col>
                <Col xl="4" lg="6" md="6">
                    <Card>
                        <CardBody className="justify-content-end mx-0">
                            <span>Total 4 users</span>
                            <h4 className="mt-1 pt-25">Owner</h4>
                            <Link href="">
                                <small className="font-weight-bolder">Edit Role</small>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            <Card className="mb-0 surveys-card">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" sm="12">
                        <RoleModalForm />
                    </Col>
                </Row>
            </Card>
            <AppCollapse data={data} active={openCollapse()} />
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    roles: state.users.roles,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadRoles: () => dispatch(loadRoles()),
    deleteRole: (roleId, callback) => dispatch(deleteRole(roleId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Roles)
