// ** React Imports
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
import GroupModalForm from './GroupModalForm'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteCustomerGroup, loadCustomerGroups } from 'src/store/app/customers'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_CUSTOMERS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const CustomerGroups = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })
    const [formModal, setFormModal] = useState(false)
    const [customerGroup, setCustomerGroup] = useState()

    useEffect(() => {
        props.loadCustomerGroups()
    }, [])

    const handleDeleteCustomerGroup = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = customerGroupId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_customer_group_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteCustomerGroup(customerGroupId, handleDeleteCustomerGroup)
            }
        })
    }

    const displayModalForm = customerGroupId => {
        const index = props.customerGroups.findIndex(customerGroup => {
            return customerGroup.id === customerGroupId
        })
        setCustomerGroup(index >= 0 ? props.customerGroups[index] : null)
        setFormModal(true)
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
            headerName: t('dt_sg_name'),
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
            flex: 0.5,
            minWidth: 140,
            headerName: t('dt_active'),
            field: 'active',
            renderCell: ({ row }) => (
                <CustomChip label={row.active ? t('btn_no') : t('btn_yes')} skin='light' color={row.active ? 'success' : 'error'} />
            )
        },
        {
            flex: 0.5,
            minWidth: 120,
            headerName: t('dt_actions'),
            field: 'actions',
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {!row.default && (
                            <Tooltip title={<Trans i18nKey='tt_sg_edit' />}>
                                <IconButton size='small' onClick={() => displayModalForm(row.id)}>
                                    <Icon icon='tabler:pencil' fontSize={20} />
                                </IconButton>
                            </Tooltip>
                        )}
                        <Tooltip title={<Trans i18nKey='tt_sg_delete' />}>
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
            <Breadcrumbs
                title={t('btn_customer_groups')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('customers'), href: ROUTE_CUSTOMERS }
                ]}
            />

            <Card>
                {props.api.loading && <LinearProgress />}
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : props.customerGroups}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_customer_group'), icon: 'ic:baseline-plus', clickHandler: displayModalForm }],
                            clearSearch: () => filterData(data, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(data, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
                <GroupModalForm
                    formModal={formModal}
                    setFormModal={setFormModal}
                    customerGroup={customerGroup}
                    setSearchValue={setSearchValue}
                />
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    customerGroups: state.customers.groups.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadCustomerGroups: () => dispatch(loadCustomerGroups()),
    deleteCustomerGroup: (customerId, callback) => dispatch(deleteCustomerGroup(customerId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(CustomerGroups)
