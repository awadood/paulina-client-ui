// ** React Imports
import { Fragment } from "react"
import { useParams } from "react-router"
import { useTranslation } from "react-i18next"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import BillForm from "../BillForm"
import { ROUTE_ROSTER } from "@src/router/routes/Modules"

const Bill = (props) => {
    const { t } = useTranslation()
    const params = useParams()
    console.log(`booking id is ${params.bookingId}`)

    return (
        <Fragment>
            <Breadcrumbs title={t("bill")} data={[{ title: t("agenda"), link: ROUTE_ROSTER }, { title: t("bill") }]} />
            <BillForm discountId={params.bookingId} />
        </Fragment>
    )
}

export default Bill
