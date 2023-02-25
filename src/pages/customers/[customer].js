// ** React Imports
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Card } from '@mui/material'

// ** Source Import
import CustomerForm from './CustomerForm'
import { ROUTE_SYSTEM, ROUTE_CUSTOMERS } from 'src/utility/routes'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

const CustomerFormCard = () => {
    const { t } = useTranslation()
    const router = useRouter()
    const [customer, setCustomer] = useState({ id: 0 })

    useEffect(() => {
        if (router.isReady) setCustomer({ id: +router.query.customer })
    }, [router.isReady])

    return (
        <Fragment>
            <Breadcrumbs
                title={t(+router.query.customer > 0 ? 'lb_update_customer' : 'lb_new_customer')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('customers'), href: ROUTE_CUSTOMERS }
                ]}
            />
            <Card>
                <CustomerForm customer={customer} callback={() => router.replace(ROUTE_CUSTOMERS)} />
            </Card>
        </Fragment>
    )
}

export default CustomerFormCard
