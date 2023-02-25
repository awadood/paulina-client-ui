// ** React Imports
import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports

// ** Source Imports

const IncomeStatement = () => {
    // ** States
    const [currentPage, setCurrentPage] = useState(0)
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {}, [])

    return <Fragment>income statement</Fragment>
}

export default IncomeStatement
