// ** React Imports
import { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'

// ** MUI Imports
import { Box, Grid, MenuItem, Typography } from '@mui/material'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Imports
import CustomTextField from 'src/@core/components/mui/text-field'
import Icon from 'src/@core/components/icon'
import { loadBills } from 'src/store/app/sales'
import { filterData } from 'src/utility/Utils'
import DataGrid, { longTextSx } from 'src/views/pages/data-grid/DataGrid'

const QuickSale = () => {
    // ** States
    const { t } = useTranslation()
    const dispatch = useDispatch()

    useEffect(() => {}, [])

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

    return (
        <Grid container spacing={5}>
            <Grid item xs={12} sm={6}>
                <CustomTextField fullWidth label='First Name' placeholder='Leonard' />
            </Grid>
            <Grid item xs={12} sm={6}>
                <CustomTextField select fullWidth label='Country' id='form-layouts-tabs-select' defaultValue=''>
                    <MenuItem value='UK'>UK</MenuItem>
                    <MenuItem value='USA'>USA</MenuItem>
                    <MenuItem value='Australia'>Australia</MenuItem>
                    <MenuItem value='Germany'>Germany</MenuItem>
                </CustomTextField>
            </Grid>
            <Grid item xs={12} sm={6}>
                <CustomTextField select fullWidth defaultValue='' label='Language'>
                    <MenuItem value='English'>English</MenuItem>
                    <MenuItem value='French'>French</MenuItem>
                    <MenuItem value='Spanish'>Spanish</MenuItem>
                    <MenuItem value='Portuguese'>Portuguese</MenuItem>
                    <MenuItem value='Italian'>Italian</MenuItem>
                    <MenuItem value='German'>German</MenuItem>
                    <MenuItem value='Arabic'>Arabic</MenuItem>
                </CustomTextField>
            </Grid>
            <Grid item xs={12} sm={6}>
                <CustomTextField fullWidth type='number' label='Phone No.' placeholder='123-456-7890' />
            </Grid>
        </Grid>
    )
}

export default QuickSale
