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
import { format, parse } from 'date-fns'

// ** Source Imports
import BillPreviewModal from 'src/pages/roster/bill/Modal'
import Icon from 'src/@core/components/icon'
import { loadBills } from 'src/store/app/sales'
import { filterData } from 'src/utility/Utils'
import { DF_BILL_DATE, DF_BILL_TIME, DF_DATE, DF_DATE_TIME } from 'src/utility/formats'
import DataGrid from 'src/views/pages/data-grid/DataGrid'

const Bills = ({ closed }) => {
    // ** States
    const bills = useSelector(state => state.sales.bills[closed ? 'closed' : closed === false ? 'open' : 'canceled'].data)
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [previewModal, setPreviewModal] = useState(false)
    const [previewProps, setPreviewProps] = useState({ billId: null, customerName: null, customerContact: null })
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

    const previewBill = bill => {
        setPreviewProps({ billId: bill.id, customerName: bill.customer_name, customerContact: bill.contact_number })
        setPreviewModal(true)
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
            minWidth: 100,
            headerName: t('dt_b_id'),
            field: 'id',
            renderCell: ({ row }) => <Typography>{row.id}</Typography>
        },
        {
            flex: 1.5,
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
            renderCell: ({ row }) => (
                <Typography>
                    {`${format(parse(row.billing_date, DF_DATE, new Date()), DF_BILL_DATE, new Date())}, ${format(
                        parse(row.updated_at, DF_DATE_TIME, new Date()),
                        DF_BILL_TIME,
                        new Date()
                    )}`}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_b_total'),
            field: 'total',
            renderCell: ({ row }) => <Typography>{row.total}</Typography>
        }
    ]
    if (undefined === closed) {
        columns.push({
            flex: 2,
            minWidth: 120,
            headerName: t('dt_b_notes'),
            field: 'notes',
            renderCell: ({ row }) => <Typography>{row.notes}</Typography>
        })
    }
    columns.push({
        flex: 0.5,
        minWidth: 120,
        headerName: t('dt_actions'),
        field: 'actions',
        sortable: false,
        renderCell: ({ row }) => {
            return (
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Tooltip title={<Trans i18nKey='tt_view_bill' />}>
                        <IconButton size='small' onClick={() => previewBill(row)}>
                            <Icon icon='mdi:file-eye-outline' fontSize={20} />
                        </IconButton>
                    </Tooltip>
                    {!closed && (
                        <Tooltip title={<Trans i18nKey='tt_edit_bill' />}>
                            <IconButton size='small' onClick={() => displayModalForm(row.id)}>
                                <Icon icon='mdi:invoice-text-edit-outline' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                    )}
                    {closed === false && (
                        <Tooltip title={<Trans i18nKey='tt_close_bill' />}>
                            <IconButton size='small' onClick={() => displayModalForm(row.id)}>
                                <Icon icon='mdi:lock-outline' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                    )}
                </Box>
            )
        }
    })

    return (
        <>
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

            <BillPreviewModal formModal={previewModal} setFormModal={setPreviewModal} {...previewProps} />
        </>
    )
}

export default Bills
