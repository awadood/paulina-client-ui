// ** React Imports
import { Fragment, useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Card, Tab, Typography } from '@mui/material'
import { TabList, TabPanel, TabContext } from '@mui/lab'

// ** Source Imports
import ManualSurveys from './manual'
import Questionnaires from './questionnaire'
import Icon from 'src/@core/components/icon'
import { ROUTE_SYSTEM } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

const Surveys = () => {
    const { t } = useTranslation()
    const [value, setValue] = useState('1')

    return (
        <Fragment>
            <Breadcrumbs title={t('system_questionnaires')} links={[{ title: t('system'), href: ROUTE_SYSTEM }]} />

            <Card>
                <TabContext value={value}>
                    <TabList scrollButtons variant='scrollable' onChange={(event, newValue) => setValue(newValue)}>
                        <Tab value='1' label={t('lb_questionnaires')} icon={<Icon icon='ic:outline-question-answer' />} />
                        <Tab value='2' label={t('lb_third_party_survey')} icon={<Icon icon='carbon:license-third-party' />} />
                    </TabList>
                    <TabPanel value='1' sx={{ px: 0 }}>
                        <Questionnaires />
                    </TabPanel>
                    <TabPanel value='2' sx={{ px: 0 }}>
                        <ManualSurveys />
                    </TabPanel>
                </TabContext>
            </Card>
        </Fragment>
    )
}

export default Surveys
