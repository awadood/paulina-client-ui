// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { Trans, useTranslation } from "react-i18next"
import { Copy, ChevronDown, HelpCircle, Info, Sliders } from "react-feather"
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
    BLOCKED: "light-danger"
}

const data = [
    {
        totalUsers: 4,
        title: "Administrator",
        users: [
            {
                size: "sm",
                title: "Vinnie Mostowy",
                img: require("@src/assets/images/avatars/2.png").default
            },
            {
                size: "sm",
                title: "Allen Rieske",
                img: require("@src/assets/images/avatars/12.png").default
            },
            {
                size: "sm",
                title: "Julee Rossignol",
                img: require("@src/assets/images/avatars/6.png").default
            },
            {
                size: "sm",
                title: "Kaith Dsouza",
                img: require("@src/assets/images/avatars/11.png").default
            }
        ]
    },
    {
        totalUsers: 7,
        title: "Manager",
        users: [
            {
                size: "sm",
                title: "Jimmy Ressula",
                img: require("@src/assets/images/avatars/4.png").default
            },
            {
                size: "sm",
                title: "John Doe",
                img: require("@src/assets/images/avatars/1.png").default
            },
            {
                size: "sm",
                title: "Kristi Lawker",
                img: require("@src/assets/images/avatars/2.png").default
            },
            {
                size: "sm",
                title: "Kaith D",
                img: require("@src/assets/images/avatars/5.png").default
            },
            {
                size: "sm",
                title: "Danny Paul",
                img: require("@src/assets/images/avatars/7.png").default
            }
        ]
    },
    {
        totalUsers: 5,
        title: "Users",
        users: [
            {
                size: "sm",
                title: "Andrew Tye",
                img: require("@src/assets/images/avatars/6.png").default
            },
            {
                size: "sm",
                title: "Rishi Swaat",
                img: require("@src/assets/images/avatars/9.png").default
            },
            {
                size: "sm",
                title: "Rossie Kim",
                img: require("@src/assets/images/avatars/2.png").default
            },
            {
                size: "sm",
                title: "Kim Merchent",
                img: require("@src/assets/images/avatars/10.png").default
            },
            {
                size: "sm",
                title: "Sam Dsouza",
                img: require("@src/assets/images/avatars/8.png").default
            }
        ]
    },
    {
        totalUsers: 3,
        title: "Support",
        users: [
            {
                size: "sm",
                title: "Kim Karlos",
                img: require("@src/assets/images/avatars/3.png").default
            },
            {
                size: "sm",
                title: "Katy Turner",
                img: require("@src/assets/images/avatars/9.png").default
            },
            {
                size: "sm",
                title: "Peter Adward",
                img: require("@src/assets/images/avatars/12.png").default
            },
            {
                size: "sm",
                title: "Kaith Dsouza",
                img: require("@src/assets/images/avatars/10.png").default
            },
            {
                size: "sm",
                title: "John Parker",
                img: require("@src/assets/images/avatars/11.png").default
            }
        ]
    },
    {
        totalUsers: 2,
        title: "Restricted User",
        users: [
            {
                size: "sm",
                title: "Kim Merchent",
                img: require("@src/assets/images/avatars/10.png").default
            },
            {
                size: "sm",
                title: "Sam Dsouza",
                img: require("@src/assets/images/avatars/6.png").default
            },
            {
                size: "sm",
                title: "Nurvi Karlos",
                img: require("@src/assets/images/avatars/3.png").default
            },
            {
                size: "sm",
                title: "Andrew Tye",
                img: require("@src/assets/images/avatars/8.png").default
            },
            {
                size: "sm",
                title: "Rossie Kim",
                img: require("@src/assets/images/avatars/9.png").default
            }
        ]
    }
]

const rolesArr = [
    "User Management",
    "Content Management",
    "Disputes Management",
    "Database Management",
    "Financial Management",
    "Reporting",
    "API Control",
    "Repository Management",
    "Payroll"
]

const onReset = () => {
    setShow(false)
    reset({ roleName: "" })
}

