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
import DateTypeModalForm from './DateTypeModalForm'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteDateType, loadDateTypes } from 'src/store/app/date-types'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const DateTypes = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })
    const [formModal, setFormModal] = useState(false)
    const [dateType, setDateType] = useState()

    useEffect(() => {
        props.loadDateTypes()
    }, [])

    const handleDeletedDateType = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = dateTypeId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_date_type_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteDateType(dateTypeId, handleDeletedDateType)
            }
        })
    }

    const displayModalForm = dateTypeId => {
        const index = props.dateTypes.findIndex(dateType => {
            return dateType.id === dateTypeId
        })
        setDateType(index >= 0 ? props.dateTypes[index] : null)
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
            headerName: t('dt_date_title'),
            field: 'title',
            renderCell: ({ row }) => {
                const color = row.active ? 'text.primary' : 'error.main'
                const textDecoration = row.active ? 'none' : 'line-through'
                return (
                    <Typography variant='body2' sx={{ color, textDecoration, ...longTextSx }}>
                        {row.title}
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
                        <Tooltip title={<Trans i18nKey='tt_date_edit' />}>
                            <IconButton size='small' onClick={() => displayModalForm(row.id)}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_date_delete' />}>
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
            <Breadcrumbs title={t('system_date_types')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                {props.api.loading && <LinearProgress />}
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : props.dateTypes}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_date_type'), icon: 'ic:baseline-plus', clickHandler: displayModalForm }],
                            clearSearch: () => filterData(props.dateTypes, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(props.dateTypes, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
                <DateTypeModalForm formModal={formModal} setFormModal={setFormModal} dateType={dateType} setSearchValue={setSearchValue} />
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    dateTypes: state.dateTypes.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadDateTypes: () => dispatch(loadDateTypes()),
    deleteDateType: (serviceId, callback) => dispatch(deleteDateType(serviceId, callback)),
    createToast: payload => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(DateTypes)
