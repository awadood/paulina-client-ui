// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase, { TOAST_SUCCESS } from "@src/views/util/toast-showcase"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { deleteDiscount, loadDiscounts } from "@store/discounts"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_DISCOUNTS, ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 10

const Discounts = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadDiscounts()
    }, [])

    const handleDeleteDiscount = (/*{ payload, response }*/) => {
        props.createToast({ title: t("msg_deleted"), type: TOAST_SUCCESS, id: "msg_discount_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (serviceId) => {
        return MySwal.fire({
            title: t("lb_confirmation"),
            text: t("msg_discount_delete_alert"),
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: t("btn_delete"),
            customClass: {
                confirmButton: "btn btn-danger",
                cancelButton: "btn btn-outline-success ml-1"
            },
            buttonsStyling: false
        }).then(function (result) {
            if (result.value) {
                props.deleteDiscount(serviceId, handleDeleteDiscount)
            }
        })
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
                name: <Trans i18nKey="dt_d_name" />,
                selector: "name",
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.name}</span>
            },
            {
                name: <Trans i18nKey="dt_d_amount" />,
                selector: "amount",
                sortable: true
            },
            {
                name: <Trans i18nKey="dt_d_type_code" />,
                selector: "discount_type_code",
                sortable: true
            },
            {
                name: <Trans i18nKey="dt_d_customer_group" />,
                selector: "customer_group_name",
                sortable: true
            },
            {
                name: <Trans i18nKey="dt_active" />,
                selector: "active",
                sortable: true,
                cell: (row) => {
                    return (
                        <Badge color={row.active ? "light-success" : "light-danger"} pill>
                            {row.active ? <Trans i18nKey="btn_no" /> : <Trans i18nKey="btn_yes" />}
                        </Badge>
                    )
                }
            },
            {
                name: <Trans i18nKey="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex align-items-center">
                            <Link to={`${ROUTE_SYSTEM_DISCOUNTS}/${row.id}`} id={`sd_view_${row.id}`}>
                                <Edit2 size={17} className="" />
                            </Link>
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`sd_cancel_${row.id}`}>
                                <X size={17} className="ml-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`sd_view_${row.id}`}>
                                <Trans i18nKey="tt_d_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`sd_cancel_${row.id}`}>
                                <Trans i18nKey="tt_d_delete" />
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
            updatedData = props.discounts.data.filter((item) => {
                const startsWith =
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.amount.toString().toLowerCase().startsWith(value.toLowerCase()) ||
                    item.discount_type_code.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.customer_group_name?.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.amount.toString().toLowerCase().includes(value.toLowerCase()) ||
                    item.discount_type_code.toLowerCase().includes(value.toLowerCase()) ||
                    item.customer_group_name?.toLowerCase().includes(value.toLowerCase())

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
                title={t("system_discounts")}
                data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("system_discounts") }]}
            />

            <ToastShowcase />

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={`${ROUTE_SYSTEM_DISCOUNTS}/${0}`} className="btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ml-50">
                                    <Trans i18nKey="btn_new_discount" />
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
                                placeholder={t("lb_search")}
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
                                pageCount={searchValue.length ? filteredData.length / perPage : props.discounts.data.length / perPage || 1}
                                recordCount={searchValue.length ? filteredData.length : props.discounts.data.length}
                            />
                        )}
                        data={searchValue.length ? filteredData : props.discounts.data}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    discounts: state.discounts,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadDiscounts: () => dispatch(loadDiscounts()),
    deleteDiscount: (discountId, callback) => dispatch(deleteDiscount(discountId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Discounts)
