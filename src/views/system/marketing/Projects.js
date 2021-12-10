// ** React Imports
import { forwardRef, Fragment, useEffect, useState } from "react"

//import { serviceFetchProjects } from "@src/service/marketing.service"
import ProjectModalForm from "./ProjectModalForm"

// ** Third Party Components
import ReactPaginate from "react-paginate"
import DataTable from "react-data-table-component"
import { ChevronDown, Edit2, X } from "react-feather"
import { Card, Col, Input, Label, Row, UncontrolledTooltip } from "reactstrap"
import { Link } from "react-router-dom"
import { useDispatch } from "react-redux"

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef(({ onClick, ...rest }, ref) => (
    <div className="custom-control custom-checkbox">
        <input type="checkbox" className="custom-control-input" ref={ref} {...rest} />
        <label className="custom-control-label" onClick={onClick} />
    </div>
))

const columns = [
    {
        maxWidth: "50px",
        cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
    },
    {
        name: "Project Name",
        selector: "name",
        sortable: true
    },
    {
        name: "Date",
        selector: "date",
        sortable: true
    },
    {
        name: "Total Expense",
        selector: "total_expense",
        sortable: true
    },
    {
        name: "Notes",
        selector: "notes",
        sortable: true
    },
    {
        name: "Actions",
        allowOverflow: true,
        cell: (row) => {
            return (
                <div className="column-action d-flex align-items-center">
                    <Link to={`#${row.id}`} id={`mp_edit_${row.id}`}>
                        <Edit2 size={17} className="ml-1" />
                    </Link>
                    <Link to={`#${row.id}`} id={`mp_cancel_${row.id}`}>
                        <X size={17} className="ml-1" />
                    </Link>
                    <UncontrolledTooltip placement="top" target={`mp_edit_${row.id}`}>
                        Update Project
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`mp_cancel_${row.id}`}>
                        Remove or Disable Project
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
        name: "Project One",
        date: "50ml",
        total_expense: 17860,
        notes: "there is no need."
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        name: "Project Two",
        date: "50ml",
        total_expense: 8763,
        notes: "there is no need."
    }
]

const Projects = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const dispatch = useDispatch()
    useEffect(() => {
        //serviceFetchProjects(dispatch)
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
                    item.date.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.total_expense.toString().startsWith(value.toLowerCase()) ||
                    item.notes.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.date.toLowerCase().includes(value.toLowerCase()) ||
                    item.total_expense.toString().includes(value.toLowerCase()) ||
                    item.notes.toLowerCase().includes(value.toLowerCase())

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
            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2 pl-0" md="6" sm="12">
                        <ProjectModalForm />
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
                    selectableRowsComponent={BootstrapCheckbox}
                />
            </Card>
        </Fragment>
    )
}

export default Projects
