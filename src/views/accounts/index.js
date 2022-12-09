// ** React Imports
import { Fragment, useState } from "react"
// import { Link } from "react-router-dom"
import { Row, Col, TabContent, TabPane, Card, CardBody } from "reactstrap"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import Tabs from "./Tabs"
import Balancesheet from "./Balancesheet"
import IncomeStatement from "./IncomeStatement"
import Journal from "./Journal"
import LatestTransactions from "./LatestTransactions"
import Ledger from "./Ledger"
import TrialBalance from "./TrialBalance"

// ** Styles
import "@styles/react/libs/flatpickr/flatpickr.scss"
import "@styles/react/pages/page-account-settings.scss"

import avatar3 from "@src/assets/images/avatars/3-small.png"
import avatar11 from "@src/assets/images/portrait/small/11-small.jpg"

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

    const [activeTab, setActiveTab] = useState("2"),
        [data] /*, setData]*/ = useState(d)

    const toggleTab = (tab) => {
        setActiveTab(tab)
    }

    return (
        <Fragment>
            <Breadcrumbs title="Accounts" data={[{ title: "System", link: "/system" }, { title: "Accounts" }]} />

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
                                        <LatestTransactions />
                                    </TabPane>
                                    <TabPane tabId="2">
                                        <Journal />
                                    </TabPane>
                                    <TabPane tabId="3">
                                        <Ledger />
                                    </TabPane>
                                    <TabPane tabId="4">
                                        <TrialBalance data={data.social} />
                                    </TabPane>
                                    <TabPane tabId="5">
                                        <Balancesheet data={data.social} />
                                    </TabPane>
                                    <TabPane tabId="6">
                                        <IncomeStatement data={data.social} />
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
