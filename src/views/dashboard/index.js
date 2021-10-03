import { useContext } from "react"
import { Row, Col } from "reactstrap"
import { Activity, Box, Cloud, CornerRightUp, DollarSign, RotateCcw } from "react-feather"

import StatsVertical from "@components/widgets/stats/StatsVertical"
import { ThemeColors } from "@src/utility/context/ThemeColors"

import Absentees from "./Absentees"
import ImportantDates from "./ImportantDates"
import OngoingPromotions from "./OngoingPromotions"
import Sales from "./Sales"

import "@styles/react/libs/charts/apex-charts.scss"
import "@styles/base/pages/dashboard-ecommerce.scss"

const Dashboard = () => {
    const { colors } = useContext(ThemeColors),
        trackBgColor = "#e9ecef"

    return (
        <div id="dashboard-ecommerce">
            <Row>
                {/* Stats With Icons */}
                <Col xl="2" md="4" sm="6">
                    <StatsVertical icon={<DollarSign size={21} />} color="primary" stats="$48.9k" statTitle="Sales" />
                </Col>
                <Col xl="2" md="4" sm="6">
                    <StatsVertical icon={<Activity size={21} />} color="success" stats="23" statTitle="Appointments" />
                </Col>
                <Col xl="2" md="4" sm="6">
                    <StatsVertical icon={<Cloud size={21} />} color="info" stats="12" statTitle="Services" />
                </Col>
                <Col xl="2" md="4" sm="6">
                    <StatsVertical icon={<Box size={21} />} color="warning" stats="5" statTitle="Products" />
                </Col>
                <Col xl="2" md="4" sm="6">
                    <StatsVertical icon={<RotateCcw size={21} />} color="secondary" stats="$0" statTitle="Refunds" />
                </Col>
                <Col xl="2" md="4" sm="6">
                    <StatsVertical icon={<CornerRightUp size={21} />} color="danger" stats="$120" statTitle="Expense" />
                </Col>
                {/* Stats With Icons */}
            </Row>
            <Row className="match-height">
                <Col lg="4" md="6" xs="12">
                    <ImportantDates />
                </Col>
                <Col lg="4" md="6" xs="12">
                    <OngoingPromotions />
                </Col>
                <Col lg="4" md="6" xs="12">
                    <Absentees colors={colors} trackBgColor={trackBgColor} />
                </Col>
            </Row>
            <Row className="match-height">
                <Col lg="12" xs="12">
                    <Sales />
                </Col>
            </Row>
        </div>
    )
}

export default Dashboard
