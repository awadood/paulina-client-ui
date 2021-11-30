// ** React Imports
import { Fragment, useEffect, useState } from "react"
import ReactPaginate from "react-paginate"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage } from "react-intl"
import { ChevronDown, Edit2, List, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Label, Row, Spinner, UncontrolledTooltip } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import { loadServices } from "@store/services"
import ToastShowcase from "@src/utility/toast-showcase"
import { ROUTE_SYSTEM_SERVICES_GROUPS, ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes"

import "@styles/react/libs/tables/react-dataTable-component.scss"

const getColumns = (serviceId) => {
    return [
        {
            maxWidth: "50px",
            cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
        },
        {
            minWidth: "250px",
            name: <FormattedMessage id="dt_s_name" />,
            selector: "name",
            sortable: true,
            cell: (row) => <span>{row.name}</span>
        },
        {
            maxWidth: "150px",
            name: <FormattedMessage id="dt_s_duration" />,
            selector: "duration",
            sortable: true,
            cell: (row) => (
                <span>
                    {row.duration} {""}
                    <small>minutes</small>
                </span>
            )
        },
        {
            maxWidth: "50px",
            name: <FormattedMessage id="dt_s_retail_price" />,
            selector: "retail_price",
            sortable: true
        },
        {
            maxWidth: "50px",
            name: <FormattedMessage id="dt_s_cost_price" />,
            selector: "cost_price",
            sortable: true
        },
        {
            maxWidth: "150px",
            name: <FormattedMessage id="dt_s_commission" />,
            selector: "commission",
            sortable: true
        },
        {
            maxWidth: "150px",
            name: <FormattedMessage id="dt_s_income_source_code" />,
            selector: "income_source_code",
            sortable: true
        },
        {
            maxWidth: "150px",
            name: <FormattedMessage id="dt_s_group_name" />,
            selector: "group_name",
            sortable: true,
            cell: (row) => {
                return (
                    <Badge color={"light-warning"} pill>
                        {row.group_name}
                    </Badge>
                )
            }
        },
        // {
        //     maxWidth: "50px",
        //     name: "Status",
        //     selector: "active",
        //     sortable: true,
        //     cell: (row) => {
        //         return (
        //             <Badge color={row.active ? "light-success" : "light-danger"} pill>
        //                 {row.active ? "In Use" : "Deleted"}
        //             </Badge>
        //         )
        //     }
        // },
        {
            maxWidth: "100px",
            name: <FormattedMessage id="dt_actions" />,
            allowOverflow: true,
            cell: (row) => {
                return (
                    <div className="column-action d-flex align-items-center">
                        <Link to={`${ROUTE_SYSTEM_SERVICES}/${row.id}`} id={`ss_view_${row.id}`}>
                            <Edit2 size={17} className="" />
                        </Link>
                        <Link to={`${ROUTE_SYSTEM_SERVICES}/${row.id}`} id={`ss_cancel_${row.id}`}>
                            <X size={17} className="ml-1" />
                        </Link>
                        <UncontrolledTooltip placement="top" target={`ss_view_${row.id}`}>
                            View or Edit
                        </UncontrolledTooltip>
                        <UncontrolledTooltip placement="top" target={`ss_cancel_${row.id}`}>
                            Delete or Disable
                        </UncontrolledTooltip>
                    </div>
                )
            }
        }
    ]
}

const Services = (props) => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadServices()
    }, [])

    // ** Function to handle filter
    const handleFilter = (e) => {
        const value = e.target.value
        let updatedData = []
        setSearchValue(value)

        if (value.length) {
            updatedData = props.services.filter((item) => {
                const startsWith =
                    item.id.toString().startsWith(value.toLowerCase()) ||
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.duration.toString().startsWith(value.toLowerCase()) ||
                    item.retail_price.toString().startsWith(value.toLowerCase()) ||
                    item.cost_price.toString().startsWith(value.toLowerCase()) ||
                    item.cost_notes.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.commission.toString().startsWith(value.toLowerCase()) ||
                    item.additional_info.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.income_source_code.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.duration.toString().includes(value.toLowerCase()) ||
                    item.retail_price.toString().includes(value.toLowerCase()) ||
                    item.cost_price.toString().includes(value.toLowerCase()) ||
                    item.cost_notes.toLowerCase().includes(value.toLowerCase()) ||
                    item.commission.toString().includes(value.toLowerCase()) ||
                    item.additional_info.toLowerCase().includes(value.toLowerCase()) ||
                    item.income_source_code.toLowerCase().includes(value.toLowerCase())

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
            pageCount={searchValue.length ? filteredData.length / 10 : props.services.data.length / 10 || 1}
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
            containerClassName="pagination react-paginate pagination-md justify-content-end pr-1 mt-1"
        />
    )

    return (
        <Fragment>
            <Breadcrumbs breadCrumbTitle="Services" breadCrumbParentTitle="System" breadCrumbParentLink={ROUTE_SYSTEM} breadCrumbActive="Services" />

            <ToastShowcase />

            <Card className="pb-3">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={ROUTE_SYSTEM_SERVICES_GROUPS} className="btn btn-primary">
                                <List size={15} />
                                <span className="align-middle ml-50">
                                    <FormattedMessage id="btn_service_groups" />
                                </span>
                            </Link>
                            <Link to={`${ROUTE_SYSTEM_SERVICES}/${0}`} className="ml-2 btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ml-50">
                                    <FormattedMessage id="btn_new_service" />
                                </span>
                            </Link>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <UILoader blocking={props.services.loading} loader={<Spinner type="grow" color="primary" size="lg" />}>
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
                        </UILoader>
                    </Col>
                </Row>

                <UILoader blocking={props.services.loading} loader={<Spinner type="grow" color="primary" />}>
                    <DataTable
                        noHeader
                        pagination
                        columns={getColumns(-1)}
                        paginationPerPage={10}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationDefaultPage={currentPage + 1}
                        paginationComponent={CustomPagination}
                        data={searchValue.length ? filteredData : props.services.data}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    services: state.services
})

const mapDispatchToProps = (dispatch) => ({
    loadServices: () => dispatch(loadServices())
})

export default connect(mapStateToProps, mapDispatchToProps)(Services)
