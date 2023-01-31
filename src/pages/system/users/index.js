// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Copy, ChevronDown, HelpCircle, Info, Plus, Sliders } from "react-feather"
import { Badge, Button, Card, CardBody, Col, Input, Label, Modal, ModalBody, ModalHeader, Row, Table, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
// import Swal from "sweetalert2"
// import withReactContent from "sweetalert2-react-content"
import illustration from "@src/assets/images/illustration/faq-illustrations.svg"
import { useForm, Controller } from "react-hook-form"
// ** Source Import
import AvatarGroup from "@components/avatar-group"
import Breadcrumbs from "@src/views/util/breadcrumbs"
import RoleModalForm from "./RoleModalForm"
import UserModalForm from "./UserModalForm"
import UserSettingModalForm from "./UserSettingModalForm"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { loadRoles, loadUsers } from "@store/users"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25

const status = {
    SYSTEM_USER: "light-success",
    TERMINATED: "light-secondary",
    SUSPENDED: "light-danger"
}

const data = [
    {
        totalUsers: 2,
        title: "Owner"
    },
    {
        totalUsers: 4,
        title: "Manager"
    },
    {
        totalUsers: 7,
        title: "Supervisor"
    },
    {
        totalUsers: 5,
        title: "Worker"
    }
]

const Roles = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const [roleFormModal, setRoleFormModal] = useState(false)
    const [userFormModal, setUserFormModal] = useState(false)
    const [userSettingFormModal, setUserSettingFormModal] = useState(false)
    const [role, setRole] = useState()
    const [user, setUser] = useState()
    const [show, setShow] = useState(false)
    const [modalType, setModalType] = useState("Add New")

    useEffect(() => {
        const updateDataTable = ({ response }) => {
            const data = response.data.filter((user) => {
                return user.user_status_code !== "TERMINATED"
            })
            setFilteredData(data)
        }

        props.loadRoles()
        props.loadUsers(updateDataTable)
    }, [])

    // const handleDeleteRole = ({ payload, response }) => {
    //     setSearchValue("")
    //     props.createToast({ message: t("msg_deleted"), type: TOAST_SUCCESS, id: "msg_role_deleted" })
    // }

    // const MySwal = withReactContent(Swal)
    // const handleConfirmText = (roleId) => {
    //     return MySwal.fire({
    //         title: t("lb_confirmation"),
    //         text: t("msg_role_delete_alert"),
    //         icon: "warning",
    //         showCancelButton: true,
    //         confirmButtonText: t("btn_delete"),
    //         customClass: {
    //             confirmButton: "btn btn-danger",
    //             cancelButton: "btn btn-outline-success ms-1"
    //         },
    //         buttonsStyling: false
    //     }).then(function (result) {
    //         if (result.value) {
    //             props.deleteRole(roleId, handleDeleteRole)
    //         }
    //     })
    // }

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
                name: <Trans i18nKey="dt_u_name" />,
                selector: (row) => row.name,
                sortable: true,
                cell: (row) => (
                    <span className={row.user_status_code === t("lb_us_terminated") ? "text-danger strikethrough" : ""}>{row.name}</span>
                )
            },
            {
                name: <Trans i18nKey="dt_u_email" />,
                selector: (row) => row.email,
                sortable: true
            },
            {
                name: <Trans i18nKey="dt_u_role_name" />,
                selector: (row) => row.role_name,
                sortable: true
            },
            {
                name: <Trans i18nKey="dt_status_code" />,
                selector: (row) => row.user_status_code,
                sortable: true,
                cell: (row) => {
                    return (
                        <Badge color={status[row.user_status_code]} pill>
                            <Trans i18nKey={`lb_us_${row.user_status_code.toLowerCase()}`} />
                        </Badge>
                    )
                }
            },
            // {
            //     name: <Trans i18nKey="dt_status_reason" />,
            //     selector: (row) => row.status_reason",
            //     sortable: true
            // },
            {
                name: <Trans i18nKey="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex">
                            <Button
                                color="flat-none"
                                onClick={() => displayUserSettingModalForm(row.id)}
                                id={`su_view_${row.id}`}
                                className="btn-icon"
                            >
                                <Sliders size={17} />
                            </Button>
                            <UncontrolledTooltip placement="top" target={`su_view_${row.id}`}>
                                <Trans i18nKey="tt_u_edit" />
                            </UncontrolledTooltip>
                        </div>
                    )
                }
            }
        ]
    }

    // ** Function to handle filter
    const handleFilter = (e) => {
        const value = e.target.value
        let updatedData = []
        setSearchValue(value)

        if (value.length) {
            updatedData = props.users.filter((item) => {
                const statusTitle = t(`lb_us_$tem.user_status_code.toLowerCase()`)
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
            <RoleModalForm formModal={roleFormModal} setFormModal={setRoleFormModal} role={role} />

            <UserModalForm formModal={userFormModal} setFormModal={setUserFormModal} user={user} setSearchValue={setSearchValue} />

            <UserSettingModalForm
                formModal={userSettingFormModal}
                setFormModal={setUserSettingFormModal}
                user={user}
                setSearchValue={setSearchValue}
            />

            <h3>
                <Trans i18nKey="lb_roles" />
                <HelpCircle size={17} className="ms-1" id="roles_help" />
                <UncontrolledTooltip placement="top" target="roles_help">
                    <Trans i18nKey="tt_u_roles_help" />
                </UncontrolledTooltip>
            </h3>
            <p>
                <Trans i18nKey="lb_roles_description" />
            </p>
            <Row>
                {props.roles.map((role, index) => {
                    return (
                        <Col key={index} xl={3} md={6}>
                            <Card>
                                <CardBody>
                                    <div className="d-flex justify-content-between">
                                        <span>{`Total ${role.totalUsers} users`}</span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-end mt-1 pt-25">
                                        <div className="role-heading">
                                            <h4 className="fw-bolder">{role.name}</h4>
                                            <Link
                                                to="#"
                                                className="role-edit-modal"
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    displayRoleModalForm(role)
                                                }}
                                            >
                                                <small className="fw-bolder">Edit Role</small>
                                            </Link>
                                        </div>
                                    </div>
                                </CardBody>
                            </Card>
                        </Col>
                    )
                })}
                <Col xl={4} md={6}>
                    <Card>
                        <Row>
                            <Col sm={5}>
                                <div className="d-flex align-items-end justify-content-center h-100 mb-25">
                                    <img className="img-fluid mt-2" src={illustration} alt="Image" width={85} />
                                </div>
                            </Col>
                            <Col sm={7}>
                                <CardBody className="text-sm-end text-center ps-sm-0">
                                    <Button color="primary" className="text-nowrap mb-1" onClick={() => displayRoleModalForm()}>
                                        Add New Role
                                    </Button>
                                    <p className="mb-0">Want more roles? Add!</p>
                                </CardBody>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <h3>
                <Trans i18nKey="lb_users" />
                <HelpCircle size={17} className="ms-1" id="users_help" />
                <UncontrolledTooltip placement="top" target="users_help">
                    <Trans i18nKey="tt_u_users_help" />
                </UncontrolledTooltip>
            </h3>
            <p>
                <Trans i18nKey="lb_users_description" />
            </p>

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" onClick={() => displayUserModalForm()}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_new_user" />
                                </span>
                            </Button>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1 pb-50" md="6" sm="12">
                        <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                            <Input
                                className="dataTable-filter"
                                type="text"
                                bsSize="sm"
                                id="search-input"
                                value={searchValue}
                                placeholder={t("lb_search")}
                                onChange={handleFilter}
                            />
                        </UILoader>
                    </Col>
                </Row>

                <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                    <div className="react-dataTable">
                        <DataTable
                            noHeader
                            pagination
                            striped={true}
                            columns={getColumns()}
                            paginationPerPage={perPage}
                            className="react-dataTable"
                            sortIcon={<ChevronDown size={10} />}
                            paginationDefaultPage={currentPage + 1}
                            data={searchValue.length ? filteredData : props.users}
                            paginationComponent={() => (
                                <CustomPagination
                                    currentPage={currentPage}
                                    setCurrentPage={setCurrentPage}
                                    pageCount={searchValue.length ? filteredData.length / perPage : props.users.length / perPage || 1}
                                    recordCount={searchValue.length ? filteredData.length : props.users.length}
                                />
                            )}
                        />
                    </div>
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
    loadUsers: (successHandler) => dispatch(loadUsers(successHandler))
    //deleteRole: (roleId, callback) => dispatch(deleteRole(roleId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Roles)
