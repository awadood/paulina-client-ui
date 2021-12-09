// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, Edit2, List, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteService, loadServices } from "@store/services"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_SERVICES_GROUPS, ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 10

const Services = (props) => {
    // ** States
    const intl = useIntl()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadServices()
    }, [])

    const handleDeleteService = ({ payload, response }) => {
        props.createToast({ title: intl.formatMessage({ id: "msg_deleted" }), type: TOAST_SUCCESS, id: "msg_service_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (serviceId) => {
        return MySwal.fire({
            title: intl.formatMessage({ id: "lb_confirmation" }),
            text: intl.formatMessage({ id: "msg_service_delete_alert" }),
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
                props.deleteService(serviceId, handleDeleteService)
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
                minWidth: "250px",
                name: <FormattedMessage id="dt_s_name" />,
                selector: "name",
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.name}</span>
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
            // {
            //     maxWidth: "130px",
            //     name: <FormattedMessage id="dt_active" />,
            //     selector: "active",
            //     sortable: true,
            //     cell: (row) => {
            //         return (
            //             <Badge color={row.active ? "light-success" : "light-danger"} pill>
            //                 {row.active ? <FormattedMessage id="btn_no" /> : <FormattedMessage id="btn_yes" />}
            //             </Badge>
            //         )
            //     }
            // },
            {
                maxWidth: "150px",
                name: <FormattedMessage id="dt_s_group_name" />,
                selector: "group_name",
                sortable: true,
                cell: (row) => {
                    return (
                        <Badge color={row.group_active ? "light-secondary" : "light-danger strikethrough"} pill>
                            {row.group_name}
                        </Badge>
                    )
                }
            },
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
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`ss_cancel_${row.id}`}>
                                <X size={17} className="ml-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`ss_view_${row.id}`}>
                                <FormattedMessage id="tt_s_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`ss_cancel_${row.id}`}>
                                <FormattedMessage id="tt_s_delete" />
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
            updatedData = props.services.data.filter((item) => {
                const startsWith =
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.duration.toString().startsWith(value.toLowerCase()) ||
                    item.retail_price.toString().startsWith(value.toLowerCase()) ||
                    item.cost_price.toString().startsWith(value.toLowerCase()) ||
                    item.commission.toString().toLowerCase().startsWith(value.toLowerCase()) ||
                    item.income_source_code.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.group_name.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.duration.toString().includes(value.toLowerCase()) ||
                    item.retail_price.toString().includes(value.toLowerCase()) ||
                    item.cost_price.toString().includes(value.toLowerCase()) ||
                    item.commission.toString().toLowerCase().includes(value.toLowerCase()) ||
                    item.income_source_code.toLowerCase().includes(value.toLowerCase()) ||
                    item.group_name.toLowerCase().includes(value.toLowerCase())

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
                breadCrumbTitle={intl.formatMessage({ id: "system_services" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbActive={intl.formatMessage({ id: "system_services" })}
            />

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
                                pageCount={searchValue.length ? filteredData.length / perPage : props.services.data.length / perPage || 1}
                                recordCount={searchValue.length ? filteredData.length : props.services.data.length}
                            />
                        )}
                        data={searchValue.length ? filteredData : props.services.data}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    services: state.services,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadServices: () => dispatch(loadServices()),
    deleteService: (serviceId, callback) => dispatch(deleteService(serviceId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Services)
