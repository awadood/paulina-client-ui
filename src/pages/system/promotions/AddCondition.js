// ** React Imports
import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'

// ** MUI Imports
import { Box, Button, FormControl, InputLabel, MenuItem, Select, Tooltip } from '@mui/material'
import { useTheme } from '@mui/material/styles'

// ** Source Imports
import { getNewCondition, newRandomId, COMBINED, SINGLE } from './constants'
import Icon from 'src/@core/components/icon'

const AddCondition = ({ parentId, ruleId, rules, setRules }) => {
    // ** State
    const { t } = useTranslation()
    const coreTheme = useTheme()
    const [showPrompt, setShowPrompt] = useState(false)

    const ConditionPrompt = () => {
        const handleConditionTypeSelected = selectedType => {
            setShowPrompt(false)
            const addNewCondition = (conditions, parentId, newCondition) => {
                conditions.forEach(condition => {
                    if (condition.type === 'rule_condition_combine') {
                        if (condition.id === parentId) {
                            condition.conditions.push(newCondition)
                        } else {
                            addNewCondition(condition.conditions, parentId, newCondition)
                        }
                    }
                })
            }

            const newRules = JSON.parse(JSON.stringify(rules))
            newRules.forEach(element => {
                if (element.id === ruleId) {
                    addNewCondition(element.conditions, parentId, getNewCondition(selectedType, newRandomId()))
                }
            })
            setRules(newRules)
        }

        return (
            <Box sx={{ gap: 2, p: theme => theme.spacing(1, 0, 0, 8) }}>
                <Box sx={{ gap: 2, display: 'flex', flexDirection: 'row', width: '15rem' }}>
                    <FormControl fullWidth size='small' sx={{ mt: 1 }}>
                        <InputLabel>
                            <Trans i18nKey='lb_condition_type' />
                        </InputLabel>
                        <Select
                            id='condition_type'
                            label={t('lb_condition_type')}
                            value=''
                            onChange={event => handleConditionTypeSelected(event.target.value)}
                        >
                            <MenuItem value={SINGLE}>{t('lb_condition_single')}</MenuItem>
                            <MenuItem value={COMBINED}>{t('lb_condition_combine')}</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </Box>
        )
    }

    const Condition = ({ parentId, ruleId }) => {
        const handleAddCondition = () => {
            // if top level condition, do not prompt, just add combine condition and single condition step by step
            if (!parentId) {
                const newRules = JSON.parse(JSON.stringify(rules))
                newRules.forEach(element => {
                    if (element.id === ruleId) {
                        element.conditions.push(getNewCondition(COMBINED, newRandomId()))
                    }
                })

                setRules(newRules)
            } else {
                //otherwise display condition type prompt
                setShowPrompt(true)
            }
        }

        return (
            <Box sx={{ gap: 2, p: theme => theme.spacing(1, 0, 0, 8) }}>
                <Tooltip title={t('tt_add_condition')} placement='right'>
                    <Button
                        variant='text'
                        color='primary'
                        size='small'
                        startIcon={<Icon icon='carbon:add-filled' color={coreTheme.palette.primary.main} />}
                        onClick={() => handleAddCondition()}
                    >
                        <Trans i18nKey='btn_add_condition' />
                    </Button>
                </Tooltip>
            </Box>
        )
    }

    return showPrompt ? <ConditionPrompt /> : <Condition parentId={parentId} ruleId={ruleId} />
}

export default AddCondition
