// ** React Imports
import { Fragment } from "react"
import { useParams } from "react-router"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap"

// ** Source Import
import ServiceForm from "./ServiceForm"
import Breadcrumbs from "@src/views/util/breadcrumbs"
import { ROUTE_SYSTEM_SERVICES, ROUTE_SYSTEM } from "@src/router/routes/Modules"

const ServiceFormCard = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const params = useParams()

    const afterCreateUpdateEventHandled = () => {
        navigate(ROUTE_SYSTEM_SERVICES)
    }

    return (
        <Fragment>
            <Breadcrumbs
                title={t("system_services")}
                data={[
                    { title: t("system"), link: ROUTE_SYSTEM },
                    { title: t("system_services"), link: ROUTE_SYSTEM_SERVICES },
                    { title: t("lb_definition") }
                ]}
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{t("lb_s_info")}</CardTitle>
                </CardHeader>

                <CardBody>
                    <ServiceForm serviceId={params.serviceId} callback={afterCreateUpdateEventHandled} />
                </CardBody>
            </Card>
        </Fragment>
    )
}

export default ServiceFormCard
