// ** React Imports
import { forwardRef, Fragment, useEffect, useState } from "react"

// ** Third Party Components
import ReactPaginate from "react-paginate"
import { ChevronDown, Edit2, X } from "react-feather"
import { Card, Col, Input, Label, Row, UncontrolledTooltip } from "reactstrap"
import { Link } from "react-router-dom"
import { useDispatch } from "react-redux"

import { serviceFetchProjects } from "@src/service/marketing.service"
import Breadcrumbs from "@components/breadcrumbs"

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

const Questionnaires = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const dispatch = useDispatch()
    useEffect(() => {
        serviceFetchProjects(dispatch)
    }, [])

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

    // ** Function to handle Pagination
    const handlePagination = (page) => {
        setCurrentPage(page.selected)
    }

    // ** Custom Pagination
    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={currentPage}
            onPageChange={(page) => handlePagination(page)}
            pageCount={searchValue.length ? filteredData.length / 10 : data.length / 10 || 1}
            breakLabel="..."
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName="active"
            pageClassName="page-item"
            breakClassName="page-item"
            breakLinkClassName="page-link"
            nextLinkClassName="page-link"
            nextClassName="page-item next"
            previousClassName="page-item prev"
            previousLinkClassName="page-link"
            pageLinkClassName="page-link"
            breakClassName="page-item"
            breakLinkClassName="page-link"
            containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end pr-1 mt-1"
        />
    )

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="View Responses"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParentTitle2="Customer Feedback Forms"
                breadCrumbParentLink2="/system/questionnaires"
                breadCrumbActive="View Responses"
            />
            <Row>
                <span>hehehehehe</span>
            </Row>
        </Fragment>
    )
}

export default Questionnaires
