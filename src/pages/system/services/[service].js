// ** React Imports
import { useRouter } from 'next/router'
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Card } from '@mui/material'

// ** Source Import
import ServiceForm from './ServiceForm'
import { ROUTE_SYSTEM, ROUTE_SYSTEM_SERVICES } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

const ServiceFormCard = () => {
    const { t } = useTranslation()
    const router = useRouter()

    return (
        <Fragment>
            <Breadcrumbs
                title={t(router.query.service > 0 ? 'lb_update_service' : 'lb_new_service')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_services'), href: ROUTE_SYSTEM_SERVICES }
                ]}
            />
            <Card>
                <ServiceForm serviceId={router.query.service} callback={() => router.replace(ROUTE_SYSTEM_SERVICES)} />
            </Card>
        </Fragment>
    )
}

export default ServiceFormCard
