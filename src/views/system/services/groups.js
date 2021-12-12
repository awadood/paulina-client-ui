// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { FormattedMessage, useIntl } from "react-intl"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import { Badge, Button, Card, Col, Input, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import GroupModalForm from "./GroupModalForm"
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase from "@src/utility/toast-showcase"
import CustomPagination from "@src/utility/datatable/CustomPagination"
import { deleteServiceGroup, loadServiceGroups } from "@store/services"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25

const ServiceGroups = (props) => {
    // ** States
    const intl = useIntl()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const [formModal, setFormModal] = useState(false)
    const [serviceGroup, setServiceGroup] = useState()

    useEffect(() => {
        props.loadServiceGroups()
    }, [])

    const handleDeleteServiceGroup = ({ payload, response }) => {
        setSearchValue("")
        props.createToast({ title: intl.formatMessage({ id: "msg_deleted" }), type: TOAST_SUCCESS, id: "msg_service_group_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (serviceGroupId) => {
        return MySwal.fire({
            title: intl.formatMessage({ id: "lb_confirmation" }),
            text: intl.formatMessage({ id: "msg_service_group_delete_alert" }),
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
                props.deleteServiceGroup(serviceGroupId, handleDeleteServiceGroup)
            }
        })
    }

    const displayModalForm = (serviceGroupId) => {
        const index = props.serviceGroups.data.findIndex((group) => {
            return group.id === serviceGroupId
        })
        setServiceGroup(index >= 0 ? props.serviceGroups.data[index] : null)
        setFormModal(true)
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
                name: <FormattedMessage id="dt_sg_name" />,
                selector: "name",
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.name}</span>
            },
            {
                name: <FormattedMessage id="dt_active" />,
                selector: "active",
                sortable: true,
                cell: (row) => {
                    return (
                        <Badge color={row.active ? "light-success" : "light-danger"} pill>
                            {row.active ? <FormattedMessage id="btn_no" /> : <FormattedMessage id="btn_yes" />}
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
                            <Link to="#" onClick={() => displayModalForm(row.id)} id={`ssg_view_${row.id}`}>
                                <Edit2 size={17} className="" />
                            </Link>
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`ssg_cancel_${row.id}`}>
                                <X size={17} className="ml-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`ssg_view_${row.id}`}>
                                <FormattedMessage id="tt_sg_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`ssg_cancel_${row.id}`}>
                                <FormattedMessage id="tt_sg_delete" />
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
            updatedData = props.serviceGroups.data.filter((item) => {
                const startsWith = item.name.toLowerCase().startsWith(value.toLowerCase())

                const includes = item.name.toLowerCase().includes(value.toLowerCase())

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
                breadCrumbTitle={intl.formatMessage({ id: "btn_service_groups" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title={intl.formatMessage({ id: "system_services" })}
                breadCrumbParent2Link={ROUTE_SYSTEM_SERVICES}
                breadCrumbActive={intl.formatMessage({ id: "btn_service_groups" })}
            />

            <ToastShowcase />

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" onClick={() => displayModalForm()}>
                                <Plus size={15} />
                                <span className="align-middle ml-50">
                                    <FormattedMessage id="btn_new_service_group" />
                                </span>
                            </Button>
                            <GroupModalForm
                                formModal={formModal}
                                setFormModal={setFormModal}
                                serviceGroup={serviceGroup}
                                setSearchValue={setSearchValue}
                            />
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
                        data={searchValue.length ? filteredData : props.serviceGroups.data}
                        paginationComponent={() => (
                            <CustomPagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                pageCount={
                                    searchValue.length ? filteredData.length / perPage : props.serviceGroups.data.length / perPage || 1
                                }
                                recordCount={searchValue.length ? filteredData.length : props.serviceGroups.data.length}
                            />
                        )}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    serviceGroups: state.services.groups,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadServiceGroups: () => dispatch(loadServiceGroups()),
    deleteServiceGroup: (serviceId, callback) => dispatch(deleteServiceGroup(serviceId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(ServiceGroups)
