// ** React Imports
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import DatePicker from 'react-datepicker'
import { useFormik } from 'formik'
import moment from 'moment'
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

// ** Source Imports
import * as util from './constants'
import Action from './Action'
import AddAction from './AddAction'
import AddCondition from './AddCondition'
import ConditionCombine from './ConditionCombine'
import ConditionSingle from './ConditionSingle'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { loadCustomerGroups } from 'src/store/app/customers'
import { loadProducts, loadProductGroups } from 'src/store/app/inventory'
import { createPromotion, deletePromotion, findPromotion, loadPromotions, updatePromotion } from 'src/store/app/promotions'
import { loadServices, loadServiceGroups } from 'src/store/app/services'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_PROMOTIONS } from 'src/utility/routes'
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from 'src/utility/validation'
import Breadcrumbs from 'src/views/pages/breadcrumbs'
import CustomInput from 'src/views/pages/pickers/CustomInput'
import LoadingSm from 'src/views/pages/progress'

yup.setLocale(MESSAGES)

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
        }
    }
    const router = useRouter()
    const dispatch = useDispatch()
    const { t } = useTranslation()
    const [rules, setRules] = useState([])
    const [formikInitialValues, setFormikInitialValues] = useState({ description: '', from_date: null, to_date: null })

    const handleUpsertPromotion = (/*{ payload, response }*/) => {
        router.replace(ROUTE_SYSTEM_PROMOTIONS)

        let messageId = 'msg_created'
        if (+router.query.promotion > 0) {
            messageId = 'msg_updated'
        }
        toast.success(t(messageId))
    }

    const handleFindPromotion = ({ response }) => {
        const promotion = response.data
        if (promotion) {
            setFormikInitialValues({
                id: promotion.id,
                description: promotion.description,
                from_date: moment(promotion.from_date).toDate(),
                to_date: moment(promotion.to_date).toDate()
            })
            setRules(util.transformDataForUI(promotion.rules_serialized, data))
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            description: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            from_date: yup.date().required(),
            to_date: yup.date().required(),
            rules: yup.array() //use it for validaiton messages. not in use for now.
        }),
        onSubmit: (values, { setErrors }) => {
            const payload = {
                ...values,
                from_date: moment(values.from_date).format('YYYY-MM-DD 00:00:00'),
                to_date: moment(values.to_date).format('YYYY-MM-DD 23:59:59'),
                rules_serialized: util.transformDataForBE(rules, data)
            }
            console.log(payload)
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (+router.query.promotion > 0) {
                dispatch(updatePromotion(payload, handleUpsertPromotion, handleValidationErrors))
            } else {
                dispatch(createPromotion(payload, handleUpsertPromotion, handleValidationErrors))
            }
        }
    })

    const addRule = () => {
        const newRules = JSON.parse(JSON.stringify(rules))
        newRules.push(util.getNewRule())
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

    const Conditions = ({ conditions, ruleId }) => {
        return conditions.map(condition => {
            return (
                <Box key={`cond${condition.id}`} sx={{ gap: 2, p: theme => theme.spacing(1, 0, 0, 8) }}>
                    <Box sx={{ gap: 2, display: 'flex', flexDirection: 'row' }}>
                        {condition.type === 'rule_condition_combine' && <ConditionCombine condition={condition} rm={deleteCondition} />}

                        {condition.type !== 'rule_condition_combine' && (
                            <ConditionSingle condition={condition} rm={deleteCondition} data={data} />
                        )}
                    </Box>

                    {condition.type === 'rule_condition_combine' && (
                        <>
                            <Conditions conditions={condition.conditions} ruleId={ruleId} />
                            <AddCondition parentId={condition.id} ruleId={ruleId} rules={rules} setRules={setRules} />
                        </>
                    )}
                </Box>
            )
        })
    }

    const Actions = ({ actions }) => {
        return actions.map(action => <Action key={`action${action.id}`} action={action} rm={deleteAction} groupedData={data.grouped} />)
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
        <DatePickerWrapper>
            <Breadcrumbs
                title={t(router.query.promotion > 0 ? 'lb_update_promotion' : 'lb_new_promotion')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_promotions'), href: ROUTE_SYSTEM_PROMOTIONS }
                ]}
            />
            <Card>
                <form onSubmit={formik.handleSubmit}>
                    <CardHeader title={t('lb_basic_info')} />
                    <CardContent>
                        <Grid container spacing={5}>
                            <Grid item xs={12} md={8} xl={6}>
                                <Grid container spacing={5}>
                                    <Grid item xs={12}>
                                        <FormControl fullWidth required sx={{ mb: 1 }}>
                                            <TextField
                                                id='descripton'
                                                label={t('lb_pr_desc')}
                                                placeholder={t('ph_pr_desc')}
                                                error={Boolean(formik.errors?.description)}
                                                {...formik.getFieldProps('description')}
                                            />
                                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.description}</FormHelperText>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <FormControl fullWidth required sx={{ mb: 1 }}>
                                            <DatePicker
                                                id='from_date'
                                                selected={formik.values.from_date}
                                                dateFormat='MMM dd, yyyy'
                                                onChange={date => date && formik.setFieldValue('from_date', date)}
                                                customInput={<CustomInput fullWidth label={t('lb_pr_from')} />}
                                            />
                                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.from_date}</FormHelperText>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <FormControl fullWidth required sx={{ mb: 1 }}>
                                            <DatePicker
                                                id='to_date'
                                                selected={formik.values.to_date}
                                                dateFormat='MMM d, yyyy'
                                                onChange={date => date && formik.setFieldValue('to_date', date)}
                                                customInput={<CustomInput fullWidth label={t('lb_pr_to')} />}
                                            />
                                            <FormHelperText sx={{ color: 'error.main' }}>{formik.errors?.to_date}</FormHelperText>
                                        </FormControl>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    </CardContent>

                    <CardHeader title={t('lb_criteria')} />
                    <CardContent sx={{ minWidth: 900, minHeight: 250 }}>
                        <Typography variant='body1'>If the sold items matches any of the following rule(s)</Typography>

                        {rules.map((rule, i) => (
                            <Card sx={{ borderLeft: 2, mb: 3, boxShadow: 0 }} key={`rulecard${i}`}>
                                <Conditions conditions={rule.conditions} ruleId={rule.id} />
                                {rule.conditions.length === 0 && <AddCondition ruleId={rule.id} rules={rules} setRules={setRules} />}
                                <Typography variant='body1' sx={{ px: 8, pt: 6 }}>
                                    Apply discount(s)
                                </Typography>
                                <Actions actions={rule.actions} />
                                <AddAction ruleId={rule.id} rules={rules} setRules={setRules} />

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
        </DatePickerWrapper>
    )
}

export default PromotionForm
