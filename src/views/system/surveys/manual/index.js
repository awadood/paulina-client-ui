// ** React Imports
import { Fragment, useEffect, useState } from "react"

// ** Third Party Components
import ReactPaginate from "react-paginate"
import DataTable from "react-data-table-component"
import { ChevronDown, Eye, Plus, X } from "react-feather"
import { Button, Card, Col, Input, Label, Row, UncontrolledTooltip } from "reactstrap"
import { Link, useHistory } from "react-router-dom"
import { useDispatch } from "react-redux"

//import { serviceFetchProducts } from "@src/service/inventory.service"

import SummaryModalForm from "./SummaryModalForm"
import DetailModalForm from "./DetailModalForm"

const columns = [
    {
        name: "Date",
        selector: "date",
        sortable: true
    },
    {
        name: "Summary",
        selector: "summary",
        sortable: true,
        minWidth: "350px"
    },
    {
        name: "Positive Comments",
        selector: "positive_comments",
        sortable: true
    },
    {
        name: "Complaints",
        selector: "complaints",
        sortable: true
    },
    {
        name: "Suggestions",
        selector: "suggestions",
        sortable: true
    },
    {
        name: "Unattended Actions",
        selector: "unattended_actions",
        sortable: true,
        cell: (row) => {
            return <span className={row.unattended_actions > 0 ? "text-danger font-weight-bolder" : ""}>{row.unattended_actions}</span>
        }
    },
    {
        name: "Actions",
        allowOverflow: true,
        cell: (row) => {
            const history = useHistory()
            const [detailModal, setDetailModal] = useState(false)

            return (
                <div className="column-action d-flex align-items-center">
                    <Fragment>
                        <Button.Ripple
                            id={`ssd_add_${row.id}`}
                            className="btn-icon"
                            color="flat-secondary"
                            onClick={() => setDetailModal(true)}
                        >
                            <Plus size={17} />
                        </Button.Ripple>

                        <DetailModalForm formModal={detailModal} setFormModal={setDetailModal} />
                    </Fragment>
                    <Button.Ripple
                        id={`ssd_edit_${row.id}`}
                        className="btn-icon"
                        color="flat-secondary"
                        onClick={() => history.push(`/system/questionnaires/summaries/${row.id}`)}
                    >
                        <Eye size={17} />
                    </Button.Ripple>
                    <Button.Ripple id={`ssd_cancel_${row.id}`} className="btn-icon" color="flat-danger">
                        <X size={17} />
                    </Button.Ripple>
                    <UncontrolledTooltip placement="top" target={`ssd_add_${row.id}`}>
                        Add Detail to the summary
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`ssd_edit_${row.id}`}>
                        View Details
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`ssd_cancel_${row.id}`}>
                        Remove Summary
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
        date: "12 Oct 2021",
        summary: "We need to improve on hair color.",
        positive_comments: 55,
        complaints: 3,
        suggestions: 1,
        unattended_actions: 2
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        date: "25 Nov 2021",
        summary: "Nothing special. All good report",
        positive_comments: 25,
        complaints: 1,
        suggestions: 2,
        unattended_actions: 0
    }
]

const ManualSurveys = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const dispatch = useDispatch()
    useEffect(() => {
        //serviceFetchProducts(dispatch)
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
                    item.date.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.summary.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.positive_comments.toString().startsWith(value.toLowerCase()) ||
                    item.complaints.toString().startsWith(value.toLowerCase()) ||
                    item.suggestions.toString().startsWith(value.toLowerCase()) ||
                    item.unattended_actions.toString().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.date.toLowerCase().includes(value.toLowerCase()) ||
                    item.summary.toLowerCase().includes(value.toLowerCase()) ||
                    item.positive_comments.toString().includes(value.toLowerCase()) ||
                    item.complaints.toString().includes(value.toLowerCase()) ||
                    item.suggestions.toString().includes(value.toLowerCase()) ||
                    item.unattended_actions.toString().includes(value.toLowerCase())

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
        <Card>
            <Row className="justify-content-end mx-0">
                <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                    <SummaryModalForm />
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
    )
}

export default ManualSurveys
