// ** React Imports
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { FormControl, IconButton, MenuItem, Select, Tooltip, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'

// ** Source Imports
import Icon from 'src/@core/components/icon'

const ConditionCombine = ({ condition, rm }) => {
    // ** State
    const { t } = useTranslation()
    const coreTheme = useTheme()

    const modifyCondition = (value, key) => {
        const newCondition = JSON.parse(JSON.stringify(condition))
        newCondition[key] = value
        Object.assign(condition, newCondition) //it is intentionally done to avoid problems caused by rerenders
    }

    return (
        <>
            <Typography sx={{ lineHeight: '2.45rem' }}>If</Typography>
            <FormControl size='small'>
                <Select defaultValue={condition.aggregator} onChange={event => modifyCondition(event.target.value, 'aggregator')}>
                    <MenuItem value='all'>all</MenuItem>
                    <MenuItem value='any'>any</MenuItem>
                </Select>
            </FormControl>
            <Typography sx={{ lineHeight: '2.45rem' }}>of the conditions are</Typography>
            <FormControl size='small'>
                <Select defaultValue={condition.value} onChange={event => modifyCondition(event.target.value, 'value')}>
                    <MenuItem value={true}>true</MenuItem>
                    <MenuItem value={false}>false</MenuItem>
                </Select>
            </FormControl>
            <Tooltip title={t('tt_rm_condition_combine')}>
                <IconButton onClick={() => rm(condition.id)}>
                    <Icon icon='carbon:delete' color={coreTheme.palette.error.main} />
                </IconButton>
            </Tooltip>
        </>
    )
}

export default ConditionCombine
