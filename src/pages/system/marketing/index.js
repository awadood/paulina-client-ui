import Breadcrumbs from "@src/views/util/breadcrumbs"
import Tabs from "./Tabs"
import Coupons from "./Coupons"
import Dates from "./Dates"
import Documents from "./Documents"
import EmailCampaigns from "./EmailCampaigns"
import GiftCards from "./GiftCards"
import SmsCampaigns from "./SmsCampaigns"
import Projects from "./Projects"
import { Fragment, useState } from "react"
import { useTranslation } from "react-i18next"
import { Row, Col, TabContent, TabPane, Card, CardBody } from "reactstrap"
import { ROUTE_SYSTEM } from "@src/router/routes/Modules"

import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/react/pages/page-account-settings.scss"
import avatar11 from "@src/assets/images/avatars/11-small.png"
import avatar3 from "@src/assets/images/avatars/3-small.png"

const Marketing = () => {
    const { t } = useTranslation()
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
                    profileImg: avatar11,
                    id: "johndoe"
                },
                google: {
                    profileImg: avatar3,
                    id: "luraweber"
                },
                facebook: {},
                github: {}
            }
        }
    }

    const [activeTab, setActiveTab] = useState("1"),
        [data] = useState(d)

    const toggleTab = (tab) => {
        setActiveTab(tab)
    }

    return (
        <Fragment>
            <Breadcrumbs title={t("Marketing")} data={[{ title: t("system"), link: ROUTE_SYSTEM }, { title: t("Marketing") }]} />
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
