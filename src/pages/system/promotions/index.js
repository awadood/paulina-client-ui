// ** React Imports
import Link from 'next/link'
import { Fragment, useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'

// ** MUI Imports
import { Box, Card, IconButton, Tooltip, Typography } from '@mui/material'

// ** Extensions Imports
import { format, parse } from 'date-fns'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import RenewModalForm from './RenewModalForm'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { loadPromotions, updatePromotionPatch } from 'src/store/app/promotions'
import { DF_DATE, DF_FRIENDLY } from 'src/utility/formats'
import { filterData } from 'src/utility/Utils'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_PROMOTIONS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import DataGrid from 'src/views/pages/data-grid/DataGrid'

const status = {
    Scheduled: 'warning',
    Ongoing: 'info',
    Completed: 'success',
    Stopped: 'error'
}

const Promotions = () => {
    // ** States
    const promotions = useSelector(state => state.promotions.data)
    const dispatch = useDispatch()
    const { t } = useTranslation()
    const [searchValue, setSearchValue] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ pageSize: 7, page: 0 })
    const [formModal, setFormModal] = useState(false)
    const [promotionId, setPromotionId] = useState(false)

    useEffect(() => {
        dispatch(loadPromotions())
    }, [])

    const MySwal = withReactContent(Swal)
    const handleConfirmText = (promotionId, patch) => {
        return MySwal.fire({
            title: t('lb_confirmation'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('btn_stop')
        }).then(function (result) {
            if (result.value) {
                dispatch(updatePromotionPatch({ id: promotionId, patch }, () => toast.success(t('msg_updated'), null)))
            }
        })
    }

    const displayModalForm = promotionId => {
        setPromotionId(promotionId)
        setFormModal(true)
    }

    const columns = [
        {
            flex: 0.1,
            minWidth: 50,
            headerName: '',
            sortable: false,
            field: 'none',
            renderCell: ({ row, api }) => (
                <Typography variant='body2' sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                    {(api.getRowIndexRelativeToVisibleRows(row.id) || 0) + 1 + paginationModel.pageSize * paginationModel.page}
                </Typography>
            )
        },
        {
            flex: 1.5,
            minWidth: 120,
            headerName: 'Description',
            field: 'description',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {row.description}
                </Typography>
            )
        },
        {
            flex: 0.35,
            minWidth: 130,
            headerName: 'Start',
            field: 'from_date',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {format(parse(row.from_date, DF_DATE, new Date()), DF_FRIENDLY, new Date())}
                </Typography>
            )
        },
        {
            flex: 0.35,
            minWidth: 130,
            headerName: 'End',
            field: 'to_date',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {format(parse(row.to_date, DF_DATE, new Date()), DF_FRIENDLY, new Date())}
                </Typography>
            )
        },
        {
            flex: 0.5,
            minWidth: 80,
            headerName: 'Times Used',
            field: 'times_used',
            renderCell: ({ row }) => (
                <Typography variant='body2' sx={{ color: 'text.primary' }}>
                    {row.times_used}
                </Typography>
            )
        },
        {
            flex: 0.5,
            minWidth: 80,
            headerName: 'Status',
            field: 'status',
            renderCell: ({ row }) => <CustomChip label={row.status} skin='light' color={status[row.status]} />
        },
        {
            flex: 0.5,
            minWidth: 140,
            field: 'actions',
            headerName: t('dt_actions'),
            renderCell: ({ row }) => {
                return (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={<Trans i18nKey='tt_pr_edit' />}>
                            <IconButton size='small' component={Link} href={`${ROUTE_SYSTEM_PROMOTIONS}/${row.id}`}>
                                <Icon icon='tabler:pencil' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={<Trans i18nKey='tt_pr_renew' />}>
                            <IconButton size='small' onClick={() => displayModalForm(row.id)}>
                                <Icon icon='lucide:refresh-cw' fontSize={20} />
                            </IconButton>
                        </Tooltip>
                        {row.status === 'Stopped' && (
                            <Tooltip title={<Trans i18nKey='tt_pr_start' />}>
                                <IconButton size='small' onClick={() => handleConfirmText(row.id, 'start')}>
                                    <Icon icon='carbon:play-outline' fontSize={20} />
                                </IconButton>
                            </Tooltip>
                        )}
                        {row.status !== 'Stopped' && (
                            <Tooltip title={<Trans i18nKey='tt_pr_stop' />}>
                                <IconButton size='small' color='error' onClick={() => handleConfirmText(row.id, 'stop')}>
                                    <Icon icon='carbon:stop-outline' fontSize={20} />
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
            <Breadcrumbs title={t('system_promotions')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                <DataGrid
                    columns={columns}
                    rows={searchValue.length ? filteredData : promotions}
                    paginationModel={paginationModel}
                    setPaginationModel={setPaginationModel}
                    toolbar={{
                        value: searchValue,
                        buttons: [{ label: t('btn_new_promotion'), icon: 'ic:baseline-plus', href: `${ROUTE_SYSTEM_PROMOTIONS}/${0}` }],
                        clearSearch: () => filterData(promotions, '', setSearchValue, setFilteredData),
                        onChange: event => filterData(promotions, event.target.value, setSearchValue, setFilteredData)
                    }}
                />
            </Card>

            <RenewModalForm formModal={formModal} setFormModal={setFormModal} promotionId={promotionId} />
        </Fragment>
    )
}

export default Promotions
