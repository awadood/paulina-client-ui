// ** React Imports
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'

// ** MUI Imports
import { Box, IconButton, Tooltip, Typography } from '@mui/material'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import moment from 'moment'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import { loadBills } from 'src/store/app/sales'
import { filterData } from 'src/utility/Utils'
import DataGrid from 'src/views/pages/data-grid/DataGrid'

const Bills = ({ closed }) => {
    // ** States
    const bills = useSelector(state => state.sales.bills[closed ? 'closed' : closed === false ? 'open' : 'canceled'].data)
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })
    const { t } = useTranslation()
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(loadBills(closed))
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
                dispatch(deleteCustomerGroup(customerGroupId, handleDeleteCustomerGroup))
            }
        })
    }

    const displayModalForm = customerGroupId => {
        const index = customerGroups.findIndex(customerGroup => {
            return customerGroup.id === customerGroupId
        })
        setCustomerGroup(index >= 0 ? customerGroups[index] : null)
        setFormModal(true)
    }

    const columns = [
        {
            flex: 0.5,
            headerName: t('dt_b_id'),
            field: 'id',
            renderCell: ({ row }) => <Typography>{row.id}</Typography>
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_b_customer'),
            field: 'customer_name',
            renderCell: ({ row }) => (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <Typography>{row.customer_name}</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                        <Icon icon='tabler:phone-call' fontSize={18} />
                        <Typography variant='subtitle2' sx={{ mx: 1 }}>
                            {row.contact_number}
                        </Typography>
                    </Box>
                </Box>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_b_bill_date'),
            field: 'billing_date',
            renderCell: ({ row }) => <Typography>{moment}</Typography>
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_b_payment'),
            field: 'cash',
            renderCell: ({ row }) => <Typography>{row.cash > 0 ? 'Cash' : row.credit_card > 0 ? 'Credit Card' : 'Debit Card'}</Typography>
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_b_total'),
            field: 'total',
            renderCell: ({ row }) => <Typography>{row.total}</Typography>
        },
        {
            flex: 2,
            minWidth: 120,
            headerName: t('dt_b_notes'),
            field: 'notes',
            renderCell: ({ row }) => <Typography>{row.notes}</Typography>
        },
        {
            flex: 0.5,
            minWidth: 120,
            headerName: t('dt_actions'),
            field: 'actions',
            sortable: false,
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={<Trans i18nKey='tt_sg_edit' />}>
                            <IconButton size='small' onClick={() => displayModalForm(row.id)}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )
            }
        }
    ]

    return (
        <DataGrid
            columns={columns}
            rows={searchValue.length ? filteredData : bills}
            paginationModel={paginationModel}
            setPaginationModel={setPaginationModel}
            toolbar={{
                value: searchValue,
                clearSearch: () => filterData(data, '', setSearchValue, setFilteredData),
                onChange: event => filterData(data, event.target.value, setSearchValue, setFilteredData)
            }}
        />
    )
}

export default Bills
