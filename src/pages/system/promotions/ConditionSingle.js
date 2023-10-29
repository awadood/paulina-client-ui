// ** React Imports
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { FormControl, IconButton, MenuItem, Select, Tooltip, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'

// ** Source Imports
import * as util from './constants'
import Icon from 'src/@core/components/icon'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'

const ConditionSingle = ({ condition, data, rm }) => {
    const { t } = useTranslation()
    const coreTheme = useTheme()
    const [control, setControl] = useState({ operator: !!condition.operator, value: !!condition.value })
    const [options, setOptions] = useState(data[util.getDataKey(condition)] || [])
    const [type, setType] = useState(condition.type)
    const [operator, setOperator] = useState(condition.operator)
    const [value, setValue] = useState(condition.value ? (util.isMultiOp(condition.operator) ? condition.value : condition.value[0]) : null)

    const updateCondition = (key, value) => {
        const newCondition = JSON.parse(JSON.stringify(condition))
        newCondition[key] = value
        Object.assign(condition, newCondition) //it is intentionally done to avoid problems caused by rerenders
    }

    const onTypeChanged = value => {
        updateCondition('type', value)
        setType(value)
        setOperator('')
        setValue('')
        setControl({ operator: true, value: false })
    }

    const onOperatorChanged = value => {
        updateCondition('operator', value)
        setOperator(value)
        setValue(util.isMultiOp(condition.operator) ? [] : null)
        setOptions(data[util.getDataKey(condition)])
        setControl({ operator: true, value: true })
    }

    const onValueChanged = (newValue, isMulti) => {
        const selected = []
        isMulti ? newValue.map(v => selected.push(typeof v === 'object' ? v.id : v)) : selected.push(newValue.id)
        setValue(isMulti ? selected : selected[0])
        updateCondition('value', selected)
    }

    return (
        <>
            <Typography sx={{ lineHeight: '2.45rem' }}>If the</Typography>
            <FormControl size='small'>
                <Select value={type} onChange={event => onTypeChanged(event.target.value)}>
                    <MenuItem value={util.CONDITION_SERVICE}>service</MenuItem>
                    <MenuItem value={util.CONDITION_PRODUCT}>product</MenuItem>
                    <MenuItem value={util.CONDITION_CUSTOMER}>customer</MenuItem>
                </Select>
            </FormControl>
            {control.operator && (
                <FormControl size='small'>
                    <Select value={operator} onChange={event => onOperatorChanged(event.target.value)}>
                        {util.getOperators(condition.type).map(operator => (
                            <MenuItem key={`op${operator}`} value={operator}>
                                {operator}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            )}
            {control.value && (
                <FormControl size='small' sx={{ width: '25rem' }}>
                    <CustomAutocomplete
                        multiple={util.isMultiOp(condition.operator)}
                        disableCloseOnSelect={util.isMultiOp(condition.operator)}
                        disableClearable={!util.isMultiOp(condition.operator)}
                        value={value}
                        options={options}
                        isOptionEqualToValue={(option, value) => option.id === value}
                        getOptionLabel={option => options.find(o => o.id === option)?.name || ''}
                        onChange={(event, newValue) => onValueChanged(newValue, util.isMultiOp(condition.operator))}
                        filterSelectedOptions={true}
                        filterOptions={(options, state) =>
                            options.filter(o => o.name.toLowerCase().includes(state.inputValue.toLowerCase()))
                        }
                        renderInput={params => <CustomTextField {...params} />}
                        renderOption={(props, option, { selected }) => (
                            <li {...props} key={`i${util.newRandomId()}`}>
                                {option.name}
                            </li>
                        )}
                    />
                </FormControl>
            )}
            <Tooltip title={t('tt_rm_condition_single')} sx={{ alignSelf: 'center' }}>
                <IconButton onClick={() => rm(condition.id)}>
                    <Icon icon='carbon:delete' color={coreTheme.palette.error.main} />
                </IconButton>
            </Tooltip>
        </>
    )
}

export default ConditionSingle
