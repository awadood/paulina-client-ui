import Breadcrumbs from "@components/breadcrumbs"
import { Fragment, useState } from "react"
import { Row, Col, TabContent, TabPane, Card, CardBody } from "reactstrap"

import Tabs from "./Tabs"
import ManualSurveys from "./manual"
import Questionnaires from "./questionnaire"

import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/react/pages/page-account-settings.scss"

const FeedbackForms = () => {
    const [activeTab, setActiveTab] = useState("1")

    const toggleTab = (tab) => {
        setActiveTab(tab)
    }

    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="Customer Feedback Forms"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbActive="Customer Feedback Forms"
            />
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
