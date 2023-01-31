// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, List, PhoneCall, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Row, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { deleteProduct, loadProducts } from "@store/inventory"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_INVENTORY_GROUPS, ROUTE_SYSTEM_INVENTORY_ITEMS, ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 10

const Inventory = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadProducts()
    }, [])

    const handleDeleteProduct = (/*{ payload, response }*/) => {
        setSearchValue("")
        toast.success(t("msg_deleted"))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (productId) => {
        return MySwal.fire({
            title: t("lb_confirmation"),
            text: t("msg_product_delete_alert"),
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: t("btn_delete"),
            customClass: {
                confirmButton: "btn btn-danger",
                cancelButton: "btn btn-outline-success ms-1"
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
                return { label: t("lb_in_stock"), color: "light-success" }
            case "LOW_STOCK":
                return { label: t("lb_low_stock"), color: "light-warning" }
        }
        return { label: t("lb_out_of_stock"), color: "light-danger" }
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
                name: <Trans i18nKey="dt_p_name" />,
                selector: (row) => row.name,
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.name}</span>
            },
            // {
            //     name: <Trans i18nKey="dt_p_size" />,
            //     selector: (row) => row.size,
            //     sortable: true
            // },
            // {
            //     name: <Trans i18nKey="dt_p_color" />,
            //     selector: (row) => row.color,
            //     sortable: true
            // },
            {
                minWidth: "200px",
                name: <Trans i18nKey="dt_p_company" />,
                selector: (row) => row.company,
                sortable: true,
                cell: (row) => {
                    return (
                        <div className="d-flex flex-column">
                            <span>{row.company}</span>
                            <span className="text-truncate text-primary mb-0 mt-25">
                                <PhoneCall size="12" /> {row.company_contact}
                            </span>
                        </div>
                    )
                }
            },
            // {
            //     name: <Trans i18nKey="dt_p_notes" />,
            //     selector: (row) => row.notes,
            //     sortable: true
            // },
            {
                name: <Trans i18nKey="dt_p_quantity" />,
                selector: (row) => row.quantity,
                sortable: true
            },
            {
                minWidth: "200px",
                name: <Trans i18nKey="dt_p_notify_stock_quantity" />,
                selector: (row) => row.notify_stock_quantity,
                sortable: true
            },
            {
                name: <Trans i18nKey="dt_p_status" />,
                selector: (row) => row.stock_status,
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
                name: <Trans i18nKey="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex">
                            <Link to={ROUTE_SYSTEM_INVENTORY_ITEMS.replace(":productId", row.id)} id={`pr_add_item_${row.id}`}>
                                <Plus size={17} />
                            </Link>
                            <Link to={`${ROUTE_SYSTEM_INVENTORY}/${row.id}`} id={`pr_edit_${row.id}`}>
                                <Edit2 size={17} className="ms-1" />
                            </Link>
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`pr_cancel_${row.id}`}>
                                <X size={17} className="ms-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`pr_add_item_${row.id}`}>
                                <Trans i18nKey="tt_p_add" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`pr_edit_${row.id}`}>
                                <Trans i18nKey="tt_p_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`pr_cancel_${row.id}`}>
                                <Trans i18nKey="tt_p_delete" />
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
                const status = t(`lb_${item.stock_status.toLowerCase()}`)
                const startsWith =
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.size?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.color?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.company?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.company_contact?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.notes?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.quantity.toString().startsWith(value.toLowerCase()) ||
                    status.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.notify_stock_quantity.toString().toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.size?.toLowerCase().includes(value.toLowerCase()) ||
                    item.color?.toLowerCase().includes(value.toLowerCase()) ||
                    item.company?.toLowerCase().includes(value.toLowerCase()) ||
                    item.company_contact?.toLowerCase().includes(value.toLowerCase()) ||
                    item.notes?.toLowerCase().includes(value.toLowerCase()) ||
                    item.quantity.toString().includes(value.toLowerCase()) ||
                    status.toLowerCase().includes(value.toLowerCase()) ||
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
                title={t("system_inventory")}
                data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("system_inventory") }]}
            />
            <Card className="pb-3">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={ROUTE_SYSTEM_INVENTORY_GROUPS} className="btn btn-primary">
                                <List size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_product_groups" />
                                </span>
                            </Link>
                            <Link to={`${ROUTE_SYSTEM_INVENTORY}/${0}`} className="ms-2 btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_new_product" />
                                </span>
                            </Link>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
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
                            paginationComponent={() => (
                                <CustomPagination
                                    currentPage={currentPage}
                                    setCurrentPage={setCurrentPage}
                                    pageCount={
                                        searchValue.length ? filteredData.length / perPage : props.inventory.data.length / perPage || 1
                                    }
                                    recordCount={searchValue.length ? filteredData.length : props.inventory.data.length}
                                />
                            )}
                            data={searchValue.length ? filteredData : props.inventory.data}
                        />
                    </div>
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
    deleteProduct: (productId, callback) => dispatch(deleteProduct(productId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Inventory)
