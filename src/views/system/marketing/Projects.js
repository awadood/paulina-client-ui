// ** React Imports
import { Fragment, useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { Trans, useTranslation } from "react-i18next"
import { ChevronDown, Edit2, List, Plus, X } from "react-feather"
import { Button, Card, Col, Input, Row, UncontrolledTooltip } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner } from "@src/views/util/spinner"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import ProjectModalForm from "./ProjectModalForm"
import { deleteService, loadServices } from "@store/services"
import { overlayColor } from "@utils"
import { ROUTE_SYSTEM_SERVICES_GROUPS, ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes/Modules"

// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"

const data = [
    {
        responsive_id: "",
        id: 1,
        serial: 1,
        name: "Project One",
        date: "50ml",
        total_expense: 17860,
        notes: "there is no need."
    },
    {
        responsive_id: "",
        id: 2,
        serial: 2,
        name: "Project Two",
        date: "50ml",
        total_expense: 8763,
        notes: "there is no need."
    }
]

const perPage = 10

const Projects = (props) => {
    // ** States
    const { t } = useTranslation()
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const [formModal, setFormModal] = useState(false)
    const [project, setProject] = useState()

    useEffect(() => {
        //serviceFetchProjects(dispatch)
    }, [])

    const displayModalForm = (projectId) => {
        const index = props.projects.data.findIndex((group) => {
            return group.id === projectId
        })
        setProject(index >= 0 ? props.projects.data[index] : null)
        setFormModal(true)
    }

    const getColumns = () => [
        {
            maxWidth: "50px",
            cell: (row) => <span className="d-block font-weight-bold">{row.serial}</span>
        },
        {
            name: <Trans i18nKey="dt_smp_prj_name" />,
            selector: (row) => row.name,
            sortable: true
        },
        {
            name: <Trans i18nKey="dt_smp_prj_date" />,
            selector: (row) => row.date,
            sortable: true
        },
        {
            name: <Trans i18nKey="dt_smp_prj_total_expense" />,
            selector: (row) => row.total_expense,
            sortable: true
        },
        {
            name: <Trans i18nKey="dt_smp_prj_notes" />,
            selector: (row) => row.notes,
            sortable: true
        },
        {
            name: <Trans i18nKey="dt_actions" />,
            allowOverflow: true,
            cell: (row) => {
                return (
                    <div className="column-action d-flex">
                        <Link to={`#${row.id}`} id={`mp_edit_${row.id}`}>
                            <Edit2 size={17} className="ms-1" />
                        </Link>
                        <Link to={`#${row.id}`} id={`mp_cancel_${row.id}`}>
                            <X size={17} className="ms-1" />
                        </Link>
                        <UncontrolledTooltip placement="top" target={`mp_edit_${row.id}`}>
                            Update Project
                        </UncontrolledTooltip>
                        <UncontrolledTooltip placement="top" target={`mp_cancel_${row.id}`}>
                            Remove or Disable Project
                        </UncontrolledTooltip>
                    </div>
                )
            }
        }
    ]

    // ** Function to handle filter
    const handleFilter = (e) => {
        const value = e.target.value
        let updatedData = []
        setSearchValue(value)

        if (value.length) {
            updatedData = data.filter((item) => {
                const startsWith =
                    item.id.toString().startsWith(value.toLowerCase()) ||
                    item.name.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.date.toLowerCase().startsWith(value.toLowerCase()) ||
                    item.total_expense.toString().startsWith(value.toLowerCase()) ||
                    item.notes.toLowerCase().startsWith(value.toLowerCase())

                const includes =
                    item.id.toString().includes(value.toLowerCase()) ||
                    item.name.toLowerCase().includes(value.toLowerCase()) ||
                    item.date.toLowerCase().includes(value.toLowerCase()) ||
                    item.total_expense.toString().includes(value.toLowerCase()) ||
                    item.notes.toLowerCase().includes(value.toLowerCase())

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
            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Button color="primary" onClick={() => displayModalForm()}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">
                                    <Trans i18nKey="btn_new_m_project" />
                                </span>
                            </Button>
                            <ProjectModalForm
                                formModal={formModal}
                                setFormModal={setFormModal}
                                project={project}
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
                                // pageCount={searchValue.length ? filteredData.length / perPage : props.services.data.length / perPage || 1}
                                // recordCount={searchValue.length ? filteredData.length : props.services.data.length}
                                pageCount={searchValue.length ? filteredData.length / perPage : data.length / perPage || 1}
                                recordCount={searchValue.length ? filteredData.length : data.length}
                            />
                        )}
                        // data={searchValue.length ? filteredData : props.projects.data}
                        data={searchValue.length ? filteredData : data}
                    />
                </div>
            </Card>
        </Fragment>
    )
}
const mapStateToProps = (state) => ({
    projects: state.marketing,
    api: state.api
})

const mapDispatchToProps = (/*dispatch*/) => ({
    // loadMarketingProjects: () => dispatch(loadMarketingProjects())
})

export default connect(mapStateToProps, mapDispatchToProps)(Projects)
