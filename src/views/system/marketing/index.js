import Breadcrumbs from "@components/breadcrumbs"
import Tabs from "./Tabs"
import Coupons from "./Coupons"
import Dates from "./Dates"
import Documents from "./Documents"
import EmailCampaigns from "./EmailCampaigns"
import GiftCards from "./GiftCards"
import SmsCampaigns from "./SmsCampaigns"
import Projects from "./Projects"
import { Fragment, useState } from "react"
import { Row, Col, TabContent, TabPane, Card, CardBody } from "reactstrap"

import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/react/pages/page-account-settings.scss"

const Marketing = () => {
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
            <Breadcrumbs
                breadCrumbTitle="Marketing"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbActive="Marketing"
            />
            {data !== null ? (
                <Row>
                    <Col className="mb-2 mb-md-0" md="2">
                        <Tabs activeTab={activeTab} toggleTab={toggleTab} />
                    </Col>
                    <Col md="10">
                        <Card>
                            <CardBody>
                                <TabContent activeTab={activeTab}>
                                    <TabPane tabId="1">
                                        <Projects />
                                    </TabPane>
                                    <TabPane tabId="2">
                                        <Documents />
                                    </TabPane>
                                    <TabPane tabId="3">
                                        <Dates />
                                    </TabPane>
                                    <TabPane tabId="4">
                                        <GiftCards data={data.social} />
                                    </TabPane>
                                    <TabPane tabId="5">
                                        <Coupons data={data.social} />
                                    </TabPane>
                                    <TabPane tabId="6">
                                        <SmsCampaigns data={data.social} />
                                    </TabPane>
                                    <TabPane tabId="7">
                                        <EmailCampaigns data={data.social} />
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

export default Marketing
