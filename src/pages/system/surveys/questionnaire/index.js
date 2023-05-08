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
// import QuestionnaireCollapseItem from "./QuestionnaireCollapseItem"
// import QuestionnaireModalForm from './QuestionnaireModalForm'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteQuestionnaire, loadQuestionnaires } from 'src/store/app/questionnaires'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_QUESTIONNAIRES } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const Questionnaires = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })

    useEffect(() => {
        props.loadQuestionnaires()
    }, [])

    const handleDeleteQuestionnaire = (/*{ payload, response }*/) => {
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
                props.deleteQuestionnaire(serviceId, handleDeleteQuestionnaire)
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
            headerName: t('dt_s_name'),
            field: 'name',
            renderCell: ({ row }) => {
                const color = row.active ? 'text.primary' : 'error.main'
                const textDecoration = row.active ? 'none' : 'line-through'
                return (
                    <Typography variant='body2' sx={{ color, textDecoration, ...longTextSx }}>
                        {row.name}
                    </Typography>
                )
            }
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_active'),
            field: 'active',
            renderCell: ({ row }) => <CustomChip label={row.active} skin='light' />
        },
        {
            flex: 0.7,
            minWidth: 120,
            headerName: t('dt_actions'),
            field: 'actions',
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={<Trans i18nKey='tt_s_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_SYSTEM_QUESTIONNAIRES}/${row.id}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_s_delete' />}>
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

export default connect(mapStateToProps, mapDispatchToProps)(Questionnaires)
