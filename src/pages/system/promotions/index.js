// ** React Imports
import Link from 'next/link'
import { Fragment, useState, useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import { Box, Card, IconButton, Tooltip, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

// ** Source Imports
import { data } from './data'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { filterData } from 'src/utility/Utils'
import { ROUTE_DASHBOARD } from 'src/utility/routes'
import DataGridToolbar, { rowsPerPageOptions } from 'src/views/pages/data-grid/DataGridToolbar'

const status = {
    Scheduled: 'warning',
    Ongoing: 'info',
    Completed: 'success',
    Canceled: 'error'
}

const Promotions = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [pageSize, setPageSize] = useState(7)

    useEffect(() => {
        //serviceFetchPromotions(dispatch)
    }, [])

    const columns = [
        {
            flex: 0.1,
            minWidth: 50,
            headerName: '',
            sortable: false,
            field: 'none',
            renderCell: ({ api, row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                    {api.getRowIndex(row.id) + 1}
                </Typography>
            )
        },
        {
            flex: 1.5,
            minWidth: 120,
            headerName: 'Description',
            field: 'description',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {row.description}
                </Typography>
            )
        },
        {
            flex: 0.35,
            minWidth: 120,
            headerName: 'Start',
            field: 'from',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.from}
                </Typography>
            )
        },
        {
            flex: 0.35,
            minWidth: 120,
            headerName: 'End',
            field: 'to',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.to}
                </Typography>
            )
        },
        {
            flex: 0.5,
            minWidth: 80,
            headerName: 'Times Used',
            field: 'times_used',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.times_used}
                </Typography>
            )
        },
        {
            flex: 0.5,
            minWidth: 80,
            headerName: 'Status',
            field: 'status',
            renderCell: ({ row }) => <CustomChip label={row.status} skin='light' color={status[row.status]} />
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

    return (
        <Fragment>
            <Card>
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    pageSize={pageSize}
                    rowsPerPageOptions={rowsPerPageOptions}
                    rows={searchValue.length ? filteredData : data}
                    onPageSizeChange={newPageSize => setPageSize(newPageSize)}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_promotion'), icon: 'ic:baseline-plus', href: ROUTE_DASHBOARD }],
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
