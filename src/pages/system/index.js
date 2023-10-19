// ** Next Import
import Link from 'next/link'
import { Trans } from 'react-i18next'

// ** MUI Imports
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import { styled } from '@mui/material/styles'
import CardContent from '@mui/material/CardContent'

const settings = [
    {
        title: 'lb_sys_business_settings',
        options: [
            {
                title: 'system_promotions',
                subtitle: 'system_promotions_desc',
                href: '/system/promotions'
            },
            {
                title: 'system_services',
                subtitle: 'system_services_desc',
                href: '/system/services'
            },
            {
                title: 'system_inventory',
                subtitle: 'system_inventory_desc',
                href: '/system/inventory'
            },
            {
                title: 'system_discounts',
                subtitle: 'system_discounts_desc',
                href: '/system/discounts'
            },
            {
                title: 'system_expenses',
                subtitle: 'system_expenses_desc',
                href: '/system/expenses'
            },
            {
                title: 'system_date_types',
                subtitle: 'system_date_types_desc',
                href: '/system/date-types'
            },
            {
                title: 'system_taxes',
                subtitle: 'system_taxes_desc',
                href: '/system/taxes'
            },
            {
                title: 'system_setup',
                subtitle: 'system_setup_desc',
                href: '/system/setup'
            }
        ]
    },
    {
        title: 'lb_sys_staff_settings',
        options: [
            {
                title: 'system_users',
                subtitle: 'system_users_desc',
                href: '/system/users'
            },
            {
                title: 'system_schedules',
                subtitle: 'system_schedules_desc',
                href: '/system/business-hours'
            }
        ]
    },
    {
        title: 'lb_sys_feedback_settings',
        options: [
            {
                title: 'system_doc_types',
                subtitle: 'system_doc_types_desc',
                href: '/system/document-types'
            },
            {
                title: 'system_questionnaires',
                subtitle: 'system_questionnaires_desc',
                href: '/system/surveys'
            },
            {
                title: 'system_marketing',
                subtitle: 'system_marketing_desc',
                href: '/system/marketing'
            }
        ]
    }
]

const StyledCardContent = styled(CardContent)(({ theme }) => ({
    paddingTop: `${theme.spacing(20)}`,
    paddingBottom: `${theme.spacing(10)} !important`,
    [theme.breakpoints.up('sm')]: {
        paddingLeft: `${theme.spacing(20)} !important`,
        paddingRight: `${theme.spacing(20)} !important`
    }
}))

const renderSettings = () => {
    return settings.map((setting, i) => {
        return (
            <StyledCardContent key={`settings${i}`}>
                <Typography sx={{ mb: 3, fontWeight: 500, textAlign: 'start', fontSize: '1.625rem', lineHeight: 1.385 }}>
                    <Trans i18nKey={setting.title} />
                </Typography>
                <Grid container spacing={6}>
                    {setting.options.map((option, j) => (
                        <Grid item xs={12} sm={6} md={4} key={`option${j}`}>
                            <Box
                                sx={{
                                    p: 3,
                                    height: '100%',
                                    display: 'flex',
                                    borderRadius: 1,
                                    flexDirection: 'column',
                                    alignItems: 'start',
                                    border: theme => `0px solid ${theme.palette.divider}`
                                }}
                            >
                                <Typography
                                    variant='h5'
                                    sx={{ mb: 1.5, fontWeight: 700, textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                                    component={Link}
                                    href={option.href}
                                >
                                    <Trans i18nKey={option.title} />
                                </Typography>
                                <Typography
                                    sx={{
                                        overflow: 'hidden',
                                        WebkitLineClamp: '2',
                                        display: '-webkit-box',
                                        color: 'text.secondary',
                                        textOverflow: 'ellipsis',
                                        WebkitBoxOrient: 'vertical'
                                    }}
                                >
                                    <Trans i18nKey={option.subtitle} />
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </StyledCardContent>
        )
    })
}

const System = () => {
    return <Card sx={{ pb: 20 }}>{renderSettings()}</Card>
}

export default System
