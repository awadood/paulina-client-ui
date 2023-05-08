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
import DocumentTypeModalForm from './DocTypeModalForm'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { deleteDocumentType, loadDocumentTypes } from 'src/store/app/document-types'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGridToolbar, { pageSizeOptions, longTextSx } from 'src/views/pages/data-grid/DataGridToolbar'

const DocumentTypes = props => {
    // ** States
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })
    const [formModal, setFormModal] = useState(false)
    const [documentType, setDocumentType] = useState()

    useEffect(() => {
        props.loadDocumentTypes()
    }, [])

    const handleDeletedDocumentType = (/*{ payload, response }*/) => {
        setSearchValue('')
        toast.success(t('msg_deleted'))
    }

    const MySwal = withReactContent(Swal)
    const handleConfirmText = documentTypeId => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_doc_type_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                props.deleteDocumentType(documentTypeId, handleDeletedDocumentType)
            }
        })
    }

    const displayModalForm = documentTypeId => {
        const index = props.documentTypes.findIndex(documentType => {
            return documentType.id === documentTypeId
        })
        setDocumentType(index >= 0 ? props.documentTypes[index] : null)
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
            headerName: t('dt_doc_type_title'),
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
                        <Tooltip title={<Trans i18nKey='tt_doc_type_edit' />}>
                            <IconButton size='small' onClick={() => displayModalForm(row.id)}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_doc_type_delete' />}>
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
            <Breadcrumbs title={t('system_doc_types')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                {props.api.loading && <LinearProgress />}
                <DataGrid
                    autoHeight
                    disableColumnMenu
                    disableSelectionOnClick
                    columns={columns}
                    rows={searchValue.length ? filteredData : props.documentTypes}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={pageSizeOptions}
                    components={{ Toolbar: DataGridToolbar }}
                    componentsProps={{
                        toolbar: {
                            search: searchValue,
                            buttons: [{ label: t('btn_new_doc_type'), icon: 'ic:baseline-plus', clickHandler: displayModalForm }],
                            clearSearch: () => filterData(props.documentTypes, '', setSearchValue, setFilteredData),
                            onSearchChange: event => filterData(props.documentTypes, event.target.value, setSearchValue, setFilteredData)
                        }
                    }}
                />
                <DocumentTypeModalForm
                    formModal={formModal}
                    setFormModal={setFormModal}
                    documentType={documentType}
                    setSearchValue={setSearchValue}
                />
            </Card>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    documentTypes: state.documentTypes.data,
    api: state.api
})

const mapDispatchToProps = dispatch => ({
    loadDocumentTypes: () => dispatch(loadDocumentTypes()),
    deleteDocumentType: (serviceId, callback) => dispatch(deleteDocumentType(serviceId, callback)),
    createToast: payload => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(DocumentTypes)
