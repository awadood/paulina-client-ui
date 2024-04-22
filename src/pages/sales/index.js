// ** React Imports
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Card, Tab } from '@mui/material'
import { TabList, TabPanel, TabContext } from '@mui/lab'

// ** Source Imports
import Bills from './bills'
import QuickSale from './quick-sale'
import Icon from 'src/@core/components/icon'

const Sales = () => {
    const { t } = useTranslation()
    const [activeTab, setActiveTab] = useState('1')

    return (
        <Card>
            <TabContext value={activeTab}>
                <TabList onChange={(event, newValue) => setActiveTab(newValue)} aria-label='icon tabs'>
                    <Tab value='1' label={t('lb_quick_sale')} icon={<Icon icon='mdi:printer-point-of-sale-plus' />} />
                    <Tab value='2' label={t('lb_opened_bills')} icon={<Icon icon='mdi:printer-point-of-sale-edit' />} />
                    <Tab value='3' label={t('lb_closed_bills')} icon={<Icon icon='mdi:printer-point-of-sale-cancel' />} />
                    <Tab value='4' label={t('lb_recent_bills')} icon={<Icon icon='mdi:printer-pos-check' />} />
                    <Tab value='5' label={t('lb_refunds')} icon={<Icon icon='mdi:cash-refund' />} />
                </TabList>
                <TabPanel value='1'>
                    <QuickSale />
                </TabPanel>
                <TabPanel value='2' sx={{ p: 0 }}>
                    <Bills closed={false} />
                </TabPanel>
                <TabPanel value='3' sx={{ p: 0 }}>
                    <Bills />
                </TabPanel>
                <TabPanel value='4' sx={{ p: 0 }}>
                    <Bills closed={true} />
                </TabPanel>
                <TabPanel value='5' sx={{ p: 0 }}>
                    <Bills closed={true} />
                </TabPanel>
            </TabContext>
        </Card>
    )
}

export default Sales
