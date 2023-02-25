// ** React Imports
import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import { connect } from 'react-redux'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import * as yup from 'yup'

// ** MUI Imports
import {
    Avatar,
    AvatarGroup,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    Grid,
    IconButton,
    Table,
    TableCell,
    TableBody,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography
} from '@mui/material'

// ** Source Import
import Icon from 'src/@core/components/icon'
import LoadingSm from 'src/views/pages/progress'
import { createRole, updateRole } from 'src/store/app/users'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from 'src/utility/validation'
import TransitionUp from 'src/views/pages/transition'

yup.setLocale(MESSAGES)

const rolesSample = [
    {
        id: 1,
        name: 'Owner',
        groups: [
            {
                name: 'Dashboard',
                permissions: [
                    {
                        id: 1,
                        name: 'View Sales Statistics'
                    },
                    {
                        id: 2,
                        name: 'View Ongoing Promotions'
                    },
                    {
                        id: 3,
                        name: 'View Absentees'
                    },
                    {
                        id: 4,
                        name: 'View Sales'
                    }
                ]
            },
            {
                name: 'Agenda',
                permissions: [
                    { id: 1, name: 'View Agenda' },
                    { id: 2, name: 'Change Booking Status' },
                    { id: 3, name: 'Generate Bills' },
                    { id: 4, name: 'Refund Bills' }
                ]
            },
            {
                name: 'Sales',
                permissions: [
                    { id: 1, name: 'View Agenda' },
                    { id: 2, name: 'Change Booking Status' },
                    { id: 3, name: 'Generate Bills' },
                    { id: 4, name: 'Refund Bills' }
                ]
            },
            {
                name: 'Accounts',
                permissions: [
                    { id: 1, name: 'View Agenda' },
                    { id: 2, name: 'Change Booking Status' },
                    { id: 3, name: 'Generate Bills' },
                    { id: 4, name: 'Refund Bills' }
                ]
            },
            {
                name: 'Agenda',
                permissions: [
                    { id: 1, name: 'View Agenda' },
                    { id: 2, name: 'Change Booking Status' },
                    { id: 3, name: 'Generate Bills' },
                    { id: 4, name: 'Refund Bills' }
                ]
            },
            {
                name: 'Agenda',
                permissions: [
                    { id: 1, name: 'View Agenda' },
                    { id: 2, name: 'Change Booking Status' },
                    { id: 3, name: 'Generate Bills' },
                    { id: 4, name: 'Refund Bills' }
                ]
            },
            {
                name: 'Agenda',
                permissions: [
                    { id: 1, name: 'View Agenda' },
                    { id: 2, name: 'Change Booking Status' },
                    { id: 3, name: 'Generate Bills' },
                    { id: 4, name: 'Refund Bills' }
                ]
            },
            {
                name: 'Agenda',
                permissions: [
                    { id: 1, name: 'View Agenda' },
                    { id: 2, name: 'Change Booking Status' },
                    { id: 3, name: 'Generate Bills' },
                    { id: 4, name: 'Refund Bills' }
                ]
            }
        ]
    },
    {
        id: 2,
        name: 'Manager',
        groups: [
            {
                name: 'Dashboard',
                permissions: ['View Sales Statistics', 'View Ongoing Promotions', 'View Absentees', 'View Sales']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            }
        ]
    },
    {
        id: 3,
        name: 'Supervisor',
        groups: [
            {
                name: 'Dashboard',
                permissions: ['View Sales Statistics', 'View Ongoing Promotions', 'View Absentees', 'View Sales']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            }
        ]
    },
    {
        id: 4,
        name: 'Consultant',
        groups: [
            {
                name: 'Dashboard',
                permissions: ['View Sales Statistics', 'View Ongoing Promotions', 'View Absentees', 'View Sales']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            },
            {
                name: 'Agenda',
                permissions: ['View Agenda', 'Change Booking Status', 'Generate Bills', 'Refund Bills']
            }
        ]
    }
]

const rolesArr = [
    'User Management',
    'Content Management',
    'Disputes Management',
    'Database Management',
    'Financial Management',
    'Reporting',
    'API Control',
    'Repository Management',
    'Payroll'
]

