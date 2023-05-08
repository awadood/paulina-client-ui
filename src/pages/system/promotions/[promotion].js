// ** React Imports
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import {
    Avatar,
    Box,
    Card,
    Button,
    Checkbox,
    CardContent,
    CardHeader,
    Divider,
    FormControl,
    FormControlLabel,
    Grid,
    InputAdornment,
    IconButton,
    InputLabel,
    LinearProgress,
    OutlinedInput,
    TextField,
    Typography
} from '@mui/material'
import { styled, useTheme } from '@mui/material/styles'
import { Timeline, TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator } from '@mui/lab'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import CustomAvatar from 'src/@core/components/mui/avatar'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_PROMOTIONS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

const RulesLine = styled(Timeline)({
    paddingLeft: 0,
    paddingRight: 0,
    '& .MuiTimelineItem-root': {
        width: '100%',
        '&:before': {
            display: 'none'
        }
    }
})

const rules = [
    {
        conditions: [
            {
                type: 'rule_condition_combine',
                aggregator: 'all',
                value: true,
                conditions: [
                    { type: 'rule_condition_service', operator: 'belongs to', value: [1] },
                    { type: 'rule_condition_product', operator: 'belongs to', value: [2] },
                    {
                        type: 'rule_condition_combine',
                        aggregator: 'any',
                        value: true,
                        conditions: [
                            { type: 'rule_condition_customer', operator: 'is one of', value: [72, 42] },
                            { type: 'rule_condition_customer', operator: 'does not belong to', value: [1] }
                        ]
                    }
                ]
            }
        ],
        actions: [
            { discount_type: 'fixed', discount_value: 100, products: { groups: [1, 2], 0: 1, 1: 2, 2: 3 } },
            { discount_type: 'percentage', discount_value: 100, services: { groups: [1, 2], 0: 1, 1: 2, 2: 3 } }
        ]
    },
    {
        conditions: [
            {
                type: 'rule_condition_combine',
                value: true,
                aggregator: 'all',
                conditions: [{ type: 'rule_condition_service', operator: 'belongs to', value: [1] }]
            }
        ],
        actions: [{ discount_type: 'percentage', discount_value: 50, services: ['all'] }]
    },
    {
        conditions: [
            {
                type: 'rule_condition_combine',
                value: true,
                aggregator: 'any',
                conditions: [
                    { type: 'rule_condition_service', operator: 'belongs to', value: [1] },
                    { type: 'rule_condition_product', operator: 'belongs to', value: [1] },
                    { type: 'rule_condition_customer', operator: 'is one of', value: [72, 42] }
                ]
            }
        ],
        actions: [{ discount_type: 'percentage', discount_value: 30, services: { groups: [1] } }]
    }
]

