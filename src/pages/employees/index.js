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
import { deleteEmployee, loadEmployees } from 'src/store/app/employees'
import { filterData } from 'src/utility/Utils'
import { ROUTE_EMPLOYEES } from 'src/utility/routes'
import DataGridToolbar, { pageSizeOptions } from 'src/views/pages/data-grid/DataGridToolbar'

const Employees = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })

    useEffect(() => {
        props.loadEmployees()
    }, [])

    const handleDeleteEmployee = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = employeeId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_employee_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteEmployee(employeeId, handleDeleteEmployee)
            }
        })
    }

    const columns = [
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_emp_employee_number'),
            field: 'employee_number',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.employee_number}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_emp_name'),
            field: 'name',
            renderCell: ({ row }) => (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <Typography variant='body2' sx={{ color: 'text.primary' }}>
                        {row.name}
                    </Typography>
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
            headerName: t('dt_emp_resident_id'),
            field: 'resident_id',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.resident_id}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_emp_joining_date'),
            field: 'joining_date',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.joining_date}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_emp_user_status_code'),
            field: 'user_status_code',
            renderCell: ({ row }) => <CustomChip label={row.user_status_code} skin='light' />
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_emp_termination_reason'),
            field: 'termination_reason',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.termination_reason}
                </Typography>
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
                        <Tooltip title={<Trans i18nKey='tt_s_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_EMPLOYEES}/${row.id}`}>
                                <Icon icon='tabler:eye' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_s_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_EMPLOYEES}/profile/1}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_s_delete' />}>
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
        <Card>
            {props.api.loading && <LinearProgress />}
            <DataGrid
                autoHeight
                disableColumnMenu
                disableSelectionOnClick
                columns={columns}
                rows={searchValue.length ? filteredData : props.employees}
                paginationModel={paginationModel}
                onPaginationModelChange={setPaginationModel}
                pageSizeOptions={pageSizeOptions}
                components={{ Toolbar: DataGridToolbar }}
                componentsProps={{
                    toolbar: {
                        search: searchValue,
                        buttons: [{ label: t('btn_new_employee'), icon: 'ic:baseline-plus', href: `${ROUTE_EMPLOYEES}/${0}` }],
                        clearSearch: () => filterData(props.employees, '', setSearchValue, setFilteredData),
                        onSearchChange: event => filterData(props.employees, event.target.value, setSearchValue, setFilteredData)
                    }
                }}
            />
        </Card>
    )
}

const mapStateToProps = state => ({
    employees: state.employees.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadEmployees: () => dispatch(loadEmployees()),
    deleteEmployee: (employeeId, callback) => dispatch(deleteEmployee(employeeId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Employees)
