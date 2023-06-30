// ** React Imports
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Card, Tab } from '@mui/material'
import { TabList, TabPanel, TabContext } from '@mui/lab'

// ** Source Imports
import Balancesheet from './Balancesheet'
import IncomeStatement from './IncomeStatement'
import Journal from './Journal'
import LatestTransactions from './LatestTransactions'
import Ledger from './Ledger'
import TrialBalance from './TrialBalance'

const Accounts = () => {
    const { t } = useTranslation()
    const [value, setValue] = useState('1')

    return (
        <Card>
            <TabContext value={value}>
                <TabList scrollButtons variant='scrollable' onChange={(event, newValue) => setValue(newValue)}>
                    <Tab value='1' label={t('lb_acc_latest_transactions')} />
                    <Tab value='2' label={t('lb_acc_journal')} />
                    <Tab value='3' label={t('lb_acc_ledger')} />
                    <Tab value='4' label={t('lb_acc_trial_balance')} />
                    <Tab value='5' label={t('lb_acc_balacesheet')} />
                    <Tab value='6' label={t('lb_acc_income_statement')} />
                </TabList>
                <TabPanel value='1'>
                    <LatestTransactions />
                </TabPanel>
                <TabPanel value='2'>
                    <Journal />
                </TabPanel>
                <TabPanel value='3'>
                    <Ledger />
                </TabPanel>
                <TabPanel value='4'>
                    <TrialBalance />
                </TabPanel>
                <TabPanel value='5'>
                    <Balancesheet />
                </TabPanel>
                <TabPanel value='6'>
                    <IncomeStatement />
                </TabPanel>
            </TabContext>
        </Card>
    )
}

export default Accounts
