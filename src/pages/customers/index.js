// ** React Imports
import Link from 'next/link'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'

// ** MUI Imports
import { Box, Card, CardContent, IconButton, InputAdornment, Tab, Tooltip, TextField, Typography } from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { styled } from '@mui/material/styles'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import CustomerGroups from './groups'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import CustomTextField from 'src/@core/components/mui/text-field'
import { deleteCustomer, loadCustomerGroups, loadCustomers } from 'src/store/app/customers'
import { filterData } from 'src/utility/Utils'
import { ROUTE_CUSTOMERS, ROUTE_CUSTOMERS_GROUPS } from 'src/utility/routes'
import DataGrid, { longTextSx } from 'src/views/pages/data-grid/DataGrid'
import LoadingSm from 'src/views/pages/feedback'

// Styled CustomTextField component
const CustomTextFieldStyled = styled(TextField)(({ theme }) => ({
    '& .MuiInputBase-root.MuiFilledInput-root': {
        width: '100%',
        backgroundColor: `${theme.palette.background.paper} !important`
    },
    [theme.breakpoints.up('sm')]: {
        width: '55%'
    }
}))

const Customers = props => {
    // ** States
    const api = useSelector(state => state.api)
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })
    const [activeTab, setActiveTab] = useState('1')
    const { t } = useTranslation()
    const dispatch = useDispatch()

    useEffect(() => {}, [])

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
                dispatch(deleteCustomer(customerId, handleDeleteCustomer))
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
        <Card>
            <TabContext value={activeTab}>
                <TabList onChange={(event, newValue) => setActiveTab(newValue)} variant='fullWidth' aria-label='icon tabs'>
                    <Tab value='1' label='Database' icon={<Icon icon='solar:database-bold' />} />
                    <Tab value='2' label='Customer Groups' icon={<Icon icon='material-symbols:groups' />} />
                </TabList>
                <TabPanel value='1' sx={{ px: 0 }}>
                    <CardContent sx={{ pt: 20, textAlign: 'center', pb: theme => `${theme.spacing(15)} !important` }}>
                        <CustomTextFieldStyled
                            size='medium'
                            placeholder='Search customer by contact number or name...'
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <Icon fontSize='1.25rem' icon='tabler:search' />
                                    </InputAdornment>
                                ),
                                endAdornment: <InputAdornment position='start'>{api.loading && <LoadingSm />}</InputAdornment>
                            }}
                        />
                    </CardContent>
                    <DataGrid
                        columns={columns}
                        rows={searchValue.length ? filteredData : []}
                        paginationModel={paginationModel}
                        setPaginationModel={setPaginationModel}
                        toolbar={{
                            buttons: [{ label: t('btn_new_customer'), icon: 'ic:baseline-plus', href: `${ROUTE_CUSTOMERS}/${0}` }]
                        }}
                    />
                </TabPanel>

                <TabPanel value='2' sx={{ px: 0 }}>
                    <CustomerGroups />
                </TabPanel>
            </TabContext>
        </Card>
    )
}

export default Customers
