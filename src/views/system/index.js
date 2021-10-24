import { Fragment, useState } from "react"
import { Link } from "react-router-dom"
import Breadcrumbs from "@components/breadcrumbs"
import { Row, Col, Card, CardBody, CardImg } from "reactstrap"

// ** Styles
import "@styles/base/pages/page-knowledge-base.scss"
import "@styles/react/libs/tables/react-dataTable-component.scss"

const SystemSettings = () => {
    const settings = [
        {
            id: 1,
            category: "promotions",
            img: require("@src/assets/images/illustration/sales.svg").default,
            title: "Promotions",
            desc: "There is perhaps no better demonstration of the folly of image of our tiny world."
        },
        {
            id: 2,
            category: "discounts",
            img: require("@src/assets/images/illustration/marketing.svg").default,
            title: "Discounts",
            desc: "Look again at that dot. That’s here. That’s home. That’s us. On it everyone you love."
        },
        {
            id: 3,
            category: "services",
            img: require("@src/assets/images/illustration/api.svg").default,
            title: "Services",
            desc: "every hero and coward, every creator and destroyer of civilization."
        },
        {
            id: 4,
            category: "inventory",
            img: require("@src/assets/images/illustration/personalization.svg").default,
            title: "Inventory",
            desc: "It has been said that astronomy is a humbling and character experience."
        },
        {
            id: 5,
            category: "marketing",
            img: require("@src/assets/images/illustration/email.svg").default,
            title: "Marketing",
            desc: "There is perhaps no better demonstration of the folly of human conceits."
        },
        {
            id: 6,
            category: "document-types",
            img: require("@src/assets/images/illustration/email.svg").default,
            title: "Document Types",
            desc: "There is perhaps no better demonstration of the folly of human conceits."
        },
        {
            id: 7,
            category: "dates",
            img: require("@src/assets/images/illustration/email.svg").default,
            title: "Important Dates",
            desc: "There is perhaps no better demonstration of the folly of human conceits."
        },
        {
            id: 8,
            category: "expenses",
            img: require("@src/assets/images/illustration/demand.svg").default,
            title: "Expenses",
            desc: "Competent means we will never take anything for granted."
        },
        {
            id: 9,
            category: "questionnaires",
            img: require("@src/assets/images/illustration/demand.svg").default,
            title: "Customer Feedback Forms",
            desc: "Competent means we will never take anything for granted."
        },
        {
            id: 10,
            category: "users",
            img: require("@src/assets/images/illustration/sales.svg").default,
            title: "User Management",
            desc: "There is perhaps no better demonstration of the folly of image of our tiny world."
        },
        {
            id: 11,
            category: "business-hours",
            img: require("@src/assets/images/illustration/marketing.svg").default,
            title: "Business Hours",
            desc: "Look again at that dot. That’s here. That’s home. That’s us. On it everyone you love."
        },
        {
            id: 12,
            category: "setup",
            img: require("@src/assets/images/illustration/api.svg").default,
            title: "Setup",
            desc: "every hero and coward, every creator and destroyer of civilization."
        }
    ]
    const [data, setData] = useState(settings)

    const Content = ({ item }) => (
        <Col className="kb-search-content" key={item.id} md="3" sm="6">
            <Card>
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
