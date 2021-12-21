// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ArrowRightCircle, ChevronDown, Edit2, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, ListGroup, ListGroupItem, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteSchedule, loadSchedules } from "@store/schedules"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM, ROUTE_SYSTEM_SCHEDULES } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25

const ExpandableTable = ({ data }) => {
    return (
        <div className="expandable-content p-2">
            <ListGroup className="ml-4">
                {data.work_hours.map((hours) => {
                    return (
                        <ListGroupItem key={hours.id}>
                            <span className="mr-2 font-weight-bold">
                                <ArrowRightCircle size={17} />
                            </span>
                            <b>From </b>
                            {hours.start_time}
                            <b> To </b>
                            {hours.end_time}
                        </ListGroupItem>
                    )
                })}
            </ListGroup>
        </div>
    )
}

const BusinessHours = (props) => {
    // ** States
    const intl = useIntl()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadSchedules()
    }, [])

    const handleDeletedSchedule = ({ payload, response }) => {
        setSearchValue("")
        props.createToast({ title: intl.formatMessage({ id: "msg_deleted" }), type: TOAST_SUCCESS, id: "msg_doc_type_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (scheduleId) => {
        return MySwal.fire({
            title: intl.formatMessage({ id: "lb_confirmation" }),
            text: intl.formatMessage({ id: "msg_doc_type_delete_alert" }),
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
                props.deleteSchedule(scheduleId, handleDeletedSchedule)
            }
        })
    }

    const getColumns = () => {
        return [
            {
                name: <FormattedMessage id="dt_bh_title" />,
                selector: "title",
                sortable: true,
                minWidth: "250px",
                cell: (row) => <span className="d-block font-weight-bold">{row.title}</span>
            },
            {
                minWidth: "110px",
                name: <FormattedMessage id="dt_bh_effective_from" />,
                selector: "effective_from"
            },
            {
                minWidth: "110px",
                name: <FormattedMessage id="dt_bh_effective_to" />,
                selector: "effective_to"
            },
            {
                name: <FormattedMessage id="dt_bh_day_name" />,
                selector: "day_name"
            },
            {
                minWidth: "110px",
                name: <FormattedMessage id="dt_bh_selector" />,
                selector: "selector",
                cell: (row) => <FormattedMessage id={`lb_bh_selector_${row.selector.toLowerCase()}`} />
            },
            {
                name: <FormattedMessage id="dt_bh_active" />,
                selector: "active",
                sortable: true,
                minWidth: "150px",
                cell: (row) => {
                    return (
                        <Badge color={row.active ? "light-success" : "light-danger"} pill>
                            {row.active ? <FormattedMessage id="dt_bh_active_true" /> : <FormattedMessage id="dt_bh_active_false" />}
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
                            <Link to={`${ROUTE_SYSTEM_SCHEDULES}/${row.id}`} id={`sbh_edit_${row.id}`}>
                                <Edit2 size={17} className="" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`sbh_edit_${row.id}`}>
                                <FormattedMessage id="tt_bh_edit" />
                            </UncontrolledTooltip>

                            {row.selector !== "DEFAULT" && (
                                <>
                                    <Link to="#" onClick={() => handleConfirmText(row.id)} id={`sbh_cancel_${row.id}`}>
                                        <X size={17} className="ml-1" />
                                    </Link>
                                    <UncontrolledTooltip placement="top" target={`sbh_cancel_${row.id}`}>
                                        <FormattedMessage id="tt_bh_delete" />
                                    </UncontrolledTooltip>
                                </>
                            )}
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
            updatedData = props.schedules.data.filter((item) => {
                console.log(item)
                const startsWith =
                    item.title.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.effective_from?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.effective_to?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.day_name?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.selector.toLowerCase().toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.title.toLowerCase().includes(value.toLowerCase()) ||
                    item.effective_from?.toLowerCase().includes(value.toLowerCase()) ||
                    item.effective_to?.toLowerCase().includes(value.toLowerCase()) ||
                    item.day_name?.toLowerCase().includes(value.toLowerCase()) ||
                    item.selector.toLowerCase().includes(value.toLowerCase())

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
                breadCrumbTitle={intl.formatMessage({ id: "system_schedules" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbActive={intl.formatMessage({ id: "system_schedules" })}
            />

            <ToastShowcase />

            <Card>
                <Row className="justify-content-start mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={`${ROUTE_SYSTEM_SCHEDULES}/${0}`} className="btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ml-50">
                                    <FormattedMessage id="btn_new_schedule" />
                                </span>
                            </Link>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" size="lg" />}>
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
                        expandableRows
                        expandOnRowClicked
                        expandableRowsComponent={<ExpandableTable />}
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
                                pageCount={searchValue.length ? filteredData.length / perPage : props.schedules.data.length / perPage || 1}
                                recordCount={searchValue.length ? filteredData.length : props.schedules.data.length}
                            />
                        )}
                        data={searchValue.length ? filteredData : props.schedules.data}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    schedules: state.schedules,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadSchedules: () => dispatch(loadSchedules()),
    deleteSchedule: (scheduleId, callback) => dispatch(deleteSchedule(scheduleId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(BusinessHours)
