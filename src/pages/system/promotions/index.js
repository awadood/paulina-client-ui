// ** React Imports
import { Fragment, useState, useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import Link from 'next/link'

import { Box, Card, IconButton, Tooltip, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

// ** Source Imports
import { data } from './data'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM } from 'src/utility/routes'
import DataGridToolbar from 'src/views/pages/data-grid/DataGridToolbar'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

const status = {
    Scheduled: 'warning',
    Ongoing: 'info',
    Completed: 'success',
    Canceled: 'error'
}

const Promotions = props => {
    // ** States
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [pageSize, setPageSize] = useState(25)
    const { t } = useTranslation()

    useEffect(() => {
        //serviceFetchPromotions(dispatch)
    }, [])

    const columns = [
        {
            flex: 0.1,
            minWidth: 50,
            headerName: '',
            sortable: false,
            field: 'serial',
            renderCell: params => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {params.row.serial}
                </Typography>
            )
        },
        {
            flex: 1.5,
            minWidth: 120,
            headerName: 'Description',
            field: 'description',
            renderCell: params => (
                <Typography variant='body2' sx={{ color: 'text.primary', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {params.row.description}
                </Typography>
            )
        },
        {
            flex: 0.35,
            minWidth: 120,
            headerName: 'Start',
            field: 'from',
            renderCell: params => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {params.row.from}
                </Typography>
            )
        },
        {
            flex: 0.35,
            minWidth: 120,
            headerName: 'End',
            field: 'to',
            renderCell: params => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {params.row.to}
                </Typography>
            )
        },
        {
            flex: 0.5,
            minWidth: 80,
            headerName: 'Times Used',
            field: 'times_used',
            renderCell: params => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {params.row.times_used}
                </Typography>
            )
        },
        {
            flex: 0.5,
            minWidth: 80,
            headerName: 'Status',
            field: 'status',
            renderCell: params => <CustomChip label={params.row.status} skin='light' color={status[params.row.status]} />
        },
        {
            flex: 0.5,
            minWidth: 140,
            field: 'actions',
            headerName: t('dt_actions'),
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={<Trans i18nKey='tt_pr_view' />}>
                            <IconButton size='small' onClick={() => dispatch(deleteInvoice(row.id))}>
                                <Icon icon='tabler:eye' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_pr_renew' />}>
                            <IconButton size='small' component={Link} href={`/apps/invoice/preview/${row.id}`}>
                                <Icon icon='lucide:refresh-cw' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_pr_stop' />}>
                            <IconButton size='small' component={Link} href={`/apps/invoice/preview/${row.id}`}>
                                <Icon icon='carbon:stop-outline' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )
            }
        }
    ]

    const testClick = () => {
        console.log('i am clicked')
    }

    return (
        <Fragment>
            <Breadcrumbs title={t('system_promotions')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    pageSize={pageSize}
                    rowsPerPageOptions={[7, 10, 25, 50]}
                    rows={searchValue.length ? filteredData : data}
                    onPageSizeChange={newPageSize => setPageSize(newPageSize)}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_promotion'), icon: 'ph:stop-duotone', href: '/dashboard' }],
                            clearSearch: () => filterData(data, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(data, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
            </Card>
        </Fragment>
    )
}

export default Promotions
