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
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteProduct, loadProducts } from 'src/store/app/inventory'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM_INVENTORY_GROUPS, ROUTE_SYSTEM_INVENTORY_ITEMS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const Inventory = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })

    useEffect(() => {
        props.loadProducts()
    }, [])

    const handleDeleteProduct = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = productId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_product_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteProduct(productId, handleDeleteProduct)
            }
        })
    }

    const getStockStatus = status => {
        switch (status) {
            case 'IN_STOCK':
                return { label: t('lb_in_stock'), color: 'success' }
            case 'LOW_STOCK':
                return { label: t('lb_low_stock'), color: 'warning' }
        }
        return { label: t('lb_out_of_stock'), color: 'error' }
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
            headerName: t('dt_p_name'),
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
        // {
        //     flex: 1,
        //     minWidth: 120,
        //     headerName: t('dt_p_size'),
        //     field: 'size',
        //     renderCell: ({ row }) => <Typography variant='body2' sx={{ color: 'text.primary' }}>{row.size}</Typography>
        // },
        // {
        //     flex: 1,
        //     minWidth: 120,
        //     headerName: t('dt_p_color'),
        //     field: 'color',
        //     renderCell: ({ row }) => <Typography variant='body2' sx={{ color: 'text.primary' }}>{row.color}</Typography>
        // },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_p_company'),
            field: 'company',
            renderCell: ({ row }) => (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <Typography variant='body2' sx={{ color: 'text.primary' }}>
                        {row.company}
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                        <Icon icon='tabler:phone-call' fontSize={18} />
                        <Typography variant='subtitle2' sx={{ mx: 1 }}>
                            {row.company_contact}
                        </Typography>
                    </Box>
                </Box>
            )
        },
        // {
        //     flex: 1,
        //     minWidth: 120,
        //     headerName: t('dt_p_notes'),
        //     field: 'notes',
        //     renderCell: ({ row }) => <Typography variant='body2' sx={{ color: 'text.primary' }}>{row.notes}</Typography>
        // },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_p_quantity'),
            field: 'quantity',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.quantity}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_p_notify_stock_quantity'),
            field: 'notify_stock_quantity',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.notify_stock_quantity}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_p_status'),
            field: 'stock_status',
            renderCell: ({ row }) => {
                const status = getStockStatus(row.stock_status)
                return <CustomChip skin='light' {...status} />
            }
        },
        {
            flex: 0.7,
            minWidth: 120,
            headerName: t('dt_actions'),
            field: 'actions',
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={<Trans i18nKey='tt_p_add' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_SYSTEM_INVENTORY_ITEMS}/${row.id}`}>
                                <Icon icon='ic:baseline-plus' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_p_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_SYSTEM_INVENTORY}/${row.id}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_p_delete' />}>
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
            <Breadcrumbs title={t('system_inventory')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card className='pb-3'>
                {props.api.loading && <LinearProgress />}
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : props.inventory}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [
                                { label: t('btn_product_groups'), icon: 'ion:list', href: `${ROUTE_SYSTEM_INVENTORY_GROUPS}` },
                                { label: t('btn_new_product'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_INVENTORY}/${0}` }
                            ],
                            clearSearch: () => filterData(props.inventory, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(props.inventory, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    inventory: state.inventory.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadProducts: () => dispatch(loadProducts()),
    deleteProduct: (productId, callback) => dispatch(deleteProduct(productId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Inventory)
