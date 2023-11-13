// ** React Imports
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import { Box, Grid, IconButton, MenuItem, Select, TextField, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

// ** Extensions Imports
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Source Import
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { loadProducts } from 'src/store/app/inventory'
import Icon from 'src/@core/components/icon'

const RepeatingContent = styled(Grid)(({ theme }) => ({
    paddingRight: 0,
    display: 'flex',
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    '& .col-title': {
        top: '-1.65rem',
        position: 'absolute'
    },
    [theme.breakpoints.down('md')]: {
        '& .col-title': {
            top: '0',
            position: 'relative'
        }
    }
}))

const InvoiceAction = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    padding: theme.spacing(2, 1),
    borderLeft: `1px solid ${theme.palette.divider}`
}))

export const blankProduct = {
    product_id: 0,
    maxQuantity: 0,
    quantity: 0,
    retail_price: 0,
    stock_status: null,
    final_price: 0
}

const OUT_OF_STOCK = 'OUT_OF_STOCK'

const ProductItem = ({ index, products, updateItem, removeItem }) => {
    const inventory = useSelector(state => state.inventory.data)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const { t } = useTranslation()
    const dispatch = useDispatch()
    const MySwal = withReactContent(Swal)

    const productOptions = []
    inventory.map(product => {
        productOptions.push({
            name: product.name,
            product_id: product.id,
            maxQuantity: product.quantity,
            quantity: 1,
            retail_price: product.retail_price,
            stock_status: product.stock_status
        })
    })

    const handleRemoveItem = () => {
        if (products[index].product_id === null) {
            removeItem(null, index)
            return
        }

        return MySwal.fire({
            text: t('lb_confirm_removal'),
            icon: 'warning',
            showCloseButton: true,
            showCancelButton: true,
            cancelButtonText: t('btn_no'),
            confirmButtonText: t('btn_delete')
        }).then(function (result) {
            if (result.value) {
                removeItem(null, index)
            }
        })
    }

    const onSelectProduct = productId => {
        //TODO add alarm for selected out of stock
        const productOption = productOptions.find(option => option.product_id === productId)
        if (productOption.stock_status === OUT_OF_STOCK) return
        const newPrice = productOption.quantity * productOption.retail_price
        const newOption = { ...productOption, final_price: newPrice }
        setSelectedProduct(newOption)
        updateItem(index, newOption)
    }

    const onChangeQuantity = newQuantity => {
        //TODO add this condition to alert the user. max: products[index].maxQuantity
        if (isNaN(newQuantity) || newQuantity == 0) newQuantity = 1
        const newPrice = newQuantity * products[index].retail_price
        updateItem(index, { ...products[index], quantity: newQuantity, final_price: newPrice })
    }

    useEffect(() => {
        dispatch(loadProducts())
        if (products.length) {
            setSelectedProduct(products[index])
        }
    }, [products])

    return (
        <Grid container>
            <RepeatingContent item xs={12}>
                <Grid container sx={{ py: 2, width: '100%', pr: { lg: 0, xs: 4 } }}>
                    <Grid item lg={6} md={6} xs={12} sx={{ px: 4, my: { lg: 0, xs: 4 }, display: 'flex', alignItems: 'center' }}>
                        <Typography className='col-title' sx={{ mb: { md: 2, xs: 0 }, color: 'text.secondary' }}>
                            <Trans i18nKey='lb_item_product' />
                        </Typography>
                        <CustomAutocomplete
                            selectOnFocus
                            clearOnBlur
                            handleHomeEndKeys
                            disableClearable
                            fullWidth
                            value={selectedProduct?.product_id > 0 ? selectedProduct : null}
                            options={productOptions}
                            onChange={(event, newValue) => onSelectProduct(newValue.product_id)}
                            isOptionEqualToValue={(option, value) => option.product_id === value.product_id}
                            getOptionLabel={option => productOptions.find(o => o.product_id === option.product_id).name || ''}
                            filterOptions={(options, { inputValue }) =>
                                options.filter(o => o.name.toLowerCase().includes(inputValue.toLowerCase()))
                            }
                            renderInput={params => <TextField variant='standard' {...params} />}
                            renderOption={(props, option) => (
                                <Box {...props} component='li' key={`pp${option.product_id}`}>
                                    <Typography key={`pi${option.product_id}`} variant='inherit' sx={{ pr: 5 }}>
                                        {option.name}
                                    </Typography>
                                    <Typography key={`pis${option.product_id}`} variant='caption' sx={{ color: 'primary.main' }}>
                                        {option.stock_status === OUT_OF_STOCK ? ' Out Of Stock' : ''}
                                    </Typography>
                                </Box>
                            )}
                        />
                    </Grid>
                    <Grid item lg={2} md={2} xs={12} sx={{ px: 4, my: { lg: 0, xs: 4 }, display: 'flex', alignItems: 'center' }}>
                        <Typography className='col-title' sx={{ mb: { md: 2, xs: 0 }, color: 'text.secondary' }}>
                            <Trans i18nKey='lb_psi_quantity' />
                        </Typography>
                        {products[index].product_id !== null && products[index].stock_status !== OUT_OF_STOCK && (
                            <TextField
                                fullWidth
                                type='number'
                                variant='standard'
                                value={products[index].quantity || 1}
                                error={isNaN(products[index].quantity)}
                                inputProps={{ step: 1, min: 1, max: products[index].maxQuantity }}
                                onChange={event => onChangeQuantity(+event.target.value)}
                            />
                        )}
                    </Grid>
                    <Grid item lg={2} md={2} xs={12} sx={{ px: 4, my: { lg: 0, xs: 4 }, display: 'flex', alignItems: 'center' }}>
                        <Typography className='col-title' sx={{ mb: { md: 2, xs: 0 }, color: 'text.secondary' }}>
                            <Trans i18nKey='lb_retail_price' />
                        </Typography>
                        <Typography sx={{ color: 'text.primary' }}>
                            {products[index].product_id !== null && products[index].stock_status !== OUT_OF_STOCK
                                ? products[index].retail_price
                                : ''}
                        </Typography>
                    </Grid>
                    <Grid item lg={2} md={2} xs={12} sx={{ px: 4, my: { lg: 0, xs: 4 }, display: 'flex', alignItems: 'center' }}>
                        <Typography className='col-title' sx={{ mb: { md: 2, xs: 0 }, color: 'text.secondary' }}>
                            <Trans i18nKey='lb_price_on_bill' />
                        </Typography>
                        <Typography sx={{ color: 'text.primary' }}>
                            {products[index].product_id !== null && products[index].stock_status !== OUT_OF_STOCK
                                ? products[index].final_price
                                : ''}
                        </Typography>
                    </Grid>
                </Grid>
                <InvoiceAction>
                    <IconButton size='small' onClick={handleRemoveItem}>
                        <Icon icon='tabler:x' fontSize='1.25rem' />
                    </IconButton>
                </InvoiceAction>
            </RepeatingContent>
        </Grid>
    )
}

export default ProductItem
