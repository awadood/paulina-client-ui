// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, HelpCircle, Sliders } from "react-feather"
import { Badge, Button, Card, CardBody, Col, CustomInput, Input, Row, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import RoleModalForm from "./RoleModalForm"
import UserModalForm from "./UserModalForm"
import UserSettingModalForm from "./UserSettingModalForm"
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { loadRoles, loadUsers } from "@store/users"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import Loader from "@src/utility/loader"
import { ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25

const status = {
    SYSTEM_USER: "light-success",
    TERMINATED: "light-secondary",
    BLOCKED: "light-danger"
}

const Roles = (props) => {
    // ** States
    const intl = useIntl()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [showTerminated, setShowTerminated] = useState(false)
    const [filteredData, setFilteredData] = useState([])
    const [roleFormModal, setRoleFormModal] = useState(false)
    const [userFormModal, setUserFormModal] = useState(false)
    const [userSettingFormModal, setUserSettingFormModal] = useState(false)
    const [role, setRole] = useState()
    const [user, setUser] = useState()

    useEffect(() => {
        props.loadRoles()
        props.loadUsers()
    }, [])

    const handleDeleteRole = ({ payload, response }) => {
        setSearchValue("")
        props.createToast({ title: intl.formatMessage({ id: "msg_deleted" }), type: TOAST_SUCCESS, id: "msg_role_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (roleId) => {
        return MySwal.fire({
            title: intl.formatMessage({ id: "lb_confirmation" }),
            text: intl.formatMessage({ id: "msg_role_delete_alert" }),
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

    const displayRoleModalForm = (roleId) => {
        const index = props.roles.findIndex((role) => {
            return role.id === roleId
        })
        setRole(index >= 0 ? props.roles[index] : null)
        setRoleFormModal(true)
    }

    const displayUserModalForm = (userId) => {
        const index = props.users.findIndex((user) => {
            return user.id === userId
        })
        setUser(index >= 0 ? props.users[index] : null)
        setUserFormModal(true)
    }

    const displayUserSettingModalForm = (userId) => {
        const user = props.users.find((user) => {
            return user.id === userId
        })
        setUser(user)
        setUserSettingFormModal(true)
    }

    const getColumns = () => {
        return [
            {
                maxWidth: "50px",
                cell: (row, index) => (
                    <span className="d-block font-weight-bold">{/*prettier-ignore */ (currentPage * perPage) + (index + 1)}</span>
                )
            },
            {
                name: <FormattedMessage id="dt_u_name" />,
                selector: "name",
                sortable: true,
                cell: (row) => (
                    <span className={row.user_status_code === intl.formatMessage({ id: "lb_us_terminated" }) ? "text-danger strikethrough" : ""}>
                        {row.name}
                    </span>
                )
            },
            {
                name: <FormattedMessage id="dt_u_email" />,
                selector: "email",
                sortable: true
            },
            {
                name: <FormattedMessage id="dt_u_role_name" />,
                selector: "role_name",
                sortable: true
            },
            {
                name: <FormattedMessage id="dt_status_code" />,
                selector: "user_status_code",
                sortable: true,
                cell: (row) => {
                    return (
                        <Badge color={status[row.user_status_code]} pill>
                            <FormattedMessage id={`lb_us_${row.user_status_code.toLowerCase()}`} />
                        </Badge>
                    )
                }
            },
            // {
            //     name: <FormattedMessage id="dt_status_reason" />,
            //     selector: "status_reason",
            //     sortable: true
            // },
            {
                name: <FormattedMessage id="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex align-items-center">
                            <Link to="#" onClick={() => displayUserSettingModalForm(row.id)} id={`su_view_${row.id}`}>
                                <Sliders size={17} className="" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`su_view_${row.id}`}>
                                <FormattedMessage id="tt_u_edit" />
                            </UncontrolledTooltip>
                        </div>
                    )
                }
            }
        ]
    }

    const handleTerminated = (displayTerminated) => {
        const data = props.users.filter((user) => {
            if (displayTerminated) return true
            return user.user_status_code !== "TERMINATED"
        })
        console.log(data)
        setShowTerminated(!showTerminated)
        setFilteredData(data)
        setSearchValue("")
    }

    // ** Function to handle filter
    const handleFilter = (e) => {
        const value = e.target.value
        let updatedData = []
        setSearchValue(value)

        if (value.length) {
            updatedData = props.users.filter((item) => {
                const statusTitle = intl.formatMessage({ id: `lb_us_${item.user_status_code.toLowerCase()}` })
                const startsWith =
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.email.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.role_name.toLowerCase().startsWith(value.toLowerCase()) ||
                    statusTitle.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.status_reason?.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.email.toLowerCase().includes(value.toLowerCase()) ||
                    item.role_name.toLowerCase().includes(value.toLowerCase()) ||
                    statusTitle.toLowerCase().includes(value.toLowerCase()) ||
                    item.status_reason?.toLowerCase().includes(value.toLowerCase())

                if (startsWith) {
                    return startsWith
                } else if (!startsWith && includes) {
                    return includes
                } else return null
            })
            setFilteredData(updatedData)
            setSearchValue(value)
        }
    }

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle={intl.formatMessage({ id: "system_users" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbActive={intl.formatMessage({ id: "system_users" })}
            />

            <ToastShowcase />

            <UserSettingModalForm
                formModal={userSettingFormModal}
                setFormModal={setUserSettingFormModal}
                user={user}
                setSearchValue={setSearchValue}
            />

            <Row className="justify-content-start mx-0">
                <Col className="p-0">
                    <h3 className="mt-50">
                        <FormattedMessage id="lb_roles" />
                        <HelpCircle size={17} className="ml-1" id="roles_help" />
                        <UncontrolledTooltip placement="top" target="roles_help">
                            <FormattedMessage id="tt_u_roles_help" />
                        </UncontrolledTooltip>
                    </h3>
                    <p className="mb-2 mt-1">
                        <FormattedMessage id="lb_roles_description" />
                    </p>
                </Col>
            </Row>
            <Row className="justify-content-start mx-0">
                <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Loader />} />

                {props.roles.map((role, index) => (
                    <Col key={`user_roles_${role}_${index}`} xl="3" lg="4" md="4" sm="6">
                        <Card>
                            <CardBody className="justify-content-end mx-0">
                                <h4 className="pb-50 text-ellipsis">{role.name}</h4>
                                <Link to="#" onClick={() => displayRoleModalForm(role.id)} id={`sur_edit_${role.id}`}>
                                    <small className="font-weight-bolder">{intl.formatMessage({ id: "lb_edit_role" })}</small>
                                </Link>
                            </CardBody>
                        </Card>
                    </Col>
                ))}

                <Col xl="3" lg="6" md="6">
                    <Card>
                        <Row className="">
                            <Col sm="4">
                                <div className="d-flex align-items-end justify-content-center h-100">
                                    <img src={require("@src/assets/images/illustration/faq-illustrations.svg").default} width="70" />
                                </div>
                            </Col>
                            <Col sm="8">
                                <div className="pr-1 pt-1">
                                    <div className="d-flex align-items-end justify-content-end">
                                        <Link to="#" className="stretched-link text-nowrap" onClick={() => displayRoleModalForm()}>
                                            <span className="btn btn-primary mb-1">
                                                <FormattedMessage id="btn_new_role" />
                                            </span>
                                        </Link>
                                        <RoleModalForm
                                            formModal={roleFormModal}
                                            setFormModal={setRoleFormModal}
                                            role={role}
                                            setSearchValue={setSearchValue}
                                        />
                                    </div>
                                    <div className="d-flex align-items-end justify-content-end pb-50">
                                        <p className="mb-50">
                                            <FormattedMessage id="lb_new_role_description" />
                                        </p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row className="justify-content-start mx-0">
                <Col className="p-0">
                    <h3 className="mt-50">
                        <FormattedMessage id="lb_users" />
                        <HelpCircle size={17} className="ml-1" id="users_help" />
                        <UncontrolledTooltip placement="top" target="users_help">
                            <FormattedMessage id="tt_u_users_help" />
                        </UncontrolledTooltip>
                    </h3>
                    <p>
                        <FormattedMessage id="lb_users_description" />
                    </p>
                </Col>
            </Row>

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" onClick={() => displayUserModalForm()}>
                                <FormattedMessage id="btn_new_user" />
                            </Button>
                            <UserModalForm
                                formModal={userFormModal}
                                setFormModal={setUserFormModal}
                                user={user}
                                setSearchValue={setSearchValue}
                            />
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <div className="d-flex">
                            <CustomInput
                                type="switch"
                                id="terminated_accounts"
                                className="mr-2"
                                checked={showTerminated}
                                onChange={(e) => handleTerminated(e.target.checked)}
                                name="terminated_accounts"
                                label={intl.formatMessage({ id: "lb_terminated_accounts" })}
                            />
                            <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Loader />}>
                                <Input
                                    className="dataTable-filter mb-50"
                                    type="text"
                                    bsSize="sm"
                                    id="search-input"
                                    value={searchValue}
                                    placeholder={intl.formatMessage({ id: "lb_search" })}
                                    onChange={handleFilter}
                                />
                            </UILoader>
                        </div>
                    </Col>
                </Row>

                <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Loader />}>
                    <DataTable
                        noHeader
                        pagination
                        striped={true}
                        columns={getColumns()}
                        paginationPerPage={perPage}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationDefaultPage={currentPage + 1}
                        data={searchValue.length || !showTerminated ? filteredData : props.users}
                        paginationComponent={() => (
                            <CustomPagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                pageCount={searchValue.length ? filteredData.length / perPage : props.users.length / perPage || 1}
                                recordCount={searchValue.length ? filteredData.length : props.users.length}
                            />
                        )}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    roles: state.users.roles.data,
    users: state.users.data,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadRoles: () => dispatch(loadRoles()),
    loadUsers: () => dispatch(loadUsers()),
    //deleteRole: (roleId, callback) => dispatch(deleteRole(roleId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Roles)
