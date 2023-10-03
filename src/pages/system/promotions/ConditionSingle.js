// ** React Imports
import { useEffect, useState } from 'react'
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
    const [control, setControl] = useState({ operator: !!condition.operator, value: condition.value.length > 0 })
    const [type, setType] = useState(condition.type)
    const [operator, setOperator] = useState(condition.operator)
    const [singleValue, setSingleValue] = useState(null)
    const [multiValue, setMultiValue] = useState([])

    const updateCondition = (key, value) => {
        const newCondition = JSON.parse(JSON.stringify(condition))
        newCondition[key] = value
        Object.assign(condition, newCondition) //it is intentionally done to avoid problems caused by rerenders
    }

    const onTypeChanged = value => {
        updateCondition('type', value)
        setType(value)
        setOperator('')
        setSingleValue(null)
        setMultiValue([])
        setControl({ operator: true, value: false })
    }

    const onOperatorChanged = value => {
        updateCondition('operator', value)
        setOperator(value)
        setSingleValue(null)
        setMultiValue([])
        setControl({ operator: true, value: true })
    }

    const onValueChanged = (newValue, isMulti) => {
        isMulti ? setMultiValue(newValue) : setSingleValue(newValue)
        updateCondition('value', newValue || [])
    }

    useEffect(() => {
        const filtered = util.filterItems(data[data[condition.type]], condition.value)
        if (util.isMultiOp(condition.operator)) {
            setMultiValue(filtered || [])
        } else {
            setSingleValue(filtered ? filtered[0] : null)
        }
    }, [])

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
                            <MenuItem key={operator} value={operator}>
                                {operator}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            )}
            {control.value && (
                <FormControl size='small' sx={{ width: '25rem' }}>
                    {util.isMultiOp(condition.operator) ? (
                        <CustomAutocomplete
                            multiple
                            disableCloseOnSelect
                            options={data[util.getDataKey(condition)]}
                            onChange={(event, newValue) => onValueChanged(newValue, true)}
                            value={multiValue}
                            getOptionLabel={option => option.name || ''}
                            renderInput={params => <CustomTextField {...params} />}
                            renderOption={(props, option, { selected }) => <li {...props}>{option.name}</li>}
                        />
                    ) : (
                        <CustomAutocomplete
                            disableClearable
                            options={data[util.getDataKey(condition)]}
                            onChange={(event, newValue) => onValueChanged(newValue, false)}
                            value={singleValue}
                            getOptionLabel={option => option.name || ''}
                            renderInput={params => <CustomTextField {...params} />}
                            renderOption={(props, option, { selected }) => <li {...props}>{option.name}</li>}
                        />
                    )}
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
