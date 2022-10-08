// ** React Imports
import { Fragment } from "react"
import { useParams } from "react-router"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap"

// ** Source Import
import CustomerForm from "./CustomerForm"
import Breadcrumbs from "@src/views/util/breadcrumbs"
import { ROUTE_CUSTOMERS } from "@src/router/routes/Modules"

const CustomerFormCard = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const params = useParams()

    const afterCreateUpdateEventHandled = () => {
        navigate(ROUTE_CUSTOMERS)
    }

    return (
        <Fragment>
            <Breadcrumbs title={t("customers")} data={[{ title: t("customers"), link: ROUTE_CUSTOMERS }, { title: t("lb_definition") }]} />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{t("lb_c_info")}</CardTitle>
                </CardHeader>

                <CardBody>
                    <CustomerForm customerId={params.customerId} callback={afterCreateUpdateEventHandled} />
                </CardBody>
            </Card>
        </Fragment>
    )
}

export default CustomerFormCard
