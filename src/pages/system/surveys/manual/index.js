// ** React Imports
import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { connect } from 'react-redux'

// ** MUI Imports
import { Box, Card, IconButton, LinearProgress, Tooltip, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
// import DetailModalForm from "./DetailModalForm"
// import SummaryModalForm from "./SummaryModalForm"
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteQuestionnaire, loadQuestionnaires } from 'src/store/app/questionnaires'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_QUESTIONNAIRES, ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM_SERVICES_GROUPS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const data = [
    {
        responsive_id: '',
        id: 1,
        serial: 1,
        date: '12 Oct 2021',
        summary: 'We need to improve on hair color.',
        positive_comments: 55,
        complaints: 3,
        suggestions: 1,
        unattended_actions: 2
    },
    {
        responsive_id: '',
        id: 2,
        serial: 2,
        date: '25 Nov 2021',
        summary: 'Nothing special. All good report',
        positive_comments: 25,
        complaints: 1,
        suggestions: 2,
        unattended_actions: 0
    }
]

const ManualSurveys = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })

    useEffect(() => {
        props.loadQuestionnaires()
    }, [])

    const handleDeleteService = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = serviceId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_service_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteService(serviceId, handleDeleteService)
            }
        })
    }

    const columns = [
        {
            flex: 0.1,
            minWidth: 50,
            headerName: '',
            sortable: false,
            field: 'none',
            renderCell: ({ api, row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                    {(api.getRowIndexRelativeToVisibleRows(row.id) || 0) + 1 + paginationModel.pageSize * paginationModel.page}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('Date'),
            field: 'date',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.date}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('Summary'),
            field: 'summary',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.summary}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('Positive Comments'),
            field: 'positive_comments',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.positive_comments}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('Complaints'),
            field: 'complaints',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.complaints}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('Suggestions'),
            field: 'suggestions',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.suggestions}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('Unattended Actions'),
            field: 'unattended_actions',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.unattended_actions}
                </Typography>
            )
        },
        {
            flex: 0.7,
            minWidth: 120,
            headerName: t('dt_actions'),
            field: 'actions',
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={<Trans i18nKey='Add Detail to the summary' />}>
                            <IconButton size='small'>
                                <Icon icon='ic:baseline-plus' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='View Details' />}>
                            {/* `/system/questionnaires/summaries/${row.id}` */}
                            <IconButton size='small' onClick={() => handleConfirmText(row.id)}>
                                <Icon icon='tabler:eye' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='Remove Summary' />}>
                            <IconButton size='small' color='error' onClick={() => handleConfirmText(row.id)}>
                                <Icon icon='tabler:trash' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )
            }
        }
    ]

    return (
        <Fragment>
            {props.api.loading && <LinearProgress />}
            <DataGrid
                autoHeight
                disableColumnMenu
                disableSelectionOnClick
                columns={columns}
                rows={searchValue.length ? filteredData : props.questionnaires}
                paginationModel={paginationModel}
                onPaginationModelChange={setPaginationModel}
                pageSizeOptions={pageSizeOptions}
                components={{ Toolbar: DataGridToolbar }}
                componentsProps={{
                    toolbar: {
                        search: searchValue,
                        buttons: [
                            { label: t('btn_new_questionnaire'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_QUESTIONNAIRES}/${0}` }
                        ],
                        clearSearch: () => filterData(props.questionnaires, '', setSearchValue, setFilteredData),
                        onSearchChange: event => filterData(props.questionnaires, event.target.value, setSearchValue, setFilteredData)
                    }
                }}
            />
        </Fragment>
    )
}

const mapStateToProps = state => ({
    questionnaires: state.questionnaires.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadQuestionnaires: () => dispatch(loadQuestionnaires()),
    deleteQuestionnaire: (serviceId, callback) => dispatch(deleteQuestionnaire(serviceId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(ManualSurveys)
