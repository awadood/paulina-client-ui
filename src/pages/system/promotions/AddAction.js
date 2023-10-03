// ** React Imports
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import { Box, Button, Tooltip } from '@mui/material'
import { useTheme } from '@mui/material/styles'

// ** Source Imports
import { getNewAction, newRandomId } from './constants'
import Icon from 'src/@core/components/icon'

const AddAction = ({ ruleId, rules, setRules }) => {
    // ** States
    const { t } = useTranslation()
    const coreTheme = useTheme()

    // ** event handlers
    const handleAddAction = ruleId => {
        const newRules = JSON.parse(JSON.stringify(rules))
        newRules.forEach(element => {
            if (element.id === ruleId) {
                element.actions.push(getNewAction(newRandomId()))
            }
        })
        setRules(newRules)
    }

    return (
        <Box sx={{ gap: 2, p: theme => theme.spacing(1, 0, 0, 16) }}>
            <Tooltip title={t('tt_add_discount')} placement='right'>
                <Button
                    variant='text'
                    color='primary'
                    size='small'
                    startIcon={<Icon icon='carbon:add-filled' color={coreTheme.palette.primary.main} />}
                    onClick={() => handleAddAction(ruleId)}
                >
                    <Trans i18nKey='btn_add_discount' />
                </Button>
            </Tooltip>
        </Box>
    )
}

export default AddAction
