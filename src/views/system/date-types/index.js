// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import { Badge, Button, Card, Col, Input, Row, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import DateTypeModalForm from "./DateTypeModalForm"
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { deleteDateType, loadDateTypes } from "@store/date-types"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25

const DateTypes = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const [formModal, setFormModal] = useState(false)
    const [dateType, setdDateType] = useState()

    useEffect(() => {
        props.loadDateTypes()
    }, [])

    const handleDeletedDateType = (/*{ payload, response }*/) => {
        setSearchValue("")
        toast.success(t("msg_deleted"))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (serviceId) => {
        return MySwal.fire({
            title: t("lb_confirmation"),
            text: t("msg_date_type_delete_alert"),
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
                props.deleteDateType(serviceId, handleDeletedDateType)
            }
        })
    }

    const displayModalForm = (dateTypeId) => {
        const index = props.dateTypes.data.findIndex((group) => {
            return group.id === dateTypeId
        })
        setdDateType(index >= 0 ? props.dateTypes.data[index] : null)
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
                name: <Trans i18nKey="dt_date_title" />,
                selector: (row) => row.title,
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.title}</span>
            },
            {
                name: <Trans i18nKey="dt_active" />,
                selector: (row) => row.active,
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
                        <div className="column-action d-flex">
                            <Button color="flat-none" onClick={() => displayModalForm(row.id)} id={`sd_view_${row.id}`} className="btn-icon">
                                <Edit2 size={17} />
                            </Button>
                            <Button
                                color="flat-none"
                                onClick={() => handleConfirmText(row.id)}
                                id={`sd_cancel_${row.id}`}
                                className="btn-icon"
                            >
                                <X size={17} color={"light-success"} />
                            </Button>
                            <UncontrolledTooltip placement="top" target={`sd_view_${row.id}`}>
                                <Trans i18nKey="tt_date_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`sd_cancel_${row.id}`}>
                                <Trans i18nKey="tt_date_delete" />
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
            updatedData = props.dateTypes.data.filter((item) => {
                const startsWith = item.title.toLowerCase().startsWith(value.toLowerCase())

                const includes = item.title.toLowerCase().includes(value.toLowerCase())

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
                title={t("system_date_types")}
                data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("system_date_types") }]}
            />
            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" onClick={() => displayModalForm()}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_new_date_type" />
                                </span>
                            </Button>
                            <DateTypeModalForm
                                formModal={formModal}
                                setFormModal={setFormModal}
                                dateType={dateType}
                                setSearchValue={setSearchValue}
                            />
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
                            data={searchValue.length ? filteredData : props.dateTypes.data}
                            paginationComponent={() => (
                                <CustomPagination
                                    currentPage={currentPage}
                                    setCurrentPage={setCurrentPage}
                                    pageCount={
                                        searchValue.length ? filteredData.length / perPage : props.dateTypes.data.length / perPage || 1
                                    }
                                    recordCount={searchValue.length ? filteredData.length : props.dateTypes.data.length}
                                />
                            )}
                        />
                    </div>
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    dateTypes: state.dateTypes,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadDateTypes: () => dispatch(loadDateTypes()),
    deleteDateType: (serviceId, callback) => dispatch(deleteDateType(serviceId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(DateTypes)
