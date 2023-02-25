// ** React Imports
import { Fragment, useEffect, useState } from "react"

// ** Third Party Components
import ReactPaginate from "react-paginate"
import DataTable from "react-data-table-component"
import { ChevronDown, ToggleLeft, X } from "react-feather"
import { Button, Card, CardBody, CardHeader, CardText, CardTitle, Col, Input, Label, Row, UncontrolledTooltip } from "reactstrap"
// import { useDispatch } from "react-redux"

import Breadcrumbs from "@src/views/util/breadcrumbs"
//import { serviceFetchProjects } from "@src/service/marketing.service"

import DetailModalForm from "./DetailModalForm"

// const actionStatuses = [
//     { value: "ATTENDED", label: "Attended" },
//     { value: "UNATTENDED", label: "Unattended" }
// ]

const columns = [
    {
        maxWidth: "50px",
        cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
    },
    {
        name: "Type",
        selector: (row) => row.type,
        sortable: true
    },
    {
        name: "Description",
        selector: (row) => row.description,
        sortable: true
    },
    {
        name: "Action Plan",
        selector: (row) => row.action_plan,
        sortable: true
    },
    {
        name: "Action Status",
        selector: (row) => row.action_plan_status,
        sortable: true
    },
    {
        name: "Actions",
        allowOverflow: true,
        cell: (row) => {
            return (
                <div className="column-action d-flex">
                    <Button id={`ssd_toggle_${row.id}`} className="btn-icon" color="flat-secondary">
                        <ToggleLeft size={17} />
                    </Button>
                    <Button id={`ssd_remove_${row.id}`} className="btn-icon" color="flat-danger">
                        <X size={17} />
                    </Button>
                    <UncontrolledTooltip placement="top" target={`ssd_toggle_${row.id}`}>
                        {row.action_plan_status === "ATTENDED" ? "Mark Unattended" : "Mark attended"}
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`ssd_remove_${row.id}`}>
                        Remove record
                    </UncontrolledTooltip>
                </div>
            )
        }
    }
]

const summary = {
    id: 1,
    summary_date: "21 Jun 2021",
    summary: "The summary of the third party survey for month of June."
}

const details = [
    {
        responsive_id: "",
        id: 1,
        serial: 1,
        type: "COMPLAINT",
        description: "it is really important",
        action_plan: "I will talk to vendors",
        action_plan_status: "ATTENDED"
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        type: "SUGGESTION",
        description: "it is really important",
        action_plan: "I will talk to vendors",
        action_plan_status: "UNATTENDED"
    }
]

const Summary = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    // const dispatch = useDispatch()
    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    // ** Function to handle filter
    const handleFilter = (e) => {
        const value = e.target.value
        let updatedData = []
        setSearchValue(value)

        if (value.length) {
            updatedData = details.filter((item) => {
                const startsWith =
                    item.id.toString().startsWith(value.toLowerCase()) ||
                    item.type.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.description.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.action_plan.startsWith(value.toLowerCase()) ||
                    item.action_plan_status.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.type.toLowerCase().includes(value.toLowerCase()) ||
                    item.description.toLowerCase().includes(value.toLowerCase()) ||
                    item.action_plan.includes(value.toLowerCase()) ||
                    item.action_plan_status.toLowerCase().includes(value.toLowerCase())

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
            pageCount={searchValue.length ? filteredData.length / 25 : details.length / 25 || 1}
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
            containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end pr-1 mt-1"
        />
    )

    const [detailModal, setDetailModal] = useState(false)

    return (
        <Fragment>
            <Breadcrumbs
                title={"Modify Questionnaire"}
                data={[
                    { title: "system", link: "/system" },
                    { title: "Customers Feedback", link: "/system/questionnaires" },
                    { title: "Modify Questionnaire" }
                ]}
            />

            <Card>
                <CardHeader>
                    <CardTitle>{`Summary ${summary.summary_date}`}</CardTitle>
                </CardHeader>
                <CardBody>
                    <CardText>{summary.summary}</CardText>
                </CardBody>

                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <Fragment>
                            <Button color="primary" onClick={(/*e*/) => setDetailModal(true)}>
                                Add Detail
                            </Button>

                            <DetailModalForm formModal={detailModal} setFormModal={setDetailModal} />
                        </Fragment>
                        <DetailModalForm rowId="no_id" />
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <Label className="me-1" for="search-input">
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
                <div className="react-dataTable">
                    <DataTable
                        noHeader
                        pagination
                        columns={columns}
                        paginationPerPage={25}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationDefaultPage={currentPage + 1}
                        paginationComponent={CustomPagination}
                        data={searchValue.length ? filteredData : details}
                    />
                </div>
            </Card>
        </Fragment>
    )
}

export default Summary
