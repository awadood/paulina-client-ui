// ** React Imports
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Box, FormControl, IconButton, MenuItem, Select, TextField, Tooltip, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'

// ** Source Imports
import { toItemValue } from './constants'
import Icon from 'src/@core/components/icon'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'

const Action = ({ action, rm, groupedData }) => {
    const { t } = useTranslation()
    const coreTheme = useTheme()
    const [control, setControl] = useState({
        value: !!action.discount_value,
        item: !!action.on,
        itemValue: action.on in action
    })
    const [type, setType] = useState(action.discount_type)
    const [value, setValue] = useState(action.discount_value)
    const [item, setItem] = useState(action.on)
    const [itemValue, setItemValue] = useState(action.on in action ? action[action.on] : [])

    const updateAction = (key, value) => {
        const newAction = JSON.parse(JSON.stringify(action))
        newAction[key] = value
        Object.assign(action, newAction) //it is intentionally done to avoid problems caused by rerenders
    }

    const onTypeChanged = value => {
        updateAction('discount_type', value)
        setType(value)
        setValue('')
        setItem('')
        setItemValue([])
        setControl({ value: true, item: false, itemValue: false })
    }

    const onValueChanged = value => {
        updateAction('discount_value', value)
        setValue(value)
        setItem('')
        setItemValue([])
        setControl({ value: true, item: true, itemValue: false })
    }

    const onItemChanged = value => {
        updateAction('on', value)
        setItem(value)
        setItemValue([])
        setControl({ value: true, item: true, itemValue: true })
    }

    const onItemValueChanged = value => {
        setItemValue(value)
        if (item) updateAction(item, value)
    }

    return (
        <Box sx={{ gap: 2, p: theme => theme.spacing(1, 0, 0, 8) }}>
            <Box sx={{ gap: 2, display: 'flex', flexDirection: 'row', p: theme => theme.spacing(1, 0, 0, 8) }}>
                <Typography sx={{ lineHeight: '2.45rem' }}>As</Typography>
                <FormControl size='small'>
                    <Select value={type} onChange={event => onTypeChanged(event.target.value)}>
                        <MenuItem value='percentage'>percentage</MenuItem>
                        <MenuItem value='fixed'>fixed value</MenuItem>
                        <MenuItem value='new_price'>new price</MenuItem>
                    </Select>
                </FormControl>
                {control.value && <Typography sx={{ lineHeight: '2.45rem' }}>of</Typography>}
                {control.value && (
                    <FormControl>
                        <TextField
                            type='number'
                            size='small'
                            sx={{ width: '6rem' }}
                            value={value}
                            onChange={event => onValueChanged(event.target.value, 'discount_value')}
                            placeholder='e.g 100'
                        />
                    </FormControl>
                )}
                {control.item && <Typography sx={{ lineHeight: '2.45rem' }}>on</Typography>}
                {control.item && (
                    <FormControl size='small'>
                        <Select value={item} onChange={event => onItemChanged(event.target.value)}>
                            <MenuItem value='services'>service(s)</MenuItem>
                            <MenuItem value='products'>product(s)</MenuItem>
                        </Select>
                    </FormControl>
                )}
                {control.itemValue && (
                    <FormControl size='small' sx={{ width: '25rem' }}>
                        {item === 'services' && (
                            <CustomAutocomplete
                                multiple
                                disableCloseOnSelect
                                disableClearable
                                options={groupedData.services}
                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                onChange={(event, newValue) => onItemValueChanged(newValue)}
                                value={itemValue}
                                groupBy={option => option.group}
                                getOptionLabel={option => (option && option.name) || ''}
                                renderInput={params => <CustomTextField {...params} />}
                                renderOption={(props, option, { selected }) => <li {...props}>{option.name}</li>}
                            />
                        )}
                        {item === 'products' && (
                            <CustomAutocomplete
                                multiple
                                disableCloseOnSelect
                                disableClearable
                                options={groupedData.products}
                                isOptionEqualToValue={(option, value) => option.id == value.id}
                                onChange={(event, newValue) => onItemValueChanged(newValue)}
                                value={itemValue}
                                groupBy={option => option.group}
                                getOptionLabel={option => (option && option.name) || ''}
                                renderInput={params => <CustomTextField {...params} />}
                                renderOption={(props, option, { selected }) => <li {...props}>{option.name}</li>}
                            />
                        )}
                    </FormControl>
                )}
                <Tooltip title={t('tt_rm_discount')}>
                    <IconButton onClick={() => rm(action.id)}>
                        <Icon icon='carbon:delete' color={coreTheme.palette.error.main} />
                    </IconButton>
                </Tooltip>
            </Box>
        </Box>
    )
}

export default Action
