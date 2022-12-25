// ** React Imports
import { Trans, useTranslation } from "react-i18next"
import { X } from "react-feather"
import { CardText, Col, Input, Row } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Imports
import { statuses } from "./constants"

const ServiceItem = (props) => {
    const { booking, onChangePrice, removeItem, cacnelBooking } = { ...props }
    const { t } = useTranslation()
    const MySwal = withReactContent(Swal)

    const handleRemoveItem = () => {
        return MySwal.fire({
            title: t("lb_what_to_do"),
            icon: "question",
            showCloseButton: true,
            showCancelButton: true,
            cancelButtonText: t("btn_cancel_booking"),
            confirmButtonText: t("btn_charge_later"),
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger ms-1"
            },
            buttonsStyling: false
        }).then(function (result) {
            if (result.value) {
                removeItem(booking.id, null)
            } else if (result.dismiss === MySwal.DismissReason.cancel) {
                cacnelBooking({ state_code: statuses.CANCELED, id: booking.id })
                removeItem(booking.id, null)
            }
        })
    }

    const deleteForm = (e) => {
        e.preventDefault()
        removeItem(booking.id, null)
    }

    return (
        <Row className="repeater-wrapper">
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
                            <Trans i18nKey="lb_retail_price" />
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
                </Row>
                <div className="d-flex justify-content-center border-start invoice-product-actions py-50 px-25">
                    <X size={18} className="cursor-pointer" onClick={handleRemoveItem} />
                </div>
            </Col>
        </Row>
    )
}

export default ServiceItem
