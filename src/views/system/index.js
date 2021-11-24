import { Fragment, useState } from "react"
import { Link } from "react-router-dom"
import { Row, Col, Card, CardBody, CardImg } from "reactstrap"
import { FormattedMessage } from "react-intl"

// ** Styles
import "@styles/base/pages/page-knowledge-base.scss"
import "@styles/react/libs/tables/react-dataTable-component.scss"

const SystemSettings = () => {
    const settings = [
        {
            id: 1,
            category: "promotions",
            img: require("@src/assets/images/illustration/sales.svg").default,
            title: <FormattedMessage id="system_promotions" />,
            desc: <FormattedMessage id="system_promotions_desc" />
        },
        {
            id: 2,
            category: "discounts",
            img: require("@src/assets/images/illustration/marketing.svg").default,
            title: <FormattedMessage id="system_discounts" />,
            desc: <FormattedMessage id="system_discounts_desc" />
        },
        {
            id: 3,
            category: "services",
            img: require("@src/assets/images/illustration/api.svg").default,
            title: <FormattedMessage id="system_services" />,
            desc: <FormattedMessage id="system_services_desc" />
        },
        {
            id: 4,
            category: "inventory",
            img: require("@src/assets/images/illustration/personalization.svg").default,
            title: <FormattedMessage id="system_inventory" />,
            desc: <FormattedMessage id="system_inventory_desc" />
        },
        {
            id: 5,
            category: "marketing",
            img: require("@src/assets/images/illustration/email.svg").default,
            title: <FormattedMessage id="system_marketing" />,
            desc: <FormattedMessage id="system_marketing_desc" />
        },
        {
            id: 6,
            category: "document-types",
            img: require("@src/assets/images/illustration/email.svg").default,
            title: <FormattedMessage id="system_doc_types" />,
            desc: <FormattedMessage id="system_doc_types_desc" />
        },
        {
            id: 7,
            category: "dates",
            img: require("@src/assets/images/illustration/email.svg").default,
            title: <FormattedMessage id="system_important_dates" />,
            desc: <FormattedMessage id="system_important_dates_desc" />
        },
        {
            id: 8,
            category: "expenses",
            img: require("@src/assets/images/illustration/demand.svg").default,
            title: <FormattedMessage id="system_expenses" />,
            desc: <FormattedMessage id="system_expenses_desc" />
        },
        {
            id: 9,
            category: "questionnaires",
            img: require("@src/assets/images/illustration/demand.svg").default,
            title: <FormattedMessage id="system_questionnaires" />,
            desc: <FormattedMessage id="system_questionnaires_desc" />
        },
        {
            id: 10,
            category: "users",
            img: require("@src/assets/images/illustration/sales.svg").default,
            title: <FormattedMessage id="system_users" />,
            desc: <FormattedMessage id="system_users_desc" />
        },
        {
            id: 11,
            category: "business-hours",
            img: require("@src/assets/images/illustration/marketing.svg").default,
            title: <FormattedMessage id="system_business_hours" />,
            desc: <FormattedMessage id="system_business_hours_desc" />
        },
        {
            id: 12,
            category: "setup",
            img: require("@src/assets/images/illustration/api.svg").default,
            title: <FormattedMessage id="system_setup" />,
            desc: <FormattedMessage id="system_setup_desc" />
        }
    ]
    const [data, setData] = useState(settings)

    const Content = ({ item }) => (
        <Col className="kb-search-content" key={item.id} md="3" sm="6">
            <Card className="system-category">
                <Link to={`/system/${item.category}`}>
                    <CardBody className="text-center">
                        <h4>{item.title}</h4>
                        <CardImg src={item.img} alt="system-settings-image" top />
                        <p className="text-body mt-1 mb-0">{item.desc}</p>
                    </CardBody>
                </Link>
            </Card>
        </Col>
    )

    const renderContent = () => {
        return data.map((item) => {
            return <Content key={item.id} item={item} />
        })
    }

    return (
        <Fragment>
            {data !== null ? (
                <div id="system-settings-content">
                    <Row className="kb-search-content-info match-height">{renderContent()}</Row>
                </div>
            ) : null}
        </Fragment>
    )
}

export default SystemSettings
