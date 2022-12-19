// ** React Imports
import { useEffect, useState } from "react"
import { connect } from "react-redux"
import { Trans } from "react-i18next"
import Select from "react-select"
import InputNumber from "rc-input-number"
import { Minus, Plus, X } from "react-feather"
import { CardText, Col, Row } from "reactstrap"

// ** Source Import
import { loadProducts } from "@store/inventory"

export const blankProduct = {
    product_id: 0,
    quantity: 1,
    retail_price: 0,
    discount_id: null,
    final_price: 0
}

const ProductItem = (props) => {
    const { key, updateProducts, inventory } = { ...props }
    const [selectedProduct, setSelectedProduct] = useState()
    const [quantity, setQuantity] = useState(1)
    const [price, setPrice] = useState(1)

    const productOptions = []
    inventory.map((product) => {
        productOptions.push({
            value: product.id,
            label: `${product.name}${product.stock_status === "OUT_OF_STOCK" ? " [Out Of Stock]" : ""}`,
            quantity: product.quantity,
            retail_price: product.retail_price
        })
    })

    const deleteForm = (e) => {
        e.preventDefault()
        e.target.closest(".repeater-wrapper").remove()
    }

    const newProduct = (product_id, quantity, retail_price, final_price) => {
        return { product_id, quantity, retail_price, discount_id: null, final_price }
    }

    const onSelectProduct = (productOption) => {
        setSelectedProduct(productOption)
        const newPrice = quantity * productOption.retail_price
        setPrice(newPrice)
        const product = newProduct(productOption.value, quantity, productOption.retail_price, newPrice)
        updateProducts(product, key)
    }

    const onChangeQuantity = (newQuantity) => {
        setQuantity(newQuantity)
        const newPrice = newQuantity * selectedProduct.retail_price
        setPrice(newPrice)
        const product = newProduct(selectedProduct.value, newQuantity, selectedProduct.retail_price, newPrice)
        updateProducts(product, key)
    }

    useEffect(() => {
        props.loadProducts()
    }, [])

    return (
        <Row key={key} className="repeater-wrapper">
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
                                value={selectedProduct}
                                onChange={(productOption) => onSelectProduct(productOption)}
                            />
                        </div>
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_psi_retail_price" />
                        </CardText>
                        <div className="d-flex align-items-center h-100">{selectedProduct?.retail_price}</div>
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_psi_quantity" />
                        </CardText>
                        <div className="d-flex align-items-center h-100">
                            {selectedProduct && (
                                <InputNumber
                                    className="input-lg"
                                    min={1}
                                    max={selectedProduct?.quantity}
                                    step={1}
                                    upHandler={<Plus />}
                                    downHandler={<Minus />}
                                    value={selectedProduct ? quantity : ""}
                                    onChange={(value) => onChangeQuantity(+value)}
                                />
                            )}
                        </div>
                    </Col>
                    <Col className="my-lg-0 mt-1 px-2" lg="2" sm="12">
                        <CardText className="col-title mb-0">
                            <Trans i18nKey="lb_price_on_bill" />
                        </CardText>
                        <div className="d-flex align-items-center h-100">{selectedProduct ? price : ""}</div>
                    </Col>
                </Row>
                <div className="d-flex justify-content-center border-start invoice-product-actions py-50 px-25">
                    <X size={18} className="cursor-pointer" onClick={deleteForm} />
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
