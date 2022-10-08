// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, List, PhoneCall, Plus } from "react-feather"
import { Card, Col, Input, Row, UncontrolledTooltip } from "reactstrap"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { deleteCustomer, loadCustomers } from "@store/customers"
import { overlayColor } from "@utils"
import { ROUTE_CUSTOMERS_GROUPS, ROUTE_CUSTOMERS } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 10

const Customers = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        props.loadCustomers()
    }, [])

    const getColumns = () => {
        return [
            {
                maxWidth: "50px",
                cell: (row, index) => (
                    <span className="d-block font-weight-bold">{/*prettier-ignore */ (currentPage * perPage) + (index + 1)}</span>
                )
            },
            {
                name: <Trans i18nKey="dt_c_name" />,
                selector: (row) => row.name,
                sortable: true
            },
            {
                maxWidth: "200px",
                name: <Trans i18nKey="dt_c_contact_number" />,
                selector: (row) => row.contact_number,
                sortable: true,
                cell: (row) => (
                    <span>
                        <PhoneCall size="12" /> {row.contact_number}
                    </span>
                )
            },
            {
                name: <Trans i18nKey="dt_c_email" />,
                selector: (row) => row.email,
                sortable: true
            },
            {
                name: <Trans i18nKey="dt_cg_name" />,
                selector: (row) => row.group_name,
                sortable: true
            },
            // {
            //     name: <Trans i18nKey="dt_c_notes" />,
            //     selector: (row) => row.notes,
            //     sortable: true
            // },
            {
                name: <Trans i18nKey="dt_actions" />,
                allowOverflow: true,
                cell: (row) => {
                    return (
                        <div className="column-action d-flex">
                            <Link to={`${ROUTE_CUSTOMERS}/${row.id}`} id={`c_view_${row.id}`}>
                                <Edit2 size={17} />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`c_view_${row.id}`}>
                                <Trans i18nKey="tt_c_edit" />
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
            updatedData = props.customers.data.filter((item) => {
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
            <Breadcrumbs title={t("customers")} data={[{ title: t("customers") }]} />

            <Card className="pb-3">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to={ROUTE_CUSTOMERS_GROUPS} className="btn btn-primary">
                                <List size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_customer_groups" />
                                </span>
                            </Link>
                            <Link to={`${ROUTE_CUSTOMERS}/${0}`} className="ms-2 btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    {t()}
                                    <Trans i18nKey="btn_new_customer" />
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
                                        searchValue.length ? filteredData.length / perPage : props.customers.data.length / perPage || 1
                                    }
                                    recordCount={searchValue.length ? filteredData.length : props.customers.data.length}
                                />
                            )}
                            data={searchValue.length ? filteredData : props.customers.data}
                        />
                    </div>
                </UILoader>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    customers: state.customers,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadCustomers: () => dispatch(loadCustomers()),
    deleteCustomer: (customerId, callback) => dispatch(deleteCustomer(customerId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Customers)
