// ** React Imports
import Link from 'next/link'
import { Fragment, useState, useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import moment from 'moment'

// ** MUI Imports
import { Box, Card, IconButton, Tooltip, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

// ** Source Imports
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { loadPromotions } from 'src/store/app/promotions'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_PROMOTIONS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions } from 'src/views/pages/data-grid/DataGridToolbar'

const status = {
    Scheduled: 'warning',
    Ongoing: 'info',
    Completed: 'success',
    Canceled: 'error'
}

const Promotions = props => {
    // ** States
    const promotions = useSelector(state => state.promotions.data)
    const dispatch = useDispatch()
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 7, page: 0 })

    useEffect(() => {
        dispatch(loadPromotions())
    }, [])

    const columns = [
        {
            flex: 0.1,
            minWidth: 50,
            headerName: '',
            sortable: false,
            field: 'none',
            renderCell: ({ row, api }) => (
                <Typography variant='body2' sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                    {(api.getRowIndexRelativeToVisibleRows(row.id) || 0) + 1 + paginationModel.pageSize * paginationModel.page}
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
            minWidth: 130,
            headerName: 'Start',
            field: 'from_date',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {moment(row.from_date, 'YYYY-MM-DD').format('MMM DD, YYYY')}
                </Typography>
            )
        },
        {
            flex: 0.35,
            minWidth: 130,
            headerName: 'End',
            field: 'to_date',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {moment(row.to_date, 'YYYY-MM-DD').format('MMM DD, YYYY')}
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
            <Breadcrumbs title={t('system_promotions')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : promotions}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_promotion'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_PROMOTIONS}/${0}` }],
                            clearSearch: () => filterData(promotions, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(promotions, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
            </Card>
        </Fragment>
    )
}

export default Promotions
