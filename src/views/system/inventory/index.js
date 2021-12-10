// ** React Imports
import { forwardRef, Fragment, useEffect, useState } from "react"

//import { serviceFetchProducts } from "@src/service/inventory.service"
import Breadcrumbs from "@components/breadcrumbs"

// ** Third Party Components
import ReactPaginate from "react-paginate"
import DataTable from "react-data-table-component"
import { ChevronDown, Edit2, List, PhoneCall, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Label, Row, UncontrolledTooltip } from "reactstrap"
import { Link } from "react-router-dom"
import { useDispatch } from "react-redux"

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef(({ onClick, ...rest }, ref) => (
    <div className="custom-control custom-checkbox">
        <input type="checkbox" className="custom-control-input" ref={ref} {...rest} />
        <label className="custom-control-label" onClick={onClick} />
    </div>
))

const status = {
    Enabled: "light-success",
    Disabled: "light-danger"
}

const getStockColor = (quantity, notifyQty) => {
    if (quantity > notifyQty) {
        return "light-success"
    } else if (quantity > 0) {
        return "light-warning"
    } else {
        return "light-danger"
    }
}

const columns = [
    {
        maxWidth: "50px",
        cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
    },
    {
        name: "Product",
        selector: "name",
        sortable: true
    },
    {
        name: "Size",
        selector: "size",
        sortable: true
    },
    {
        name: "Color",
        selector: "color",
        sortable: true
    },
    {
        name: "Company",
        selector: "company",
        sortable: true,
        cell: (row) => {
            return (
                <div className="d-flex justify-content-left align-items-center">
                    <div className="d-flex flex-column">
                        <span>{row.company}</span>
                        <span className="text-truncate text-muted mb-0">
                            <PhoneCall size="12" /> {row.company_contact}
                        </span>
                    </div>
                </div>
            )
        }
    },
    {
        name: "Notes",
        selector: "notes",
        sortable: true
    },
    {
        name: "Quantity",
        selector: "quantity",
        sortable: true,
        minWidth: "185px",
        cell: (row) => {
            return (
                <Fragment>
                    <span className="mr-1">{row.quantity}</span>
                </Fragment>
            )
        }
    },
    {
        name: "Notify Qty",
        selector: "notify_qty",
        sortable: true
    },
    {
        name: "Status",
        selector: "stock_status",
        sortable: true,
        cell: (row) => {
            return (
                <Badge color={getStockColor(row.quantity, row.notify_qty)} pill>
                    {row.stock_status}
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
                    <Link to={`/system/inventory/product/${row.id}`} id={`pr_add_item_${row.id}`}>
                        <Plus size={17} className="" />
                    </Link>
                    <Link to={`/system/services/${row.id}`} id={`pr_edit_${row.id}`}>
                        <Edit2 size={17} className="ml-1" />
                    </Link>
                    <Link to={`/system/services/${row.id}`} id={`pr_cancel_${row.id}`}>
                        <X size={17} className="ml-1" />
                    </Link>
                    <UncontrolledTooltip placement="top" target={`pr_add_item_${row.id}`}>
                        Add Item
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`pr_edit_${row.id}`}>
                        Update Product
                    </UncontrolledTooltip>
                    <UncontrolledTooltip placement="top" target={`pr_cancel_${row.id}`}>
                        Remove or Disable Product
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
        name: "Product One",
        size: "50ml",
        color: "Mustard",
        company: "Loreal",
        company_contact: "3001234567",
        notes: "there is no need.",
        quantity: "53",
        stock_status: "In Stock",
        notify_qty: 5
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        name: "Product Two",
        size: "50ml",
        color: "Mustard",
        company: "Loreal",
        company_contact: "3001234567",
        notes: "there is no need.",
        quantity: "4",
        stock_status: "Low Stock",
        notify_qty: 5
    }
]

const Inventory = () => {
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
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.size.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.color.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.company.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.notes.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.quantity.toString().startsWith(value.toLowerCase()) ||
                    item.stock_status.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.notify_qty.toString().toLowerCase().startsWith(value.toLowerCase()) ||
                    item.status.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.size.toLowerCase().includes(value.toLowerCase()) ||
                    item.color.toLowerCase().includes(value.toLowerCase()) ||
                    item.company.toLowerCase().includes(value.toLowerCase()) ||
                    item.notes.toLowerCase().includes(value.toLowerCase()) ||
                    item.quantity.toString().includes(value.toLowerCase()) ||
                    item.stock_status.toLowerCase().includes(value.toLowerCase()) ||
                    item.notify_qty.toString().toLowerCase().includes(value.toLowerCase()) ||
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

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Inventory"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbActive="Inventory"
            />
            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <Link to="/system/inventory/groups" className="btn btn-primary">
                            <List size={15} />
                            <span className="align-middle ml-50">Product Groups</span>
                        </Link>
                        <Link to="/system/inventory/product" className="ml-2 btn btn-primary">
                            <Plus size={15} />
                            <span className="align-middle ml-50">Define Product</span>
                        </Link>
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

export default Inventory
