// ** React Imports
import { useEffect, useState } from "react"
import { connect } from "react-redux"
import { Trans, useTranslation } from "react-i18next"
import Select from "react-select"
import InputNumber from "rc-input-number"
import { Minus, Plus, X } from "react-feather"
import { CardText, Col, Row } from "reactstrap"

// ** Extensions Imports
import Swal from "sweetalert2"
import withReactContent from "sweetalert2-react-content"

// ** Source Import
import { loadProducts } from "@store/inventory"

export const blankProduct = {
    value: null,
    label: null,
    product_id: 0,
    maxQuantity: 0,
    quantity: 0,
    retail_price: 0,
    stock_status: null,
    final_price: 0
}

const OUT_OF_STOCK = "OUT_OF_STOCK"

const ProductItem = (props) => {
    const { index, products, updateItem, removeItem, inventory } = { ...props }
    const { t } = useTranslation()
    const MySwal = withReactContent(Swal)

    const productOptions = []
    inventory.map((product) => {
        productOptions.push({
            value: product.id,
            label: `${product.name}${product.stock_status === OUT_OF_STOCK ? " [Out Of Stock]" : ""}`,
            product_id: product.id,
            maxQuantity: product.quantity,
            quantity: 1,
            retail_price: product.retail_price,
            stock_status: product.stock_status
        })
    })

    const handleRemoveItem = () => {
        if (products[index].value === null) {
            removeItem(null, index)
            return
        }

        return MySwal.fire({
            text: t("lb_confirm_removal"),
            icon: "warning",
            showCloseButton: true,
            showCancelButton: true,
            cancelButtonText: t("btn_no"),
            confirmButtonText: t("btn_remove"),
            customClass: {
                confirmButton: "btn btn-danger",
                cancelButton: "btn btn-success ms-1"
            },
            buttonsStyling: false
        }).then(function (result) {
            if (result.value) {
                removeItem(null, index)
            }
        })
    }

    const onSelectProduct = (productOption) => {
        if (productOption.stock_status === OUT_OF_STOCK) return

        const newPrice = productOption.quantity * productOption.retail_price
        updateItem(index, { ...productOption, final_price: newPrice })
    }

    const onChangeQuantity = (newQuantity) => {
        const newPrice = newQuantity * products[index].retail_price
        updateItem(index, { ...products[index], quantity: newQuantity, final_price: newPrice })
    }

    useEffect(() => {
        props.loadProducts()
    }, [])

    return (
        <Row className="repeater-wrapper">
            <Col className="d-flex product-details-border position-relative pe-0" sm="12">
                <Row className="w-100 pe-lg-0 pe-1 py-50">
                    <Col className="mb-lg-0 mt-lg-0 mt-1" lg="6" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_item_product" />
                        </CardText>
                        <div>
                            <Select
                                className="react-select"
                                classNamePrefix="select"
                                options={productOptions}
                                value={productOptions.filter((option) => option.value === products[index].product_id)}
                                onChange={(productOption) => onSelectProduct(productOption)}
                            />
                        </div>
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_psi_quantity" />
                        </CardText>
                        <div className="d-flex align-items-center h-100">
                            {products[index].value !== null && products[index].stock_status !== OUT_OF_STOCK && (
                                <InputNumber
                                    className="input-lg"
                                    min={1}
                                    max={products[index].maxQuantity}
                                    step={1}
                                    upHandler={<Plus />}
                                    downHandler={<Minus />}
                                    value={products[index].quantity || ""}
                                    onChange={(value) => onChangeQuantity(+value)}
                                />
                            )}
                        </div>
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_psi_retail_price" />
                        </CardText>
                        <div className="d-flex align-items-center h-100">
                            {products[index].value !== null && products[index].stock_status !== OUT_OF_STOCK
                                ? products[index].retail_price
                                : ""}
                        </div>
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_price_on_bill" />
                        </CardText>
                        <div className="d-flex align-items-center h-100">
                            {products[index].value !== null && products[index].stock_status !== OUT_OF_STOCK
                                ? products[index].final_price
                                : ""}
                        </div>
                    </Col>
                </Row>
                <div className="d-flex justify-content-center border-start invoice-product-actions py-50 px-25">
                    <X size={18} className="cursor-pointer" onClick={handleRemoveItem} />
                </div>
            </Col>
        </Row>
    )
}

const mapStateToProps = (state) => ({
    inventory: state.inventory.data
})

const mapDispatchToProps = (dispatch) => ({
    loadProducts: () => dispatch(loadProducts())
})

export default connect(mapStateToProps, mapDispatchToProps)(ProductItem)
