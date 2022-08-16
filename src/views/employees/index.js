// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, PhoneCall, Plus, X } from "react-feather"
import { Badge, Card, Col, Input, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { deleteEmployee, loadEmployees } from "@store/employees"
import { overlayColor } from "@utils"
import { ROUTE_EMPLOYEES, ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25
const colors = { SYSTEM_USER: "light-success", TERMINATED: "light-info", BLOCKED: "light-danger" }

const Employees = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadEmployees()
    }, [])

    const handleDeleteEmployee = (/* {payload, response} */) => {
        toast.success(t("msg_deleted"))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (serviceId) => {
        return MySwal.fire({
            title: t("lb_confirmation"),
            text: t("msg_employee_delete_alert"),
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
                props.deleteEmployee(serviceId, handleDeleteEmployee)
            }
        })
    }

    const getColumns = () => {
        return [
            {
                maxWidth: "150px",
                name: <Trans i18nKey="dt_emp_employee_number" />,
                selector: (row) => row.employee_number,
                sortable: true
            },
            {
                maxWidth: "400px",
                name: <Trans i18nKey="dt_emp_name" />,
                selector: (row) => row.name,
                sortable: true,
                cell: (row) => (
                    <div className="d-flex flex-column">
                        <span>{row.name}</span>
                        <span className="text-truncate text-primary mb-0 mt-25">
                            <PhoneCall size="12" /> {row.contact_number}
                        </span>
                    </div>
                )
            },
            {
                maxWidth: "175px",
                name: <Trans i18nKey="dt_emp_resident_id" />,
                selector: (row) => row.resident_id,
                sortable: true
            },
            {
                maxWidth: "125px",
                name: <Trans i18nKey="dt_emp_joining_date" />,
                selector: (row) => row.joining_date,
                sortable: true
            },
            {
                maxWidth: "150px",
                name: <Trans i18nKey="dt_emp_user_status_code" />,
                selector: (row) => row.user_status_code,
                sortable: true,
                cell: (row) => {
                    return (
                        row.user_status_code && (
                            <Badge color={colors[row.user_status_code]} pill>
                                <Trans i18nKey={`lb_emp_us_${row.user_status_code.toLowerCase()}`} />
                            </Badge>
                        )
                    )
                }
            },
            {
                name: <Trans i18nKey="dt_emp_termination_reason" />,
                selector: (row) => row.termination_reason,
                sortable: true
            },
            {
                maxWidth: "100px",
                name: <Trans i18nKey="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex align-items-center">
                            <Link to={`${ROUTE_EMPLOYEES}/${row.id}`} id={`emp_view_${row.id}`}>
                                <Edit2 size={17} />
                            </Link>
                            <Link to={`${ROUTE_EMPLOYEES}/profile/1`} id={`emp_view_${row.id}`}>
                                <Edit2 size={17} />
                            </Link>
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`emp_cancel_${row.id}`}>
                                <X size={17} className="ms-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`emp_view_${row.id}`}>
                                <Trans i18nKey="tt_emp_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`emp_cancel_${row.id}`}>
                                <Trans i18nKey="tt_emp_delete" />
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
            updatedData = props.employees.data.filter((item) => {
                const startsWith =
                    item.employee_number?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.resident_id.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.contact_number.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.joining_date?.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.termination_reason?.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.employee_number?.toLowerCase().includes(value.toLowerCase()) ||
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.contact_number.toLowerCase().includes(value.toLowerCase()) ||
                    item.resident_id.toLowerCase().includes(value.toLowerCase()) ||
                    item.joining_date?.toLowerCase().includes(value.toLowerCase()) ||
                    item.termination_reason?.toLowerCase().includes(value.toLowerCase())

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
            <Breadcrumbs title={t("employees")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("employees") }]} />

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={`${ROUTE_EMPLOYEES}/${0}`} className="btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_new_employee" />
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
                                    pageCount={
                                        searchValue.length ? filteredData.length / perPage : props.employees.data.length / perPage || 1
                                    }
                                    recordCount={searchValue.length ? filteredData.length : props.employees.data.length}
                                />
                            )}
                            data={searchValue.length ? filteredData : props.employees.data}
                        />
                    </div>
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    employees: state.employees,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadEmployees: () => dispatch(loadEmployees()),
    deleteEmployee: (employeeId, callback) => dispatch(deleteEmployee(employeeId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Employees)