const RoleModalForm = props => {
    const { formModal, setFormModal, role, roles, api } = props
    const { t } = useTranslation()
    const [permissionOne, setPermissionOne] = useState(true)
    const [selectedCheckbox, setSelectedCheckbox] = useState([])
    const [isIndeterminateCheckbox, setIsIndeterminateCheckbox] = useState(false)
    let formikResetForm = null

    const handleUpsertRole = (/*{payload, response}*/) => {
        let messageId = 'msg_created'
        if (role) {
            messageId = 'msg_updated'
        }
        toast.success(t(messageId))
        setFormModal(!formModal)
        if (formikResetForm) formikResetForm()
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: role ? role : { name: '', description: '' },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            const data = { permissions: [], ...values }
            if (role) {
                props.updateRole(data, handleUpsertRole, handleValidationErrors)
            } else {
                props.createRole(data, handleUpsertRole, handleValidationErrors)
            }
        }
    })

    const handleSelectAllCheckbox = () => {
        if (isIndeterminateCheckbox) {
            setSelectedCheckbox([])
        } else {
            rolesArr.forEach(row => {
                const id = row.toLowerCase().split(' ').join('-')
                togglePermission(`${id}-read`)
                togglePermission(`${id}-write`)
                togglePermission(`${id}-create`)
            })
        }
    }

    const handleModalClosed = () => {
        console.log('I can do something here')
        setFormModal(false)
        setSelectedCheckbox([])
        setIsIndeterminateCheckbox(false)
    }

    return (
        <Dialog fullWidth maxWidth='md' scroll='body' onClose={handleModalClosed} open={formModal}>
            <DialogTitle
                sx={{
                    textAlign: 'center',
                    px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
                    pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
                }}
            >
                <Typography variant='h5' component='span'>
                    {role ? t('lb_update') : t('lb_new')} {t('lb_role')}
                </Typography>
                <Typography variant='body2'>Set Role Permissions</Typography>
            </DialogTitle>
            <DialogContent
                sx={{
                    pb: theme => `${theme.spacing(5)} !important`,
                    px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`]
                }}
            >
                <Box sx={{ my: 4 }}>
                    <FormControl fullWidth>
                        <TextField label='Role Name' placeholder='Enter Role Name' />
                    </FormControl>
                </Box>
                <Typography variant='h6'>Role Permissions</Typography>
                <TableContainer>
                    <Table size='small'>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ pl: '0 !important' }}>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            fontSize: '0.875rem',
                                            whiteSpace: 'nowrap',
                                            alignItems: 'center',
                                            textTransform: 'capitalize',
                                            '& svg': { ml: 1, cursor: 'pointer' }
                                        }}
                                    >
                                        Administrator Access
                                        <Tooltip placement='top' title='Allows a full access to the system'>
                                            <Box sx={{ display: 'flex' }}>
                                                <Icon icon='tabler:info-circle' fontSize='1.25rem' />
                                            </Box>
                                        </Tooltip>
                                    </Box>
                                </TableCell>
                                <TableCell colSpan={3}>
                                    <FormControlLabel
                                        label='Select All'
                                        sx={{ '& .MuiTypography-root': { textTransform: 'capitalize' } }}
                                        control={
                                            <Checkbox
                                                size='small'
                                                onChange={handleSelectAllCheckbox}
                                                indeterminate={isIndeterminateCheckbox}
                                                checked={selectedCheckbox.length === rolesArr.length * 3}
                                            />
                                        }
                                    />
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rolesArr.map((i, index) => {
                                const id = i.toLowerCase().split(' ').join('-')

                                return (
                                    <TableRow key={index} sx={{ '& .MuiTableCell-root:first-of-type': { pl: '0 !important' } }}>
                                        <TableCell
                                            sx={{
                                                fontWeight: 600,
                                                whiteSpace: 'nowrap',
                                                color: theme => `${theme.palette.text.primary} !important`
                                            }}
                                        >
                                            {i}
                                        </TableCell>
                                        <TableCell>
                                            <FormControlLabel
                                                label='Read'
                                                control={
                                                    <Checkbox
                                                        size='small'
                                                        id={`${id}-read`}
                                                        onChange={() => togglePermission(`${id}-read`)}
                                                        checked={selectedCheckbox.includes(`${id}-read`)}
                                                    />
                                                }
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <FormControlLabel
                                                label='Write'
                                                control={
                                                    <Checkbox
                                                        size='small'
                                                        id={`${id}-write`}
                                                        onChange={() => togglePermission(`${id}-write`)}
                                                        checked={selectedCheckbox.includes(`${id}-write`)}
                                                    />
                                                }
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <FormControlLabel
                                                label='Create'
                                                control={
                                                    <Checkbox
                                                        size='small'
                                                        id={`${id}-create`}
                                                        onChange={() => togglePermission(`${id}-create`)}
                                                        checked={selectedCheckbox.includes(`${id}-create`)}
                                                    />
                                                }
                                            />
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            </DialogContent>
            <DialogActions
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
                    pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
                }}
            >
                <Box className='demo-space-x'>
                    <Button type='submit' variant='contained' onClick={handleModalClosed}>
                        Submit
                    </Button>
                    <Button color='secondary' variant='outlined' onClick={handleModalClosed}>
                        Cancel
                    </Button>
                </Box>
            </DialogActions>
        </Dialog>
    )
}

const mapStateToProps = state => ({
    roles: state.users.roles.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    createRole: (payload, successHandler, errorHandler) => dispatch(createRole(payload, successHandler, errorHandler)),
    updateRole: (payload, successHandler, errorHandler) => dispatch(updateRole(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(RoleModalForm)
