// ** React Imports
import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'

// ** MUI Imports
import { Box, Card, IconButton, LinearProgress, Typography, Tooltip } from '@mui/material'

// ** Extensions Imports
import { format, parse } from 'date-fns'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteSchedule, loadSchedules } from 'src/store/app/schedules'
import { DF_TIME, DF_H24M } from 'src/utility/formats'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_SCHEDULES } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGrid from 'src/views/pages/data-grid/DataGrid'

const BusinessHours = () => {
    // ** States
    const schedules = useSelector(state => state.schedules.data)
    const api = useSelector(state => state.api)
    const dispatch = useDispatch()
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 7, page: 0 })

    useEffect(() => {
        dispatch(loadSchedules())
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
                dispatch(deleteSchedule(scheduleId, handleDeletedSchedule))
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
                    {row.work_hours?.map((hours, index) => (
                        <Box key={`wh_${index}`} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'start', color: 'secondary' }}>
                            <Typography variant='body2'>
                                {format(parse(hours.start_time, DF_TIME, new Date()), DF_H24M, new Date())}
                            </Typography>
                            <Typography variant='body2' sx={{ mx: 1 }}>
                                {t('lb_to')}
                            </Typography>
                            <Typography variant='body2'>
                                {format(parse(hours.end_time, DF_TIME, new Date()), DF_H24M, new Date())}
                            </Typography>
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
                {api.loading && <LinearProgress />}
                <DataGrid
                    columns={columns}
                    rows={searchValue.length ? filteredData : schedules}
                    rowHeight={72}
                    paginationModel={paginationModel}
                    setPaginationModel={setPaginationModel}
                    toolbar={{
                        value: searchValue,
                        buttons: [{ label: t('btn_new_schedule'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_SCHEDULES}/${0}` }],
                        clearSearch: () => filterData(schedules, '', setSearchValue, setFilteredData),
                        onChange: event => filterData(schedules, event.target.value, setSearchValue, setFilteredData)
                    }}
                />
            </Card>
        </Fragment>
    )
}

export default BusinessHours
