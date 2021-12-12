// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, Edit2, List, PhoneCall, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteProduct, loadProducts } from "@store/inventory"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_INVENTORY_GROUPS, ROUTE_SYSTEM_INVENTORY_ITEMS, ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 10

const getStockColor = (status) => {
    switch (status) {
        case "IN_STOCK":
            return "light-success"
        case "LOW_STOCK":
            return "light-warning"
        default:
            return "light-danger"
    }
}

const Inventory = (props) => {
    // ** States
    const intl = useIntl()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadProducts()
    }, [])

    const handleDeleteProduct = ({ payload, response }) => {
        setSearchValue("")
        props.createToast({ title: intl.formatMessage({ id: "msg_deleted" }), type: TOAST_SUCCESS, id: "msg_product_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (productId) => {
        return MySwal.fire({
            title: intl.formatMessage({ id: "lb_confirmation" }),
            text: intl.formatMessage({ id: "msg_product_delete_alert" }),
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
                props.deleteProduct(productId, handleDeleteProduct)
            }
        })
    }

    const getStockStatus = (status) => {
        switch (status) {
            case "IN_STOCK":
                return { label: intl.formatMessage({ id: "lb_in_stock" }), color: "light-success" }
            case "LOW_STOCK":
                return { label: intl.formatMessage({ id: "lb_low_stock" }), color: "light-warning" }
        }
        return { label: intl.formatMessage({ id: "lb_out_of_stock" }), color: "light-danger" }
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
                minWidth: "250px",
                name: <FormattedMessage id="dt_p_name" />,
                selector: "name",
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.name}</span>
            },
            {
                name: <FormattedMessage id="dt_p_size" />,
                selector: "size",
                sortable: true
            },
            {
                name: <FormattedMessage id="dt_p_color" />,
                selector: "color",
                sortable: true
            },
            {
                minWidth: "200px",
                name: <FormattedMessage id="dt_p_company" />,
                selector: "company",
                sortable: true,
                cell: (row) => {
                    return (
                        <div className="d-flex justify-content-left align-items-center">
                            <div className="d-flex flex-column">
                                <span>{row.company}</span>
                                <span className="text-truncate text-primary mb-0">
                                    <PhoneCall size="12" /> {row.company_contact}
                                </span>
                            </div>
                        </div>
                    )
                }
            },
            {
                name: <FormattedMessage id="dt_p_notes" />,
                selector: "notes",
                sortable: true
            },
            {
                name: <FormattedMessage id="dt_p_quantity" />,
                selector: "quantity",
                sortable: true
            },
            {
                name: <FormattedMessage id="dt_p_notify_stock_quantity" />,
                selector: "notify_stock_quantity",
                sortable: true
            },
            {
                name: <FormattedMessage id="dt_p_status" />,
                selector: "stock_status",
                sortable: true,
                cell: (row) => {
                    const status = getStockStatus(row.stock_status)
                    return (
                        <Badge color={status.color} pill>
                            {status.label}
                        </Badge>
                    )
                }
            },
            {
                name: <FormattedMessage id="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex align-items-center">
                            <Link to={ROUTE_SYSTEM_INVENTORY_ITEMS.replace(":productId", row.id)} id={`pr_add_item_${row.id}`}>
                                <Plus size={17} className="" />
                            </Link>
                            <Link to={`${ROUTE_SYSTEM_INVENTORY}/${row.id}`} id={`pr_edit_${row.id}`}>
                                <Edit2 size={17} className="ml-1" />
                            </Link>
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`pr_cancel_${row.id}`}>
                                <X size={17} className="ml-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`pr_add_item_${row.id}`}>
                                <FormattedMessage id="tt_p_add" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`pr_edit_${row.id}`}>
                                <FormattedMessage id="tt_p_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`pr_cancel_${row.id}`}>
                                <FormattedMessage id="tt_p_delete" />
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
            updatedData = props.inventory.data.filter((item) => {
                const startsWith =
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.size?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.color?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.company?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.notes?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.quantity.toString().startsWith(value.toLowerCase()) ||
                    item.stock_status.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.notify_stock_quantity.toString().toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.size?.toLowerCase().includes(value.toLowerCase()) ||
                    item.color?.toLowerCase().includes(value.toLowerCase()) ||
                    item.company?.toLowerCase().includes(value.toLowerCase()) ||
                    item.notes?.toLowerCase().includes(value.toLowerCase()) ||
                    item.quantity.toString().includes(value.toLowerCase()) ||
                    item.stock_status.toLowerCase().includes(value.toLowerCase()) ||
                    item.notify_stock_quantity.toString().toLowerCase().includes(value.toLowerCase())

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
                breadCrumbTitle={intl.formatMessage({ id: "system_inventory" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbActive={intl.formatMessage({ id: "system_inventory" })}
            />

            <ToastShowcase />

            <Card className="pb-3">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={ROUTE_SYSTEM_INVENTORY_GROUPS} className="btn btn-primary">
                                <List size={15} />
                                <span className="align-middle ml-50">
                                    <FormattedMessage id="btn_product_groups" />
                                </span>
                            </Link>
                            <Link to={`${ROUTE_SYSTEM_INVENTORY}/${0}`} className="ml-2 btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ml-50">
                                    <FormattedMessage id="btn_new_product" />
                                </span>
                            </Link>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <UILoader
                            blocking={props.api.loading}
                            overlayColor={overlayColor}
                            loader={<Spinner type="grow" color="primary" size="lg" />}
                        >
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
                    </Col>
                </Row>

                <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
                    <DataTable
                        noHeader
                        pagination
                        striped={true}
                        columns={getColumns()}
                        paginationPerPage={perPage}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationDefaultPage={currentPage + 1}
                        paginationComponent={() => (
                            <CustomPagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                pageCount={searchValue.length ? filteredData.length / perPage : props.inventory.data.length / perPage || 1}
                                recordCount={searchValue.length ? filteredData.length : props.inventory.data.length}
                            />
                        )}
                        data={searchValue.length ? filteredData : props.inventory.data}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    inventory: state.inventory,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadProducts: () => dispatch(loadProducts()),
    deleteProduct: (productId, callback) => dispatch(deleteProduct(productId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Inventory)
