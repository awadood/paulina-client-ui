// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, List, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Row, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { deleteService, loadServices } from "@store/services"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_SERVICES_GROUPS, ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 10

const Services = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadServices()
    }, [])

    const handleDeleteService = (/*{ payload, response }*/) => {
        toast(t("msg_deleted"))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (serviceId) => {
        return MySwal.fire({
            title: t("lb_confirmation"),
            text: t("msg_service_delete_alert"),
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
                name: <Trans i18nKey="dt_s_name" />,
                selector: (row) => row.name,
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.name}</span>
            },
            {
                maxWidth: "150px",
                name: <Trans i18nKey="dt_s_duration" />,
                selector: (row) => row.duration,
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
                name: <Trans i18nKey="dt_s_retail_price" />,
                selector: (row) => row.retail_price,
                sortable: true
            },
            {
                maxWidth: "50px",
                name: <Trans i18nKey="dt_s_cost_price" />,
                selector: (row) => row.cost_price,
                sortable: true
            },
            {
                maxWidth: "150px",
                name: <Trans i18nKey="dt_s_commission" />,
                selector: (row) => row.commission,
                sortable: true
            },
            {
                minWidth: "160px",
                name: <Trans i18nKey="dt_s_income_source_code" />,
                selector: (row) => row.income_source_code,
                sortable: true
            },
            {
                minWidth: "150px",
                name: <Trans i18nKey="dt_s_group_name" />,
                selector: (row) => row.group_name,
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
                minWidth: "100px",
                name: <Trans i18nKey="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex">
                            <Link to={`${ROUTE_SYSTEM_SERVICES}/${row.id}`} id={`ss_view_${row.id}`}>
                                <Edit2 size={17} />
                            </Link>
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`ss_cancel_${row.id}`}>
                                <X size={17} className="ms-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`ss_view_${row.id}`}>
                                <Trans i18nKey="tt_s_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`ss_cancel_${row.id}`}>
                                <Trans i18nKey="tt_s_delete" />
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
            <Breadcrumbs title={t("system_services")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("system_services") }]} />

            <Card className="pb-3">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={ROUTE_SYSTEM_SERVICES_GROUPS} className="btn btn-primary">
                                <List size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_service_groups" />
                                </span>
                            </Link>
                            <Link to={`${ROUTE_SYSTEM_SERVICES}/${0}`} className="ms-2 btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    {t()}
                                    <Trans i18nKey="btn_new_service" />
                                </span>
                            </Link>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1 pb-50" md="6" sm="12">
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
                                    pageCount={searchValue.length ? filteredData.length / perPage : props.services.data.length / perPage || 1}
                                    recordCount={searchValue.length ? filteredData.length : props.services.data.length}
                                />
                            )}
                            data={searchValue.length ? filteredData : props.services.data}
                        />
                    </div>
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
