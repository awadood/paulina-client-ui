// ** React Imports
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { useFormik } from 'formik'
import * as yup from 'yup'

// ** MUI Imports
import {
    Box,
    Card,
    Button,
    CardActions,
    CardContent,
    CardHeader,
    Checkbox,
    Divider,
    FormControl,
    FormControlLabel,
    FormHelperText,
    IconButton,
    InputLabel,
    Grid,
    MenuItem,
    Select,
    TextField,
    Tooltip,
    Typography
} from '@mui/material'
import { useTheme } from '@mui/material/styles'

// ** Source Imports
import * as util from './constants'
import Icon from 'src/@core/components/icon'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { loadCustomerGroups } from 'src/store/app/customers'
import { loadProducts, loadProductGroups } from 'src/store/app/inventory'
import { createPromotion, deletePromotion, findPromotion, loadPromotions, updatePromotion } from 'src/store/app/promotions'
import { loadServices, loadServiceGroups } from 'src/store/app/services'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_PROMOTIONS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import LoadingSm from 'src/views/pages/progress'

let randomId = 99

const PromotionForm = () => {
    // ** State
    const api = useSelector(state => state.api)
    const data = {
        customerGroups: useSelector(state => state.customers.groups.data.filter(cg => cg.active)),
        productGroups: useSelector(state => state.inventory.groups.data.filter(pg => pg.active)),
        products: useSelector(state => state.inventory.data.filter(p => p.active)),
        services: useSelector(state => state.services.data.filter(s => s.active && s.group_active)),
        serviceGroups: useSelector(state => state.services.groups.data),
        grouped: {
            services: useSelector(state => util.groupItems(state.services.data.filter(s => s.active && s.group_active))),
            products: useSelector(state => util.groupItems(state.inventory.data.filter(p => p.active)))
        },
        [util.CONDITION_SERVICE]: 'services',
        [util.CONDITION_PRODUCT]: 'products',
        [util.CONDITION_CUSTOMER]: 'customerGroups'
    }
    const router = useRouter()
    const dispatch = useDispatch()
    const { t } = useTranslation()
    const [rules, setRules] = useState(util.getRulesWithId(randomId))
    const coreTheme = useTheme()
    // const [formikInitialValues, setFormikInitialValues] = useState({
    //     name: ''
    // })

    // const handleUpsertPromotion = (/*{ payload, response }*/) => {
    //     router.replace(ROUTE_SYSTEM_PROMOTIONS)

    //     let messageId = 'msg_created'
    //     if (+router.query.promotion > 0) {
    //         messageId = 'msg_updated'
    //     }
    //     toast.success(t(messageId))
    // }

    const handleFindPromotion = ({ response }) => {
        const promotion = response.data
        if (promotion) {
            setFormikInitialValues({
                id: promotion.id,
                name: promotion.name,
                amount: promotion.amount,
                promotion_type_code: promotion.promotion_type_code,
                customer_group_id: promotion.customer_group_id ?? -1,
                active: promotion.active
            })
        }
    }

    // const formik = useFormik({
    //     enableReinitialize: true,
    //     initialValues: formikInitialValues,

    //     validationSchema: yup.object().shape({
    //         name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
    //         amount: yup.number().required().positive(),
    //         promotion_type_code: yup.string().required()
    //     }),
    //     onSubmit: (values, { setErrors }) => {
    //         const payload = { ...values, customer_group_id: values.customer_group_id === -1 ? null : values.customer_group_id }
    //         const handleValidationErrors = ({ /*payload,*/ error }) => {
    //             if (error.status === 422) setErrors(error.data.errors)
    //         }

    //         if (+router.query.promotion > 0) {
    //             dispatch(updatePromotion(payload, handleUpsertPromotion, handleValidationErrors))
    //         } else {
    //             dispatch(createPromotion(payload, handleUpsertPromotion, handleValidationErrors))
    //         }
    //     }
    // })

    const addRule = () => {
        const newRules = JSON.parse(JSON.stringify(rules))
        newRules.push(util.getNewRule(++randomId))
        setRules(newRules)
    }

    const deleteRule = ruleIndex => {
        const newRules = JSON.parse(JSON.stringify(rules))
        newRules.splice(ruleIndex, 1)
        setRules(newRules)
    }

    const deleteCondition = conditionId => {
        const newRules = JSON.parse(JSON.stringify(rules))

        const findAndDelete = conditions => {
            if (!conditions) return

            const index = conditions.findIndex(condition => condition.id === conditionId)
            const nestedCondition = conditions.find(condition => condition.type === 'rule_condition_combine')
            index === -1 ? findAndDelete(nestedCondition?.conditions) : conditions.splice(index, 1)
        }

        newRules.forEach(rule => conditionId && findAndDelete(rule.conditions))

        setRules(newRules)
    }

    const deleteAction = actionId => {
        const newRules = JSON.parse(JSON.stringify(rules))
        newRules.forEach(rule => {
            const index = rule.actions.findIndex(action => action.id === actionId)
            if (index >= 0) rule.actions.splice(index, 1)
        })
        setRules(newRules)
    }

    const ConditionCombine = ({ condition }) => {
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
                    <IconButton onClick={() => deleteCondition(condition.id)}>
                        <Icon icon='carbon:delete' color={coreTheme.palette.error.main} />
                    </IconButton>
                </Tooltip>
            </>
        )
    }

    const ConditionSingle = ({ condition }) => {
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
                                options={data[data[condition.type]]}
                                onChange={(event, newValue) => onValueChanged(newValue, true)}
                                value={multiValue}
                                getOptionLabel={option => option.name || ''}
                                renderInput={params => <CustomTextField {...params} />}
                                renderOption={(props, option, { selected }) => <li {...props}>{option.name}</li>}
                            />
                        ) : (
                            <CustomAutocomplete
                                disableClearable
                                options={data[data[condition.type]]}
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
                    <IconButton onClick={() => deleteCondition(condition.id)}>
                        <Icon icon='carbon:delete' color={coreTheme.palette.error.main} />
                    </IconButton>
                </Tooltip>
            </>
        )
    }

    const ButtonAddCondition = ({ parentId, ruleId }) => {
        const [showPrompt, setShowPrompt] = useState(false)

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
                    addNewCondition(element.conditions, parentId, util.getNewCondition(selectedType, ++randomId))
                }
            })
            setRules(newRules)
        }

        const ConditionPrompt = () => {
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
                                <MenuItem value={util.SINGLE}>{t('lb_condition_single')}</MenuItem>
                                <MenuItem value={util.COMBINED}>{t('lb_condition_combine')}</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </Box>
            )
        }

        const AddCondition = ({ parentId, ruleId }) => {
            const handleAddCondition = () => {
                // if top level condition, do not prompt, just add combine condition and single condition step by step
                if (!parentId) {
                    const newRules = JSON.parse(JSON.stringify(rules))
                    newRules.forEach(element => {
                        if (element.id === ruleId) {
                            element.conditions.push(util.getNewCondition(util.COMBINED, ++randomId))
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

        return showPrompt ? <ConditionPrompt /> : <AddCondition parentId={parentId} ruleId={ruleId} />
    }

    const Action = ({ action }) => {
        const sop = 'services' in action ? 'services' : 'products' in action ? 'products' : null
        const [control, setControl] = useState({
            value: !!action.discount_value,
            item: !!sop,
            itemValue: sop && action[sop].length > 0
        })
        const [type, setType] = useState(action.discount_type)
        const [value, setValue] = useState(action.discount_value)
        const [item, setItem] = useState(sop)
        const [itemValue, setItemValue] = useState(util.toItemValue(sop ? action[sop] : [], data.grouped[sop]))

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
                                    options={data.grouped.services}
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
                                    options={data.grouped.products}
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
                        <IconButton onClick={() => deleteAction(action.id)}>
                            <Icon icon='carbon:delete' color={coreTheme.palette.error.main} />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>
        )
    }

    const ButtonAddAction = ({ ruleId }) => {
        const handleAddAction = ruleId => {
            const newRules = JSON.parse(JSON.stringify(rules))
            newRules.forEach(element => {
                if (element.id === ruleId) {
                    element.actions.push(util.getNewAction(++randomId))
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

    const Conditions = ({ conditions, ruleId }) => {
        return conditions.map(condition => {
            return (
                <Box key={`cond${condition.id}`} sx={{ gap: 2, p: theme => theme.spacing(1, 0, 0, 8) }}>
                    <Box sx={{ gap: 2, display: 'flex', flexDirection: 'row' }}>
                        {condition.type === 'rule_condition_combine' && <ConditionCombine condition={condition} />}

                        {condition.type !== 'rule_condition_combine' && <ConditionSingle condition={condition} />}
                    </Box>

                    {condition.type === 'rule_condition_combine' && (
                        <>
                            <Conditions conditions={condition.conditions} ruleId={ruleId} />
                            <ButtonAddCondition parentId={condition.id} ruleId={ruleId} />
                        </>
                    )}
                </Box>
            )
        })
    }

    const Actions = ({ actions }) => {
        return actions.map(action => <Action action={action} key={`action${action.id}`} />)
    }

    useEffect(() => {
        dispatch(loadCustomerGroups())
        dispatch(loadProductGroups())
        dispatch(loadProducts())
        dispatch(loadServiceGroups())
        dispatch(loadServices())

        if (router.isReady && +router.query.promotion > 0) dispatch(findPromotion(router.query.promotion, handleFindPromotion, null))
    }, [router.isReady])

    return (
        <Fragment>
            <Breadcrumbs
                title={t(router.query.promotion > 0 ? 'lb_update_promotion' : 'lb_new_promotion')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_promotions'), href: ROUTE_SYSTEM_PROMOTIONS }
                ]}
            />
            <Card sx={{ minWidth: 900 }}>
                <form onSubmit={e => e.preventDefault()}>
                    <CardHeader title={t('lb_basic_info')} />
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12} md={8} xl={6}>
                                <Grid container spacing={5}>
                                    <Grid item xs={12}>
                                        <FormControl fullWidth required sx={{ mb: 1 }}>
                                            <TextField
                                                fullWidth
                                                id='descripton'
                                                value={''}
                                                label={t('lb_pr_desc')}
                                                placeholder={t('ph_pr_desc')}
                                            />
                                            <FormHelperText sx={{ color: 'error.main' }}>formik.errors.name</FormHelperText>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <FormControl fullWidth required sx={{ mb: 1 }}>
                                            <TextField
                                                fullWidth
                                                name='expiry'
                                                value={'expiry'}
                                                autoComplete='off'
                                                label='Expiry Date'
                                                placeholder='MM/YY'
                                            />
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <FormControl fullWidth required sx={{ mb: 1 }}>
                                            <TextField fullWidth name='cvc' value={'cvc'} label='CVC Code' autoComplete='off' />
                                        </FormControl>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    </CardContent>

                    <CardHeader title={t('lb_criteria')} />
                    <CardContent>
                        <Typography variant='body1'>If the sold items matches any of the following rule(s)</Typography>

                        {rules.map((rule, i) => (
                            <Card sx={{ borderLeft: 2, mb: 3, boxShadow: 0 }} key={`rulecard${i}`}>
                                <Conditions conditions={rule.conditions} ruleId={rule.id} />
                                {rule.conditions.length === 0 && <ButtonAddCondition ruleId={rule.id} />}
                                <Typography variant='body1' sx={{ px: 8, pt: 6 }}>
                                    Apply discount(s)
                                </Typography>
                                <Actions actions={rule.actions} />
                                <ButtonAddAction ruleId={rule.id} />

                                <CardContent sx={{ px: 8 }}>
                                    <Button variant='tonal' size='small' color='error' onClick={() => deleteRule(i)}>
                                        <Trans i18nKey='btn_delete_rule' />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant='tonal' size='small' onClick={() => addRule()}>
                            <Trans i18nKey='btn_add_rule' />
                        </Button>
                    </CardContent>

                    <Divider sx={{ m: '0 !important' }} />

                    <CardActions sx={{ mb: 2 }}>
                        <Button variant='contained' type='submit' disabled={api.loading} sx={{ mr: 4 }}>
                            {api.loading ? <LoadingSm /> : <Trans i18nKey='btn_save' />}
                        </Button>
                        <Button variant='outlined' component={Link} href={ROUTE_SYSTEM_PROMOTIONS}>
                            <Trans i18nKey='btn_cancel' />
                        </Button>
                    </CardActions>
                </form>
            </Card>
        </Fragment>
    )
}

export default PromotionForm
