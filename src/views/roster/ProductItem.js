// ** React Imports
import { Trans } from "react-i18next"
import { X } from "react-feather"
import { CardText, Col, Input, Row } from "reactstrap"

const ProductItem = (props) => {
    const { booking, key, onChangePrice } = { ...props }

    const deleteForm = (e) => {
        e.preventDefault()
        e.target.closest(".repeater-wrapper").remove()
    }

    return (
        <Row key={key} className="repeater-wrapper">
            <Col className="d-flex product-details-border position-relative pe-0" sm="12">
                <Row className="w-100 pe-lg-0 pe-1 py-50">
                    <Col className="mb-lg-0 mt-lg-0 mt-1" lg="8" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_item_service" />
                        </CardText>
                        <span>{booking.service_name}</span>
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_original_price" />
                        </CardText>
                        <Input type="number" className="bill-amt" defaultValue={booking.retail_price} disabled />
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_price_on_bill" />
                        </CardText>
                        <Input
                            type="number"
                            className={`bill-amt${isNaN(booking.final_price) ? " invalid" : ""}`}
                            defaultValue={booking.final_price}
                            onChange={(e) => onChangePrice(booking.id, +e.target.value)}
                        />
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_original_price" />
                        </CardText>
                        <Input type="number" className="bill-amt" defaultValue={booking.retail_price} disabled />
                    </Col>
                </Row>
                <div className="d-flex justify-content-center border-start invoice-product-actions py-50 px-25">
                    <X size={18} className="cursor-pointer" onClick={deleteForm} />
                </div>
            </Col>
        </Row>
    )
}

export default ProductItem
