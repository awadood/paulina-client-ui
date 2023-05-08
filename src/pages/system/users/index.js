// ** React Imports
import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { connect } from 'react-redux'

// ** MUI Imports
import { AvatarGroup, Box, Button, Card, CardContent, Grid, IconButton, LinearProgress, Tooltip, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import RoleModalForm from './RoleModalForm'
import UserModalForm from './UserModalForm'
import UserSettingModalForm from './UserSettingModalForm'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import { loadEmployees } from 'src/store/app/employees'
import { deleteUser, loadRoles, loadUsers } from 'src/store/app/users'
import { filterData } from 'src/utility/Utils'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const status = {
    SYSTEM_USER: 'success',
    TERMINATED: 'secondary',
    SUSPENDED: 'error'
}

const Users = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })
    const [roleFormModal, setRoleFormModal] = useState(false)
    const [userFormModal, setUserFormModal] = useState(false)
    const [userSettingFormModal, setUserSettingFormModal] = useState(false)
    const [role, setRole] = useState()
    const [user, setUser] = useState()

    useEffect(() => {
        const updateDataTable = ({ response }) => {
            const data = response.data.filter(user => {
                return user.user_status_code !== 'TERMINATED'
            })
            setFilteredData(data)
        }

        props.loadRoles()
        props.loadUsers(updateDataTable)
        props.loadEmployees()
    }, [])

    const handleDeleteUser = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const handleDeleteRole = ({ payload, response }) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = userId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_user_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteUser(userId, handleDeleteUser)
            }
        })
    }

    const displayRoleModalForm = roleId => {
        const index = props.roles.findIndex(role => {
            return role.id === roleId
        })
        setRole(index >= 0 ? props.roles[index] : null)
        setRoleFormModal(true)
    }

    const displayUserModalForm = () => {
        const availableEmployeesToAdd = []
        props.employees.map(employee => {
            const isAdded = props.users.find(user => user.email === employee.email && employee.services.length > 0)
            if (!isAdded) availableEmployeesToAdd.push(employee)
        })

        availableEmployeesToAdd.length > 0
            ? setUserFormModal(true)
            : MySwal.fire({ title: t('lb_unavailable_emplyee'), text: t('lb_unavailable_emplyee_desc'), icon: 'info' })
    }

    const displayUserSettingModalForm = userId => {
        const user = props.users.find(user => {
            return user.id === userId
        })
        setUser(user)
        setUserSettingFormModal(true)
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
            headerName: t('dt_u_name'),
            field: 'name',
            renderCell: ({ row }) => {
                const textDecoration = row.user_status_code === t('lb_us_terminated') ? 'line-through' : 'none'
                return (
                    <Typography variant='body2' sx={{ textDecoration, ...longTextSx }}>
                        {row.name}
                    </Typography>
                )
            }
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_u_email'),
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
            headerName: t('dt_u_role_name'),
            field: 'role_name',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.role_name}
                </Typography>
            )
        },
        {
            flex: 1,
            minWidth: 120,
            headerName: t('dt_status_code'),
            field: 'user_status_code',
            renderCell: ({ row }) => (
                <CustomChip label={t(`lb_us_${row.user_status_code.toLowerCase()}`)} skin='light' color={status[row.user_status_code]} />
            )
        },
        // {
        //     flex: 1,
        //     minWidth: 120,
        //     headerName: t('dt_status_reason'),
        //     field: 'status_reason',
        //     renderCell: ({ row }) => (
        //         <Typography variant='body2' sx={{ color: 'text.primary' }}>
        //             {row.status_reason}
        //         </Typography>
        //     )
        // },
        {
            flex: 0.7,
            minWidth: 120,
            headerName: t('dt_actions'),
            field: 'actions',
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={t('tt_u_edit')}>
                            <IconButton size='small' onClick={() => displayUserSettingModalForm(row.id)}>
                                <Icon icon='lucide:sliders' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )
            }
        }
    ]

    return (
        <Grid container spacing={6}>
            <PageHeader
                title={
                    <Typography variant='h5' sx={{ mb: 2 }}>
                        <Trans i18nKey='lb_roles' />
                    </Typography>
                }
                subtitle={
                    <Typography sx={{ color: 'text.secondary' }}>
                        <Trans i18nKey='lb_roles_description' />
                    </Typography>
                }
            />
            <Grid item xs={12}>
                <Grid container spacing={6} className='match-height'>
                    {props.roles.map((role, index) => (
                        <Grid item xs={12} sm={6} lg={4} key={index}>
                            <Card>
                                <CardContent>
                                    <Typography sx={{ color: 'text.secondary' }}>
                                        {t('lb_total_users', { total: role.total_users })}
                                    </Typography>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                        <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column' }}>
                                            <Typography variant='h5' sx={{ mb: 1 }}>
                                                {role.name}
                                            </Typography>
                                            <Typography
                                                href=''
                                                component={Link}
                                                sx={{ color: 'primary.main', textDecoration: 'none' }}
                                                onClick={() => displayRoleModalForm(role.id)}
                                            >
                                                <Trans i18nKey='lb_edit_role' />
                                            </Typography>
                                        </Box>
                                        <Tooltip title={t('tt_duplicate_role')}>
                                            <IconButton size='small' sx={{ color: 'text.disabled' }}>
                                                <Icon icon='tabler:copy' />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                    <Grid item xs={12} sm={6} lg={4}>
                        <Card>
                            <Grid container sx={{ height: '100%' }}>
                                <Grid item xs={5}>
                                    <Box
                                        sx={{
                                            height: '100%',
                                            minHeight: 140,
                                            display: 'flex',
                                            alignItems: 'flex-end',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        <img height={122} alt='add-role' src='/images/pages/add-new-role-illustration.png' />
                                    </Box>
                                </Grid>
                                <Grid item xs={7}>
                                    <CardContent sx={{ pl: 0, height: '100%' }}>
                                        <Box sx={{ textAlign: 'right' }}>
                                            <Button variant='contained' sx={{ mb: 3, whiteSpace: 'nowrap' }} onClick={displayRoleModalForm}>
                                                <Trans i18nKey='btn_new_role' />
                                            </Button>
                                            <Typography sx={{ color: 'text.secondary' }}>
                                                <Trans i18nKey='lb_new_role_description' />
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Grid>
                            </Grid>
                        </Card>
                    </Grid>
                </Grid>
            </Grid>

            <PageHeader
                title={
                    <Typography variant='h5' sx={{ mb: 2, mt: 4 }}>
                        <Trans i18nKey='lb_users' />
                    </Typography>
                }
                subtitle={
                    <Typography sx={{ color: 'text.secondary' }}>
                        <Trans i18nKey='lb_users_description' />
                    </Typography>
                }
            />
            <Grid item xs={12}>
                <Grid container spacing={6}>
                    <Grid item xs={12}>
                        <Card>
                            {props.api.loading && <LinearProgress />}
                            <DataGrid
                                autoHeight
                                disableColumnMenu
                                disableSelectionOnClick
                                columns={columns}
                                rows={searchValue.length ? filteredData : props.users}
                                paginationModel={paginationModel}
                                onPaginationModelChange={setPaginationModel}
                                pageSizeOptions={pageSizeOptions}
                                components={{ Toolbar: DataGridToolbar }}
                                componentsProps={{
                                    toolbar: {
                                        search: searchValue,
                                        buttons: [{ label: t('btn_new_user'), icon: 'ion:list', clickHandler: displayUserModalForm }],
                                        clearSearch: () => filterData(props.users, '', setSearchValue, setFilteredData),
                                        onSearchChange: event =>
                                            filterData(props.users, event.target.value, setSearchValue, setFilteredData)
                                    }
                                }}
                            />
                        </Card>
                    </Grid>
                </Grid>
            </Grid>

            <RoleModalForm formModal={roleFormModal} setFormModal={setRoleFormModal} role={role} />

            <UserModalForm formModal={userFormModal} setFormModal={setUserFormModal} setSearchValue={setSearchValue} />

            <UserSettingModalForm
                formModal={userSettingFormModal}
                setFormModal={setUserSettingFormModal}
                user={user}
                setSearchValue={setSearchValue}
            />
        </Grid>
    )
}

const mapStateToProps = state => ({
    employees: state.employees.data,
    roles: state.users.roles.data,
    users: state.users.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadEmployees: () => dispatch(loadEmployees()),
    loadRoles: () => dispatch(loadRoles()),
    loadUsers: successHandler => dispatch(loadUsers(successHandler))
    //deleteRole: (roleId, callback) => dispatch(deleteRole(roleId, callback))
})

export default connect(mapStateToProps, mapDispatchToProps)(Users)
