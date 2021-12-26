// ** React Imports
import { Fragment, useEffect, useState } from "react"
import ReactPaginate from "react-paginate"
import DataTable from "react-data-table-component"
import { ChevronDown, List, Slash, Sliders, Plus } from "react-feather"
import { Card, Badge, Button, Input, Label, Row, Col, UncontrolledTooltip } from "reactstrap"
import { Link, useHistory } from "react-router-dom"
import { useDispatch } from "react-redux"

import Breadcrumbs from "@components/breadcrumbs"
//import { serviceFetchUsers } from "@src/service/user.service"

import UserModalForm from "./UserModalForm"

const status = {
    ACTIVE: "light-success",
    TERMINATED: "light-secondary",
    BLOCKED_BY_ADMIN: "light-danger",
    BLOCKED_BY_CLIENT: "light-danger"
}

const columns = [
    {
        maxWidth: "50px",
        cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
    },
    {
        name: "Name",
        selector: "name",
        sortable: true,
        cell: (row) => <span>{row.name}</span>
    },
    {
        name: "Email",
        selector: "email",
        sortable: true
    },
    {
        name: "Role",
        selector: "email",
        sortable: true
    },
    {
        name: "Status",
        selector: "user_status.code",
        sortable: true,
        cell: (row) => {
            return (
                <Badge color={status[row.user_status.code]} pill>
                    {row.user_status.name}
                </Badge>
            )
        }
    },
    {
        name: "Status Reason",
        selector: "user_status_reason",
        sortable: true
    },
    {
        name: "Actions",
        allowOverflow: true,
        cell: (row) => {
            return (
                <div className="column-action d-flex align-items-center">
                    <Link id={`su_renew_${row.id}`}>
                        <Sliders size={17} className="ml-1" />
                    </Link>
                    <Link id={`su_cancel_${row.id}`}>
                        <Slash size={17} className="ml-1" />
                    </Link>
                    <UncontrolledTooltip placement="top" target={`su_renew_${row.id}`}>
                        User Settings
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`su_cancel_${row.id}`}>
                        Block or Unblock User
                    </UncontrolledTooltip>
                </div>
            )
        }
    }
]

const data = [
    {
        responsive_id: "",
        id: 1,
        serial: 1,
        name: "My employee 1",
        user_status: {
            code: "ACTIVE",
            name: "Active and can login"
        },
        user_status_reason: "Nuclear Power Engineer Power Engineer Power Engineer Power Engineer Power Engineer Power Engineer Power Engineer"
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        name: "VP Quality Control",
        email: "hehehehe@gmail.com",
        user_status: {
            code: "TERMINATED",
            name: "Account Terminated"
        },
        user_status_reason: "She is no longer working with us"
    },
    {
        responsive_id: "",
        id: 3,
        serial: 3,
        name: "Operator",
        email: "sara@jugno.com",
        user_status: {
            code: "BLOCKED_BY_ADMIN",
            name: "Blocked"
        },
        user_status_reason: null
    }
]

const Users = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const history = useHistory()
    const dispatch = useDispatch()
    useEffect(() => {
        //serviceFetchUsers(dispatch)
    }, [])

    // ** Function to handle filter
    const handleFilter = (e) => {
        const value = e.target.value
        let updatedData = []
        setSearchValue(value)

        if (value.length) {
            updatedData = data.filter((item) => {
                const startsWith =
                    item.id.toString().startsWith(value.toLowerCase()) ||
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.email.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.user_status.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.user_status_reason.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.email.toLowerCase().includes(value.toLowerCase()) ||
                    item.user_status.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.user_status_reason.toLowerCase().includes(value.toLowerCase())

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

    // ** Function to handle Pagination
    const handlePagination = (page) => {
        setCurrentPage(page.selected)
    }

    // ** Custom Pagination
    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={currentPage}
            onPageChange={(page) => handlePagination(page)}
            pageCount={searchValue.length ? filteredData.length / 10 : data.length / 10 || 1}
            breakLabel="..."
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName="active"
            pageClassName="page-item"
            breakClassName="page-item"
            breakLinkClassName="page-link"
            nextLinkClassName="page-link"
            nextClassName="page-item next"
            previousClassName="page-item prev"
            previousLinkClassName="page-link"
            pageLinkClassName="page-link"
            breakClassName="page-item"
            breakLinkClassName="page-link"
            containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end pr-1 mt-1"
        />
    )

    return (
        <Fragment>
            <Breadcrumbs breadCrumbTitle="Users" breadCrumbParentTitle="System" breadCrumbParentLink="/system" breadCrumbActive="Users" />
            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" className="mr-2" onClick={() => history.push("/system/users/roles")}>
                                <List size={17} />
                                <span className="align-middle ml-50">User Roles</span>
                            </Button>
                            <UserModalForm />
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <Label className="mr-1" for="search-input">
                            Search
                        </Label>
                        <Input
                            className="dataTable-filter mb-50"
                            type="text"
                            bsSize="sm"
                            id="search-input"
                            value={searchValue}
                            onChange={handleFilter}
                        />
                    </Col>
                </Row>
                <DataTable
                    noHeader
                    pagination
                    columns={columns}
                    paginationPerPage={10}
                    className="react-dataTable"
                    sortIcon={<ChevronDown size={10} />}
                    paginationDefaultPage={currentPage + 1}
                    paginationComponent={CustomPagination}
                    data={searchValue.length ? filteredData : data}
                />
            </Card>
        </Fragment>
    )
}

export default Users
