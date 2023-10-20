// ** React Imports
import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'

// ** MUI Imports
import { Box, Card, IconButton, LinearProgress, Tooltip, Typography } from '@mui/material'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { loadTaxes, updateTax } from 'src/store/app/taxes'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_TAXES } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGrid, { longTextSx } from 'src/views/pages/data-grid/DataGrid'

const Taxes = () => {
    // ** States
    const taxes = useSelector(state => state.taxes.data)
    const api = useSelector(state => state.api)
    const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 })
    const dispatch = useDispatch()
    const { t } = useTranslation()

    useEffect(() => {
        dispatch(loadTaxes())
    }, [])

    const handleDeleteTax = () => toast.success(t('msg_disabled'))

    const MySwal = withReactContent(Swal)
    const handleConfirmText = tax => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            text: t('msg_tax_delete_alert'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                dispatch(updateTax({ ...tax, active: false }, handleDeleteTax))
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
            flex: 1,
            minWidth: 120,
            headerName: t('dt_tx_code'),
            field: 'code',
            renderCell: ({ row }) => {
                const color = row.active ? 'text.primary' : 'error.main'
                const textDecoration = row.active ? 'none' : 'line-through'
                return (
                    <Typography variant='body2' sx={{ color, textDecoration, ...longTextSx }}>
                        {row.code}
                    </Typography>
                )
            }
        },
        {
            flex: 0.4,
            minWidth: 120,
            headerName: t('dt_tx_amount'),
            field: 'amount',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.amount}
                </Typography>
            )
        },
        {
            flex: 0.4,
            minWidth: 160,
            headerName: t('dt_tx_percentage'),
            field: 'is_percentage',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.is_percentage ? t('btn_yes') : t('btn_no')}
                </Typography>
            )
        },
        {
            flex: 0.4,
            minWidth: 160,
            headerName: t('dt_tx_refundable'),
            field: 'refundable',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.refundable ? t('btn_yes') : t('btn_no')}
                </Typography>
            )
        },
        {
            flex: 0.4,
            minWidth: 160,
            headerName: t('dt_active'),
            field: 'active',
            renderCell: ({ row }) => (
                <CustomChip label={row.active ? t('btn_no') : t('btn_yes')} skin='light' color={row.active ? 'success' : 'error'} />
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
                        <Tooltip title={<Trans i18nKey='tt_tx_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_SYSTEM_TAXES}/${row.id}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        {row.active && (
                            <Tooltip title={<Trans i18nKey='tt_tx_delete' />}>
                                <IconButton size='small' color='error' onClick={() => handleConfirmText(row)}>
                                    <Icon icon='tabler:trash' fontSize={20} />
                                </IconButton>
                            </Tooltip>
                        )}
                    </Box>
                )
            }
        }
    ]

    return (
        <Fragment>
            <Breadcrumbs title={t('system_taxes')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                {api.loading && <LinearProgress />}
                <DataGrid
                    columns={columns}
                    rows={taxes}
                    paginationModel={paginationModel}
                    setPaginationModel={setPaginationModel}
                    toolbar={{
                        buttons: [{ label: t('btn_new_tax_rate'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_TAXES}/${0}` }]
                    }}
                />
            </Card>
        </Fragment>
    )
}

export default Taxes
