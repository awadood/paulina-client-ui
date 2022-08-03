// ** React Imports
import { Fragment, useState, useEffect } from "react"
import DataTable from "react-data-table-component"
import { ChevronDown, Share, Printer, FileText, File, Grid, Copy, Plus } from "react-feather"
import { Card, UncontrolledButtonDropdown, DropdownToggle, DropdownMenu, DropdownItem, Input, Row, Col } from "reactstrap"
import { Link, useNavigate } from "react-router-dom"
import { Trans, useTranslation } from "react-i18next"

import { data, columns } from "./data"
//import { serviceFetchPromotions } from "@src/service/promotion.service"
import Breadcrumbs from "@src/views/util/breadcrumbs"
import CustomPagination from "@src/views/util/datatable/CustomPagination"
import { ROUTE_SYSTEM_PROMOTIONS_PROMOTION, ROUTE_SYSTEM } from "@src/router/routes/Modules"
// ** Style Imports
import "@styles/react/libs/tables/react-dataTable-component.scss"
const perPage = 25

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

    // ** Converts table to CSV
    function convertArrayOfObjectsToCSV(array) {
        let result

        const columnDelimiter = ","
        const lineDelimiter = "\n"
        const keys = Object.keys(data[0])

        result = ""
        result += keys.join(columnDelimiter)
        result += lineDelimiter

        array.forEach((item) => {
            let ctr = 0
            keys.forEach((key) => {
                if (ctr > 0) result += columnDelimiter

                result += item[key]

                ctr++
            })
            result += lineDelimiter
        })

        return result
    }

    // ** Downloads CSV
    function downloadCSV(array) {
        const link = document.createElement("a")
        let csv = convertArrayOfObjectsToCSV(array)
        if (csv === null) return

        const filename = "export.csv"

        if (!csv.match(/^data:text\/csv/i)) {
            csv = `data:text/csv;charset=utf-8,${csv}`
        }

        link.setAttribute("href", encodeURI(csv))
        link.setAttribute("download", filename)
        link.click()
    }

    return (
        <Fragment>
            <Breadcrumbs title={t("Promotions")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("Promotions") }]} />

            <Card>
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <UncontrolledButtonDropdown>
                                <DropdownToggle color="secondary" caret outline>
                                    <Share size={15} />
                                    <span className="align-middle ms-50">Export</span>
                                </DropdownToggle>
                                <DropdownMenu>
                                    <DropdownItem className="w-100">
                                        <Printer size={15} />
                                        <span className="align-middle ms-50">Print</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100" onClick={() => downloadCSV(data)}>
                                        <FileText size={15} />
                                        <span className="align-middle ms-50">CSV</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100">
                                        <Grid size={15} />
                                        <span className="align-middle ms-50">Excel</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100">
                                        <File size={15} />
                                        <span className="align-middle ms-50">PDF</span>
                                    </DropdownItem>
                                    <DropdownItem className="w-100">
                                        <Copy size={15} />
                                        <span className="align-middle ms-50">Copy</span>
                                    </DropdownItem>
                                </DropdownMenu>
                            </UncontrolledButtonDropdown>
                            <Link className="ms-2 btn btn-primary" to={`${ROUTE_SYSTEM_PROMOTIONS_PROMOTION}/0`}>
                                <Plus size={15} />
                                <span className="align-middle ms-50">{t("btn_new_promotion")}</span>
                            </Link>
                        </div>
                    </Col>
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <div className="d-flex mt-md-0 mt-1">
                            <Input
                                className="dataTable-filter mb-50"
                                type="text"
                                bsSize="sm"
                                id="search-input"
                                placeholder={t("lb_search")}
                                value={searchValue}
                                onChange={handleFilter}
                            />
                        </div>
                    </Col>
                </Row>

                <div className="react-dataTable">
                    <DataTable
                        noHeader
                        pagination
                        striped={true}
                        columns={columns}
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
