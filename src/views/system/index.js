import { Fragment, useState } from "react"
import { Link } from "react-router-dom"
import { Col, Card, CardBody, CardImg, Row } from "reactstrap"
import { Trans } from "react-i18next"

// ** Styles
import "@styles/base/pages/page-knowledge-base.scss"
import kbImg from "@src/assets/images/pages/kb-image.jpg"
import apiImg from "@src/assets/images/illustration/api.svg"
import salesImg from "@src/assets/images/illustration/sales.svg"
import emailImg from "@src/assets/images/illustration/email.svg"
import demandImg from "@src/assets/images/illustration/demand.svg"
import marketingImg from "@src/assets/images/illustration/marketing.svg"
import personalizationImg from "@src/assets/images/illustration/personalization.svg"

const SystemSettings = () => {
    const settings = [
        {
            id: 1,
            category: "promotions",
            img: salesImg,
            title: <Trans i18nKey="system_promotions" />,
            desc: <Trans i18nKey="system_promotions_desc" />
        },
        {
            id: 2,
            category: "discounts",
            img: marketingImg,
            title: <Trans i18nKey="system_discounts" />,
            desc: <Trans i18nKey="system_discounts_desc" />
        },
        {
            id: 3,
            category: "services",
            img: apiImg,
            title: <Trans i18nKey="system_services" />,
            desc: <Trans i18nKey="system_services_desc" />
        },
        {
            id: 4,
            category: "inventory",
            img: personalizationImg,
            title: <Trans i18nKey="system_inventory" />,
            desc: <Trans i18nKey="system_inventory_desc" />
        },
        {
            id: 5,
            category: "marketing",
            img: emailImg,
            title: <Trans i18nKey="system_marketing" />,
            desc: <Trans i18nKey="system_marketing_desc" />
        },
        {
            id: 6,
            category: "document-types",
            img: emailImg,
            title: <Trans i18nKey="system_doc_types" />,
            desc: <Trans i18nKey="system_doc_types_desc" />
        },
        {
            id: 7,
            category: "date-types",
            img: emailImg,
            title: <Trans i18nKey="system_date_types" />,
            desc: <Trans i18nKey="system_date_types_desc" />
        },
        {
            id: 8,
            category: "expenses",
            img: demandImg,
            title: <Trans i18nKey="system_expenses" />,
            desc: <Trans i18nKey="system_expenses_desc" />
        },
        {
            id: 9,
            category: "questionnaires",
            img: demandImg,
            title: <Trans i18nKey="system_questionnaires" />,
            desc: <Trans i18nKey="system_questionnaires_desc" />
        },
        {
            id: 10,
            category: "users",
            img: salesImg,
            title: <Trans i18nKey="system_users" />,
            desc: <Trans i18nKey="system_users_desc" />
        },
        {
            id: 11,
            category: "schedules",
            img: marketingImg,
            title: <Trans i18nKey="system_schedules" />,
            desc: <Trans i18nKey="system_schedules_desc" />
        },
        {
            id: 12,
            category: "setup",
            img: apiImg,
            title: <Trans i18nKey="system_setup" />,
            desc: <Trans i18nKey="system_setup_desc" />
        }
    ]
    const [data] = useState(settings)

    const Content = ({ item }) => (
        <Col className="kb-search-content" key={item.id} lg="3" md="4" sm="6">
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
