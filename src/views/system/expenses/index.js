// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, Plus, X } from "react-feather"
import { Badge, Button, Card, Col, Input, Row, Spinner, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import ExpenseModalForm from "./ExpenseModalForm"
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import ToastShowcase, { TOAST_SUCCESS } from "@src/views/util/toast-showcase"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { deleteExpense, loadExpenses } from "@store/expenses"
import { createToast } from "@store/toasts"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const perPage = 25

const Expenses = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const [formModal, setFormModal] = useState(false)
    const [expense, setExpense] = useState()

    useEffect(() => {
        props.loadExpenses()
    }, [])

    const handleDeleteExpense = (/*{ payload, response }*/) => {
        setSearchValue("")
        props.createToast({ title: t("msg_deleted"), type: TOAST_SUCCESS, id: "msg_expense_deleted" })
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (expenseId) => {
        return MySwal.fire({
            title: t("lb_confirmation"),
            text: t("msg_expense_delete_alert"),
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
                props.deleteExpense(expenseId, handleDeleteExpense)
            }
        })
    }

    const displayModalForm = (expenseId) => {
        const index = props.expenses.data.findIndex((group) => {
            return group.id === expenseId
        })
        setExpense(index >= 0 ? props.expenses.data[index] : null)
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
                name: <Trans i18nKey="dt_e_name" />,
                selector: "name",
                sortable: true,
                cell: (row) => <span className={row.active ? "" : "text-danger strikethrough"}>{row.name}</span>
            },
            {
                name: <Trans i18nKey="dt_e_description" />,
                selector: "description",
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
                            <Link to="#" onClick={() => displayModalForm(row.id)} id={`se_view_${row.id}`}>
                                <Edit2 size={17} className="" />
                            </Link>
                            <Link to="#" onClick={() => handleConfirmText(row.id)} id={`se_cancel_${row.id}`}>
                                <X size={17} className="ml-1" />
                            </Link>
                            <UncontrolledTooltip placement="top" target={`se_view_${row.id}`}>
                                <Trans i18nKey="tt_e_edit" />
                            </UncontrolledTooltip>
                            <UncontrolledTooltip placement="top" target={`se_cancel_${row.id}`}>
                                <Trans i18nKey="tt_e_delete" />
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
            updatedData = props.expenses.data.filter((item) => {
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
            <Breadcrumbs title={t("system_expenses")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("system_expenses") }]} />

            <ToastShowcase />

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" onClick={() => displayModalForm()}>
                                <Plus size={15} />
                                <span className="align-middle ml-50">
                                    <Trans i18nKey="btn_new_expense" />
                                </span>
                            </Button>
                            <ExpenseModalForm
                                formModal={formModal}
                                setFormModal={setFormModal}
                                expense={expense}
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
                                placeholder={t("lb_search")}
                                onChange={handleFilter}
                            />
                        </UILoader>
                    </Col>
                </Row>

                <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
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
                            data={searchValue.length ? filteredData : props.expenses.data}
                            paginationComponent={() => (
                                <CustomPagination
                                    currentPage={currentPage}
                                    setCurrentPage={setCurrentPage}
                                    pageCount={searchValue.length ? filteredData.length / perPage : props.expenses.data.length / perPage || 1}
                                    recordCount={searchValue.length ? filteredData.length : props.expenses.data.length}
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
    expenses: state.expenses,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadExpenses: () => dispatch(loadExpenses()),
    deleteExpense: (expenseId, callback) => dispatch(deleteExpense(expenseId, callback)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(Expenses)
