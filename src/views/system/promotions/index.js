// ** React Imports
import { Fragment, useState, useEffect } from "react"
import DataTable from "react-data-table-component"
import { ChevronDown, Eye, Plus, RotateCw, StopCircle } from "react-feather"
import { Badge, Card, Col, Input, Row, UncontrolledTooltip } from "reactstrap"
import { Link, useNavigate } from "react-router-dom"
import { Trans, useTranslation } from "react-i18next"

// ** Source Imports
import { data } from "./data"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
//import { serviceFetchPromotions } from "@src/service/promotion.service"
import Breadcrumbs from "@src/views/util/breadcrumbs"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { ROUTE_SYSTEM_PROMOTIONS_PROMOTION, ROUTE_SYSTEM } from "@src/router/routes/Modules"
import { overlayColor } from "@utils"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25
const status = {
    Scheduled: "light-warning",
    Ongoing: "light-info",
    Completed: "light-success",
    Canceled: "light-danger"
}

const Promotions = (props) => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const navigate = useNavigate()
    const { t } = useTranslation()

    useEffect(() => {
        //serviceFetchPromotions(dispatch)
    }, [])

    const getColumns = () => {
        return [
            {
                maxWidth: "50px",
                cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
            },
            {
                name: "Description",
                sortable: true,
                minWidth: "400px",
                cell: (row) => <span>{row.description}</span>
            },
            {
                name: <Trans i18nKey="Start" />,
                selector: (row) => row.from,
                sortable: true,
                minWidth: "130px"
            },
            {
                name: <Trans i18nKey="End" />,
                selector: (row) => row.to,
                sortable: true,
                minWidth: "130px"
            },

            {
                name: <Trans i18nKey="Times Used" />,
                selector: (row) => row.times_used,
                sortable: true,
                minWidth: "150px"
            },
            {
                name: <Trans i18nKey="Status" />,
                sortable: true,
                minWidth: "130px",
                cell: (row) => {
                    return (
                        <Badge color={status[row.status]} pill>
                            {row.status}
                        </Badge>
                    )
                }
            },
            {
                name: <Trans i18nKey="Actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex">
                            <Link to={`/system/promotions/${row.id}`} id={`sp_view_${row.id}`}>
                                <Eye size={17} className="me-1" />
                            </Link>
                            <Link to={`/system/promotions/${row.id}`} id={`sp_renew_${row.id}`}>
                                <RotateCw size={17} className="me-1" />
                            </Link>
                            <Link to={`/system/promotions/${row.id}`} id={`sp_stop_${row.id}`}>
                                <StopCircle size={17} className="me-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`sp_view_${row.id}`}>
                                <Trans i18nKey="tt_pr_view" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`sp_renew_${row.id}`}>
                                <Trans i18nKey="tt_pr_renew" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`sp_stop_${row.id}`}>
                                <Trans i18nKey="tt_pr_stop" />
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
            updatedData = data.filter((item) => {
                const startsWith =
                    item.id.toString().startsWith(value.toLowerCase()) ||
                    item.description.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.from.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.to.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.times_used.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.status.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.description.toLowerCase().includes(value.toLowerCase()) ||
                    item.from.toLowerCase().includes(value.toLowerCase()) ||
                    item.to.toLowerCase().includes(value.toLowerCase()) ||
                    item.times_used.toLowerCase().includes(value.toLowerCase()) ||
                    item.status.toLowerCase().includes(value.toLowerCase())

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
            <Breadcrumbs title={t("Promotions")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("Promotions") }]} />

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={`${ROUTE_SYSTEM_PROMOTIONS_PROMOTION}/0`} className="btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_new_promotion" />
                                </span>
                            </Link>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1 pb-50" md="6" sm="12">
                        <UILoader blocking={false /*props.api.loading*/} overlayColor={overlayColor} loader={<GrowSpinner />}>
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
                        data={searchValue.length ? filteredData : data}
                        paginationComponent={() => (
                            <CustomPagination
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                pageCount={searchValue.length ? filteredData.length / perPage : data.length / perPage || 1}
                                recordCount={searchValue.length ? filteredData.length : data.length}
                            />
                        )}
                    />
                </div>
            </Card>
        </Fragment>
    )
}

export default Promotions
