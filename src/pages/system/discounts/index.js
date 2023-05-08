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
import { deleteDiscount, loadDiscounts } from 'src/store/app/discounts'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_DISCOUNTS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const Discounts = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })

    useEffect(() => {
        props.loadDiscounts()
    }, [])

    const handleDeleteDiscount = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = discountId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_discount_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteDiscount(discountId, handleDeleteDiscount)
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
            headerName: t('dt_d_name'),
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
            headerName: t('dt_d_amount'),
            field: 'amount',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.amount}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_d_type_code'),
            field: 'discount_type_code',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.discount_type_code}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_d_customer_group'),
            field: 'customer_group_name',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.customer_group_name}
                </Typography>
            )
        },
        {
            flex: 0.4,
            minWidth: 140,
            headerName: t('dt_active'),
            field: 'active',
            renderCell: ({ row }) => (
                <CustomChip label={row.active ? t('btn_no') : t('btn_yes')} skin='light' color={row.active ? 'success' : 'error'} />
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
                        <Tooltip title={<Trans i18nKey='tt_d_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_SYSTEM_DISCOUNTS}/${row.id}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_d_delete' />}>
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
            <Breadcrumbs title={t('system_discounts')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                {props.api.loading && <LinearProgress />}
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : props.discounts}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_discount'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_DISCOUNTS}/${0}` }],
                            clearSearch: () => filterData(props.discounts, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(props.discounts, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    discounts: state.discounts.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadDiscounts: () => dispatch(loadDiscounts()),
    deleteDiscount: (discountId, callback) => dispatch(deleteDiscount(discountId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Discounts)
