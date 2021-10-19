// ** React Imports
import { forwardRef, Fragment, useEffect, useState } from "react"

import { serviceFetchExpenses } from "@src/service/expense.service"
import Breadcrumbs from "@components/breadcrumbs"

// ** Third Party Components
import ReactPaginate from "react-paginate"
import DataTable from "react-data-table-component"
import { ChevronDown, Edit2, Eye, Share, Printer, FileText, File, Grid, Copy, Plus, X } from "react-feather"
import {
    Badge,
    Button,
    Card,
    Col,
    DropdownItem,
    DropdownMenu,
    DropdownToggle,
    Input,
    Label,
    Row,
    UncontrolledButtonDropdown,
    UncontrolledTooltip
} from "reactstrap"
import { Link, useHistory } from "react-router-dom"
import { useDispatch } from "react-redux"
import ModalForm from "./ModalForm"

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef(({ onClick, ...rest }, ref) => (
    <div className="custom-control custom-checkbox">
        <input type="checkbox" className="custom-control-input" ref={ref} {...rest} />
        <label className="custom-control-label" onClick={onClick} />
    </div>
))

const status = {
    true: "light-success",
    false: "light-danger"
}

const columns = [
    {
        maxWidth: "50px",
        cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
    },
    {
        name: "Name",
        selector: "name",
        sortable: true
    },
    {
        name: "Description",
        selector: "description",
        sortable: true,
        cell: (row) => <span>{row.description}</span>
    },
    {
        name: "Status",
        selector: "active",
        sortable: true,
        cell: (row) => {
            return (
                <Badge color={status[row.active]} pill>
                    {row.active ? "Enabled" : "Disabled"}
                </Badge>
            )
        }
    },
    {
        name: "Actions",
        allowOverflow: true,
        cell: (row) => {
            return (
                <div className="column-action d-flex align-items-center">
                    <Link to={`/system/discounts/${row.id}`} id={`sd_view_${row.id}`}>
                        <Edit2 size={17} className="" />
                    </Link>
                    <Link to={`/system/discounts/${row.id}`} id={`sd_cancel_${row.id}`}>
                        <X size={17} className="ml-1" />
                    </Link>
                    <UncontrolledTooltip placement="top" target={`sd_view_${row.id}`}>
                        Update Discount
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`sd_cancel_${row.id}`}>
                        Disable Discount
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
        name: "An Expense",
        description: "Expense Expense Expense Expense Expense Expense Expense Expense Expense Expense",
        active: true
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        name: "Another Expense",
        description: "Expense Expense Expense Expense Expense Expense Expense Expense Expense Expense",
        active: false
    }
]

const Expenses = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const history = useHistory()
    const dispatch = useDispatch()
    useEffect(() => {
        serviceFetchExpenses(dispatch)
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
                    item.description.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.status.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.description.toLowerCase().includes(value.toLowerCase()) ||
                    item.status.toLowerCase().includes(value.toLowerCase())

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

    // ** Converts table to CSV
    function convertArrayOfObjectsToCSV(array) {
        let result

        const columnDelimiter = ","
        const lineDelimiter = "\n"
        const keys = Object.keys(data[0])

        result = ""
        result += keys.join(columnDelimiter)
        result += lineDelimiter

        array.forEach((item) => {
            let ctr = 0
            keys.forEach((key) => {
                if (ctr > 0) result += columnDelimiter

                result += item[key]

                ctr++
            })
            result += lineDelimiter
        })

        return result
    }

    // ** Downloads CSV
    function downloadCSV(array) {
        const link = document.createElement("a")
        let csv = convertArrayOfObjectsToCSV(array)
        if (csv === null) return

        const filename = "export.csv"

        if (!csv.match(/^data:text\/csv/i)) {
            csv = `data:text/csv;charset=utf-8,${csv}`
        }

        link.setAttribute("href", encodeURI(csv))
        link.setAttribute("download", filename)
        link.click()
    }

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Discounts"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbActive="Discounts"
            />
            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <UncontrolledButtonDropdown>
                                <DropdownToggle color="secondary" caret outline>
                                    <Share size={15} />
                                    <span className="align-middle ml-50">Export</span>
                                </DropdownToggle>
                                <DropdownMenu right>
                                    <DropdownItem className="w-100">
                                        <Printer size={15} />
                                        <span className="align-middle ml-50">Print</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100" onClick={() => downloadCSV(data)}>
                                        <FileText size={15} />
                                        <span className="align-middle ml-50">CSV</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100">
                                        <Grid size={15} />
                                        <span className="align-middle ml-50">Excel</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100">
                                        <File size={15} />
                                        <span className="align-middle ml-50">PDF</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100">
                                        <Copy size={15} />
                                        <span className="align-middle ml-50">Copy</span>
                                    </DropdownItem>
                                </DropdownMenu>
                            </UncontrolledButtonDropdown>
                            {/* <Button className="ml-2" color="primary" onClick={() => history.push("/system/discounts/create")}>
                                <Plus size={15} />
                                <span className="align-middle ml-50">New Discount</span>
                            </Button> */}
                            <ModalForm />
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
                    selectableRowsComponent={BootstrapCheckbox}
                />
            </Card>
        </Fragment>
    )
}

export default Expenses
