// ** React Imports
import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { connect } from 'react-redux'

// ** MUI Imports
import {
    Box,
    Card,
    Collapse,
    IconButton,
    LinearProgress,
    Paper,
    Table,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
    TableContainer,
    Typography,
    Tooltip
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

// ** Extensions Imports
import moment from 'moment'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteSchedule, loadSchedules } from 'src/store/app/schedules'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_SCHEDULES } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions } from 'src/views/pages/data-grid/DataGridToolbar'

const BusinessHours = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })

    useEffect(() => {
        props.loadSchedules()
    }, [])

    const handleDeletedSchedule = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = scheduleId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_doc_type_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteSchedule(scheduleId, handleDeletedSchedule)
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
            flex: 1.5,
            minWidth: 120,
            headerName: t('dt_bh_title'),
            field: 'title',
            renderCell: ({ row }) => (
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography variant='body2' sx={{ color: 'text.primary' }}>
                        {row.title}
                    </Typography>
                    {row.work_hours.map((hours, index) => (
                        <Box key={`wh_${index}`} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'start', color: 'secondary' }}>
                            <Typography variant='body2'>{moment(hours.start_time, 'HH:mm:ss').format('HH:mm')}</Typography>
                            <Typography variant='body2' sx={{ mx: 1 }}>
                                {t('lb_to')}
                            </Typography>
                            <Typography variant='body2'>{moment(hours.end_time, 'HH:mm:ss').format('HH:mm')}</Typography>
                        </Box>
                    ))}
                </Box>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_bh_effective_from'),
            field: 'effective_from',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.effective_from}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_bh_effective_to'),
            field: 'effective_to',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.effective_to}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_bh_day_name'),
            field: 'day_name',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.day_name}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_bh_selector'),
            field: 'selector',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    <Trans i18nKey={`lb_bh_selector_${row.selector.toLowerCase()}`} />
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_bh_active'),
            field: 'active',
            renderCell: ({ row }) => (
                <CustomChip
                    label={row.active ? t('dt_bh_active_true') : t('dt_bh_active_false')}
                    skin='light'
                    color={row.active ? 'success' : 'error'}
                />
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
                        <Tooltip title={<Trans i18nKey='tt_bh_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_SYSTEM_SCHEDULES}/${row.id}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        {row.selector !== 'DEFAULT' && (
                            <Tooltip title={<Trans i18nKey='tt_bh_delete' />}>
                                <IconButton size='small' color='error' onClick={() => handleConfirmText(row.id)}>
                                    <Icon icon='tabler:trash' fontSize={20} />
                                </IconButton>
                            </Tooltip>
                        )}
                    </Box>
                )
            }
        }
    ]

    return (
        <Fragment>
            <Breadcrumbs title={t('system_schedules')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                {props.api.loading && <LinearProgress />}
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : props.schedules}
                    rowHeight={72}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_schedule'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_SCHEDULES}/${0}` }],
                            clearSearch: () => filterData(props.schedules, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(props.schedules, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    schedules: state.schedules.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadSchedules: () => dispatch(loadSchedules()),
    deleteSchedule: (scheduleId, callback) => dispatch(deleteSchedule(scheduleId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(BusinessHours)
