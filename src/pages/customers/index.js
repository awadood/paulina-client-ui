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
import { deleteCustomer, loadCustomers } from 'src/store/app/customers'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_CUSTOMERS, ROUTE_CUSTOMERS_GROUPS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const Customers = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })

    useEffect(() => {
        props.loadCustomers()
    }, [])

    const handleDeleteCustomer = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = customerId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_customer_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteCustomer(customerId, handleDeleteCustomer)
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
            headerName: t('dt_c_name'),
            field: 'name',
            renderCell: ({ row }) => {
                return (
                    <Typography variant='body2' sx={{ color: 'text.primary', ...longTextSx }}>
                        {row.name}
                    </Typography>
                )
            }
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_c_contact_number'),
            field: 'contact_number',
            renderCell: ({ row }) => (
                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                    <Icon icon='tabler:phone-call' fontSize={18} />
                    <Typography variant='subtitle2' sx={{ mx: 1 }}>
                        {row.contact_number}
                    </Typography>
                </Box>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_c_email'),
            field: 'email',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.email}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_cg_name'),
            field: 'group_name',
            renderCell: ({ row }) => <CustomChip label={row.group_name} skin='light' />
        },
        {
            flex: 0.7,
            minWidth: 120,
            headerName: t('dt_actions'),
            field: 'actions',
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={<Trans i18nKey='tt_c_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_CUSTOMERS}/${row.id}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )
            }
        }
    ]

    return (
        <Fragment>
            <Breadcrumbs title={t('customers')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                {props.api.loading && <LinearProgress />}
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : props.customers}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [
                                { label: t('btn_customer_groups'), icon: 'ion:list', href: `${ROUTE_CUSTOMERS_GROUPS}` },
                                { label: t('btn_new_customer'), icon: 'ic:baseline-plus', href: `${ROUTE_CUSTOMERS}/${0}` }
                            ],
                            clearSearch: () => filterData(props.customers, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(props.customers, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    customers: state.customers.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadCustomers: () => dispatch(loadCustomers()),
    deleteCustomer: (customerId, callback) => dispatch(deleteCustomer(customerId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Customers)
