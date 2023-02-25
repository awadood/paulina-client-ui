// ** React Imports
import { Fragment, useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Card, Tab, Typography } from '@mui/material'
import { TabList, TabPanel, TabContext } from '@mui/lab'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import { ROUTE_SYSTEM } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

const Marketing = () => {
    const { t } = useTranslation()
    const [value, setValue] = useState('1')

    return (
        <Fragment>
            <Breadcrumbs title={t('system_marketing')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                <TabContext value={value}>
                    <TabList scrollButtons variant='scrollable' onChange={(event, newValue) => setValue(newValue)}>
                        <Tab value='1' label={t('lb_marketing_project')} icon={<Icon icon='eos-icons:project-outlined' />} />
                        <Tab value='2' label={t('lb_marketing_document')} icon={<Icon icon='ic:outline-document-scanner' />} />
                        <Tab value='3' label={t('lb_marketing_date')} icon={<Icon icon='mdi:clock-fast' />} />
                        <Tab value='4' label={t('lb_marketing_gift_card')} icon={<Icon icon='fluent:gift-card-money-24-regular' />} />
                        <Tab value='5' label={t('lb_marketing_coupon')} icon={<Icon icon='mdi:coupon-outline' />} />
                        <Tab value='6' label={t('lb_marketing_sms')} icon={<Icon icon='la:sms' />} />
                        <Tab value='7' label={t('lb_marketing_email')} icon={<Icon icon='ic:outline-email' />} />
                    </TabList>
                    <TabPanel value='1'>
                        <Typography>Projects will come here</Typography>
                    </TabPanel>
                    <TabPanel value='2'>
                        <Typography>Documents will come here</Typography>
                    </TabPanel>
                    <TabPanel value='3'>
                        <Typography>Dates will come here</Typography>
                    </TabPanel>
                    <TabPanel value='4'>
                        <Typography>GiftCards will come here</Typography>
                    </TabPanel>
                    <TabPanel value='5'>
                        <Typography>Coupons will come here</Typography>
                    </TabPanel>
                    <TabPanel value='6'>
                        <Typography>SmsCampaigns will come here</Typography>
                    </TabPanel>
                    <TabPanel value='7'>
                        <Typography>EmailCampaigns will come here</Typography>
                    </TabPanel>
                </TabContext>
            </Card>
        </Fragment>
    )
}

export default Marketing