const PromotionForm = () => {
    // ** State
    const router = useRouter()
    const { t } = useTranslation()
    const theme = useTheme()

    const renderRule = rule => {
        return rules.map((rule, r) => {
            return rule['conditions'].map((condition, c1) => {
                if (condition['type'] === 'rule_condition_combine') {
                    return condition['conditions'].map((conditionL2, c2) => {
                        return <Typography>{conditionL2['type']}</Typography>
                    })
                } else {
                    return <Typography>{condition['type']}</Typography>
                }
            })
        })
    }
    const data = [
        {
            progress: 64,
            stats: '$545.69',
            title: 'Earnings',
            avatarIcon: 'tabler:currency-dollar'
        },
        {
            progress: 59,
            title: 'Profit',
            stats: '$256.34',
            avatarColor: 'info',
            progressColor: 'info',
            avatarIcon: 'tabler:chart-pie-2'
        },
        {
            progress: 22,
            stats: '$74.19',
            title: 'Expense',
            avatarColor: 'error',
            progressColor: 'error',
            avatarIcon: 'tabler:brand-paypal'
        }
    ]
    return (
        <Fragment>
            <Breadcrumbs
                title={t(router.query.promotion > 0 ? 'lb_update_promotion' : 'lb_new_promotion')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_promotions'), href: ROUTE_SYSTEM_PROMOTIONS }
                ]}
            />
            <Card>
                <CardContent>
                    <Grid container spacing={6}>
                        <Grid item xs={12} md={8} xl={6}>
                            <Grid container spacing={6}>
                                <Grid item xs={12}>
                                    <TextField fullWidth id='descripton' value={''} label={t('lb_pr_desc')} placeholder={t('ph_pr_desc')} />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        name='expiry'
                                        value={'expiry'}
                                        autoComplete='off'
                                        label='Expiry Date'
                                        placeholder='MM/YY'
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField fullWidth name='cvc' value={'cvc'} label='CVC Code' autoComplete='off' />
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </CardContent>

                <CardContent>
                    <Box sx={{ mt: 6, borderRadius: 1, p: theme.spacing(4, 5), border: `1px solid ${theme.palette.divider}` }}>
                        <Grid container spacing={6}>
                            <Grid item xs={12}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
                                    <RulesLine sx={{ my: 0, py: 0 }}>
                                        <TimelineItem>
                                            <TimelineSeparator>
                                                <TimelineDot color='secondary' sx={{ mt: 1.5 }} />
                                                <TimelineConnector />
                                            </TimelineSeparator>
                                            <TimelineContent sx={{ pt: 0, mt: 0, mb: theme => `${theme.spacing(2)} !important` }}>
                                                <Typography variant='body1'>If __ANY__ of the conditions are __TRUE__ X</Typography>
                                                <Button variant='text' color='info' size='small' sx={{ left: -10 }}>
                                                    Add Condition
                                                </Button>
                                                <Typography variant='body1'>Project meeting with john @10:15am</Typography>
                                                <Box sx={{ pl: 5, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                                    <Typography variant='body1'>Lester McCarthy (Client)</Typography>
                                                    <Typography variant='body1'>CEO of Infibeam</Typography>
                                                </Box>
                                            </TimelineContent>
                                        </TimelineItem>
                                        <TimelineItem>
                                            <TimelineSeparator>
                                                <TimelineDot color='secondary' sx={{ mt: 1.5 }} />
                                                <TimelineConnector />
                                            </TimelineSeparator>
                                            <TimelineContent sx={{ pt: 0, mt: 0, mb: theme => `${theme.spacing(2)} !important` }}>
                                                <Typography variant='body1'>Then apply discount(s)</Typography>
                                                <Button variant='text' color='info' size='small' sx={{ left: -10 }}>
                                                    Add Item
                                                </Button>
                                            </TimelineContent>
                                        </TimelineItem>
                                    </RulesLine>
                                    <Button variant='text' size='small' sx={{ left: -10 }}>
                                        Delete Rule
                                    </Button>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                    <Grid container spacing={6}>
                        <Grid item xs={12} md={8} xl={6}>
                            <Grid container spacing={6}>
                                <Grid item xs={12}>
                                    <Typography variant='subtitle2' sx={{ fontWeight: 500 }}>
                                        {t('lb_criteria')}
                                    </Typography>
                                </Grid>
                            </Grid>
                            <Divider sx={{ m: '0 !important' }} />
                        </Grid>
                        <Grid item xs={12} md={8} xl={6}>
                            <Grid container spacing={6}>
                                <Grid item xs={12}>
                                    <Typography variant='body1'>If the sold items matches any of the following rule(s)</Typography>

                                    <RulesLine sx={{ my: 0, py: 0 }}>
                                        <TimelineItem>
                                            <TimelineSeparator>
                                                <TimelineDot color='warning' sx={{ mt: 1.5 }} />
                                                <TimelineConnector />
                                            </TimelineSeparator>
                                            <TimelineContent sx={{ pt: 0, mt: 0, mb: theme => `${theme.spacing(2)} !important` }}>
                                                <Typography variant='body1'>If __ANY__ of the conditions are __TRUE__ X</Typography>
                                                <Button variant='text' size='small' sx={{ left: -10 }}>
                                                    Add Condition
                                                </Button>
                                                <Typography variant='body1'>Project meeting with john @10:15am</Typography>
                                                <Box sx={{ pl: 5, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                                    <Typography variant='body1'>Lester McCarthy (Client)</Typography>
                                                    <Typography variant='body1'>CEO of Infibeam</Typography>
                                                </Box>
                                            </TimelineContent>
                                        </TimelineItem>

                                        <TimelineItem sx={{ minHeight: 0 }}>
                                            <TimelineSeparator>
                                                <TimelineDot color='primary' sx={{ mt: 1.5 }} />
                                            </TimelineSeparator>
                                            <TimelineContent sx={{ pt: 0, mt: 0 }}>
                                                <Button variant='text' size='small' sx={{ left: -10 }}>
                                                    Add Rule
                                                </Button>
                                            </TimelineContent>
                                        </TimelineItem>
                                    </RulesLine>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Fragment>
    )
}

export default PromotionForm