const Roles = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [showTerminated, setShowTerminated] = useState(false)
    const [filteredData, setFilteredData] = useState([])
    const [roleFormModal, setRoleFormModal] = useState(false)
    const [userFormModal, setUserFormModal] = useState(false)
    const [userSettingFormModal, setUserSettingFormModal] = useState(false)
    const [role, setRole] = useState()
    const [user, setUser] = useState()
    const [show, setShow] = useState(false)
    const [modalType, setModalType] = useState("Add New")

    useEffect(() => {
        props.loadRoles()
        props.loadUsers()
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

    const {
        reset,
        control,
        setError,
        setValue,
        handleSubmit,
        formState: { errors }
    } = useForm({ defaultValues: { roleName: "" } })

    const handleModalClosed = () => {
        setModalType("Add New")
        setValue("roleName")
    }

    return (
        <Fragment>
            <h3>Roles List</h3>
            <p className="mb-2">
                A role provides access to predefined menus and features depending on the assigned role to an administrator that can have
                access to what he needs.
            </p>
            <Row>
                {data.map((item, index) => {
                    return (
                        <Col key={index} xl={3} md={6}>
                            <Card>
                                <CardBody>
                                    <div className="d-flex justify-content-between">
                                        <span>{`Total ${item.totalUsers} users`}</span>
                                        {/* <AvatarGroup data={item.users} /> */}
                                    </div>
                                    <div className="d-flex justify-content-between align-items-end mt-1 pt-25">
                                        <div className="role-heading">
                                            <h4 className="fw-bolder">{item.title}</h4>
                                            <Link
                                                to="/"
                                                className="role-edit-modal"
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    setModalType("Edit")
                                                    setShow(true)
                                                }}
                                            >
                                                <small className="fw-bolder">Edit Role</small>
                                            </Link>
                                        </div>
                                        {/* <Link to="" className="text-body" onClick={(e) => e.preventDefault()}>
                                            <Copy className="font-medium-5" />
                                        </Link> */}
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
                                    <Button
                                        color="primary"
                                        className="text-nowrap mb-1"
                                        onClick={() => {
                                            setModalType("Add New")
                                            setShow(true)
                                        }}
                                    >
                                        Add New Role
                                    </Button>
                                    {/* <p className="mb-0">Add a new role, if it does not exist</p> */}
                                </CardBody>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
            <Modal isOpen={show} onClosed={handleModalClosed} toggle={() => setShow(!show)} className="modal-dialog-centered modal-lg">
                <ModalHeader className="bg-transparent" toggle={() => setShow(!show)}></ModalHeader>
                <ModalBody className="px-5 pb-5">
                    <div className="text-center mb-4">
                        <h1>{modalType} Role</h1>
                        <p>Set role permissions</p>
                    </div>
                    <Row tag="form">
                        <Col xs={12}>
                            <Label className="form-label" for="roleName">
                                Role Name
                            </Label>
                            <Controller
                                name="roleName"
                                control={control}
                                render={({ field }) => (
                                    <Input {...field} id="roleName" placeholder="Enter role name" invalid={errors.roleName && true} />
                                )}
                            />
                            {errors.roleName && <FormFeedback>Please enter a valid role name</FormFeedback>}
                        </Col>
                        <Col xs={12}>
                            <h4 className="mt-2 pt-50">Role Permissions</h4>
                            <Table className="table-flush-spacing" responsive>
                                <tbody>
                                    <tr>
                                        <td className="text-nowrap fw-bolder">
                                            <span className="me-50"> Administrator Access</span>
                                            <Info size={14} id="info-tooltip" />
                                            <UncontrolledTooltip placement="top" target="info-tooltip">
                                                Allows a full access to the system
                                            </UncontrolledTooltip>
                                        </td>
                                        <td>
                                            <div className="form-check">
                                                <Input type="checkbox" id="select-all" />
                                                <Label className="form-check-label" for="select-all">
                                                    Select All
                                                </Label>
                                            </div>
                                        </td>
                                    </tr>
                                    {rolesArr.map((role, index) => {
                                        return (
                                            <tr key={index}>
                                                <td className="text-nowrap fw-bolder">{role}</td>
                                                <td>
                                                    <div className="d-flex">
                                                        <div className="form-check me-3 me-lg-5">
                                                            <Input type="checkbox" id={`read-${role}`} />
                                                            <Label className="form-check-label" for={`read-${role}`}>
                                                                Read
                                                            </Label>
                                                        </div>
                                                        <div className="form-check me-3 me-lg-5">
                                                            <Input type="checkbox" id={`write-${role}`} />
                                                            <Label className="form-check-label" for={`write-${role}`}>
                                                                Write
                                                            </Label>
                                                        </div>
                                                        <div className="form-check">
                                                            <Input type="checkbox" id={`create-${role}`} />
                                                            <Label className="form-check-label" for={`create-${role}`}>
                                                                Create
                                                            </Label>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </Table>
                        </Col>
                        <Col className="text-center mt-2" xs={12}>
                            <Button type="submit" color="primary" className="me-1">
                                Submit
                            </Button>
                            <Button type="reset" outline onClick={onReset}>
                                Discard
                            </Button>
                        </Col>
                    </Row>
                </ModalBody>
            </Modal>
            <h3 className="mt-50">Total users with their roles</h3>
            <p className="mb-2">Find all of your company’s administrator accounts and their associate roles.</p>

            <Breadcrumbs title={t("system_users")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("system_users") }]} />

            <UserSettingModalForm
                formModal={userSettingFormModal}
                setFormModal={setUserSettingFormModal}
                user={user}
                setSearchValue={setSearchValue}
            />

            <Row className="justify-content-start mx-0">
                <Col className="p-0">
                    <h3 className="mt-50">
                        <Trans i18nKey="lb_roles" />
                        <HelpCircle size={17} className="ms-1" id="roles_help" />
                        <UncontrolledTooltip placement="top" target="roles_help">
                            <Trans i18nKey="tt_u_roles_help" />
                        </UncontrolledTooltip>
                    </h3>
                    <p className="mb-2 mt-1">
                        <Trans i18nKey="lb_roles_description" />
                    </p>
                </Col>
            </Row>
            <Row className="justify-content-start mx-0">
                <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />} />

                {props.roles.map((role, index) => (
                    <Col key={`user_roles_${role}_${index}`} xl="3" lg="4" md="4" sm="6">
                        <Card>
                            <CardBody className="justify-content-end mx-0">
                                <h4 className="pb-50 text-ellipsis">{role.name}</h4>
                                <Link to="#" onClick={() => displayRoleModalForm(role.id)} id={`sur_edit_${role.id}`}>
                                    <small className="font-weight-bolder">{t("lb_edit_role")}</small>
                                </Link>
                            </CardBody>
                        </Card>
                    </Col>
                ))}

                <Col xl="3" lg="6" md="6">
                    <Card>
                        <Row>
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
                                                <Trans i18nKey="btn_new_role" />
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
                                            <Trans i18nKey="lb_new_role_description" />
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
                        <Trans i18nKey="lb_users" />
                        <HelpCircle size={17} className="ms-1" id="users_help" />
                        <UncontrolledTooltip placement="top" target="users_help">
                            <Trans i18nKey="tt_u_users_help" />
                        </UncontrolledTooltip>
                    </h3>
                    <p>
                        <Trans i18nKey="lb_users_description" />
                    </p>
                </Col>
            </Row>

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" onClick={() => displayUserModalForm()}>
                                <Trans i18nKey="btn_new_user" />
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
                            <Input
                                type="switch"
                                id="terminated_accounts"
                                className="me-2"
                                checked={showTerminated}
                                onChange={(e) => handleTerminated(e.target.checked)}
                                name="terminated_accounts"
                                label={t("lb_terminated_accounts")}
                            />
                            <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                                <Input
                                    className="dataTable-filter mb-50"
                                    type="text"
                                    bsSize="sm"
                                    id="search-input"
                                    value={searchValue}
                                    placeholder={t("lb_search")}
                                    onChange={handleFilter}
                                />
                            </UILoader>
                        </div>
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
    loadUsers: () => dispatch(loadUsers()),
    //deleteRole: (roleId, callback) => dispatch(deleteRole(roleId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Roles)
