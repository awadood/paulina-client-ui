// ** React Imports
import { Fragment, useState, useEffect } from "react"

// ** Third Party Components
import ReactPaginate from "react-paginate"
import { ArrowRightCircle, ChevronDown, Edit2, Plus, X } from "react-feather"
import DataTable from "react-data-table-component"
import { Link } from "react-router-dom"
import { Badge, Card, Col, ListGroup, ListGroupItem, Row, UncontrolledTooltip } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"
import { AbilityContext } from "../../../utility/context/Can"
import Api from "../../../utility/Api"
import ToastContent from "../../../@core/components/toastContents/ToastContent"
import { Slide, toast } from "react-toastify"
import UILoader from "../../../@core/components/ui-loader"
import Spinner from "reactstrap/lib/Spinner"
import DeleteButton from "./DeleteButton"

const status = {
    1: { title: "Current", color: "light-primary" },
    2: { title: "Professional", color: "light-success" },
    3: { title: "Rejected", color: "light-danger" },
    4: { title: "Resigned", color: "light-warning" },
    5: { title: "Applied", color: "light-info" }
}

export const getColumns = (deleteSchedule) => {
    const columns = [
        {
            name: "Title",
            selector: "title",
            sortable: true,
            minWidth: "250px",
            cell: (row) => <span className="d-block font-weight-bold">{row.title}</span>
        },
        {
            name: "From",
            selector: "from"
        },
        {
            name: "To",
            selector: "to"
        },
        {
            name: "Day Name",
            selector: "day_name"
        },
        {
            name: "Selector",
            selector: "selector"
        },
        {
            name: "Status",
            selector: "status",
            sortable: true,
            minWidth: "150px",
            cell: (row) => {
                return (
                    // <Badge color={status[row.status].color} pill>
                    //     {status[row.status].title}
                    // </Badge>
                    "data invalid"
                )
            }
        },
        {
            name: "Actions",
            allowOverflow: true,
            cell: (row) => {
                return (
                    <div className="column-action d-flex align-items-center">
                        <Link to={`/system/business-hours/schedule/${row.id}`} id={`sbh_edit_${row.id}`}>
                            <Edit2 size={17} className="" />
                        </Link>
                        <DeleteButton {...{ row, deleteSchedule }} />
                        <UncontrolledTooltip placement="top" target={`sbh_edit_${row.id}`}>
                            Update Business Hours
                        </UncontrolledTooltip>
                        <UncontrolledTooltip placement="top" target={`sbh_cancel_${row.id}`}>
                            Disable Business Hours
                        </UncontrolledTooltip>
                    </div>
                )
            }
        }
    ]
    return columns
}

const data = [
    {
        responsive_id: "",
        id: 1,
        title: "Standard Working Hours",
        from: "",
        to: "",
        day_name: "",
        selector: "Default",
        status: 2,
        work_hours: [{ id: 1, start_time: "09:00", end_time: "17:00" }]
    },
    {
        responsive_id: "",
        id: 2,
        title: "Fridays",
        from: "",
        to: "",
        day_name: "FRIDAY",
        selector: "Day",
        status: 2,
        work_hours: [{ id: 2, start_time: "14:00", end_time: "22:00" }]
    },
    {
        responsive_id: "",
        id: 3,
        title: "Ramadhan Timing",
        from: "21 Oct 2021",
        to: "21 Nov 2021",
        day_name: "",
        selector: "Date",
        status: 5,
        work_hours: [
            { id: 3, start_time: "11:00", end_time: "16:00" },
            { id: 4, start_time: "20:00", end_time: "00:00" }
        ]
    }
]

const NoDataComponent = (props) => {
    return (
        <div className="d-flex justify-content-center">
            <div className="p-3">There are no records to display</div>
        </div>
    )
}
const NoDataComponentLoading = (props) => {
    return (
        <div className="d-flex justify-content-center">
            <div className="p-3"></div>
        </div>
    )
}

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

const BusinessHours = () => {
    // ** State
    const [currentPage, setCurrentPage] = useState(0)
    const [isLoading, setIsLoading] = useState(false)
    // fetching schedules
    const [schedules, setSchedules] = useState([])

    const deleteSchedule = (scheduleId, cb) => {
        Api.delete(`/schedules/${scheduleId}`)
            .then((res) => {
                if (res.status === 204) {
                    setSchedules(schedules.filter((schedule) => schedule.id !== scheduleId))
                }
                cb(true)
            })
            .catch((err) => {
                setTimeout(() => {
                    toast.error(
                        <ToastContent color="error" message={(err && err.data && err.data.message) || "Something went wrong"} title="Error" />,
                        {
                            transition: Slide,
                            hideProgressBar: true,
                            autoClose: 2000
                        }
                    )
                    cb(false)
                }, 3000)
            })
    }
    useEffect(() => {
        setIsLoading(true)
        Api.get("/schedules")
            .then((res) => {
                setSchedules(res.data)
                setIsLoading(false)
            })
            .catch((err) => {
                toast.error(<ToastContent color="error" message={(err && err.data && err.data.message) || "Something went wrong"} title="Error" />, {
                    transition: Slide,
                    hideProgressBar: true,
                    autoClose: 2000
                })
                setTimeout(() => {
                    setSchedules(data)
                    setIsLoading(false)
                }, 2000)
            })
    }, [])
    // ** Function to handle filter
    const handlePagination = (page) => {
        setCurrentPage(page.selected)
    }

    // ** Custom Pagination
    const CustomPagination = () => (
        <ReactPaginate
            previousLabel={""}
            nextLabel={""}
            forcePage={currentPage}
            onPageChange={(page) => handlePagination(page)}
            pageCount={data.length / 10 || 1}
            breakLabel={"..."}
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName={"active"}
            pageClassName={"page-item"}
            nextLinkClassName={"page-link"}
            nextClassName={"page-item next"}
            previousClassName={"page-item prev"}
            previousLinkClassName={"page-link"}
            pageLinkClassName={"page-link"}
            breakClassName="page-item"
            breakLinkClassName="page-link"
            containerClassName={"pagination react-paginate separated-pagination pagination-sm justify-content-end pr-1"}
        />
    )

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Business Hours"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbActive="Business Hours"
            />
            <Card>
                <Row className="justify-content-start mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Link to="/system/business-hours/schedule" className="btn btn-primary">
                                <Plus size={15} />
                                <span className="align-middle ml-50">New Schedule</span>
                            </Link>
                        </div>
                    </Col>
                </Row>
                <UILoader blocking={isLoading} loader={<Spinner color="secondary" className="reload-spinner" />}>
                    <DataTable
                        noDataComponent={isLoading ? <NoDataComponentLoading /> : <NoDataComponent />}
                        noHeader
                        pagination
                        data={schedules}
                        expandableRows
                        columns={getColumns(deleteSchedule)}
                        paginationPerPage={10}
                        expandOnRowClicked
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationDefaultPage={currentPage + 1}
                        expandableRowsComponent={<ExpandableTable />}
                        paginationComponent={CustomPagination}
                    />
                </UILoader>
            </Card>
        </Fragment>
    )
}

export default BusinessHours
