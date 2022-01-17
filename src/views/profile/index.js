import Breadcrumbs from "@components/breadcrumbs"
import Tabs from "./Tabs"
import GeneralInfo from "./GeneralInfo"
import ChangePassword from "./ChangePassword"
import Information from "./Information"
import Subscription from "./Subscription"
import Notification from "./Notification"
import { Fragment, useState } from "react"
import { Row, Col, TabContent, TabPane, Card, CardBody } from "reactstrap"

import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/react/pages/page-account-settings.scss"

const Accounts = () => {
    const d = {
        social: {
            socialLinks: {
                twitter: "https://www.twitter.com",
                facebook: "",
                google: "",
                linkedIn: "https://www.linkedin.com",
                instagram: "",
                quora: ""
            },
            connections: {
                twitter: {
                    profileImg: require("@src/assets/images/avatars/11-small.png").default,
                    id: "johndoe"
                },
                google: {
                    profileImg: require("@src/assets/images/avatars/3-small.png").default,
                    id: "luraweber"
                },
                facebook: {},
                github: {}
            }
        }
    }

    const [activeTab, setActiveTab] = useState("1"),
        [data, setData] = useState(d)

    const toggleTab = (tab) => {
        setActiveTab(tab)
    }

    return (
        <Fragment>
            <Breadcrumbs breadCrumbTitle="Accounts" breadCrumbParentTitle="System" breadCrumbParentLink="/system" breadCrumbActive="Accounts" />
            {data !== null ? (
                <Row>
                    <Col className="mb-2 mb-md-0" md="3">
                        <Tabs activeTab={activeTab} toggleTab={toggleTab} />
                    </Col>
                    <Col md="9">
                        <Card>
                            <CardBody>
                                <TabContent activeTab={activeTab}>
                                    <TabPane tabId="1">
                                        <GeneralInfo />
                                    </TabPane>
                                    <TabPane tabId="2">
                                        <ChangePassword />
                                    </TabPane>
                                    <TabPane tabId="3">
                                        <Information />
                                    </TabPane>
                                    <TabPane tabId="4">
                                        <Subscription data={data.social} />
                                    </TabPane>
                                    <TabPane tabId="5">
                                        <Notification data={data.social} />
                                    </TabPane>
                                </TabContent>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            ) : null}
        </Fragment>
    )
}

export default Accounts
