import { Fragment, useState } from "react"
import { useTranslation } from "react-i18next"
import { Row, Col, TabContent, TabPane } from "reactstrap"

import Breadcrumbs from "@src/views/util/breadcrumbs"

import Tabs from "./Tabs"
import ManualSurveys from "./manual"
import Questionnaires from "./questionnaire"
import { ROUTE_SYSTEM } from "../../../router/routes/Modules"

import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/react/pages/page-account-settings.scss"

const FeedbackForms = () => {
    const [activeTab, setActiveTab] = useState("1")
    const { t } = useTranslation()

    const toggleTab = (tab) => {
        setActiveTab(tab)
    }

    return (
        <Fragment>
            <Breadcrumbs title={t("Surveys")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("Customers Feedback") }]} />

            <Row>
                <Col className="mb-2 mb-md-0" md="2">
                    <Tabs activeTab={activeTab} toggleTab={toggleTab} />
                </Col>
                <Col md="10">
                    <TabContent activeTab={activeTab}>
                        <TabPane tabId="1">
                            <Questionnaires />
                        </TabPane>
                        <TabPane tabId="2">
                            <ManualSurveys />
                        </TabPane>
                    </TabContent>
                </Col>
            </Row>
        </Fragment>
    )
}

export default FeedbackForms
