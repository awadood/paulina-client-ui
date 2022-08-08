// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { useParams } from "react-router"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { HelpCircle } from "react-feather"
import {
    Button,
    Card,
    CardHeader,
    CardTitle,
    CardBody,
    Col,
    Form,
    FormFeedback,
    Row,
    Input,
    Label,
    PopoverBody,
    PopoverHeader,
    UncontrolledPopover
} from "reactstrap"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner, SmallSpinner } from "@src/views/util/spinner"
import { addItems, findProduct } from "@store/inventory"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM } from "@src/router/routes/Modules"

yup.setLocale(MESSAGES)

const StockItemsForm = (props) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const params = useParams()
    const [formikInitialValues, setFormikInitialValues] = useState({
        quantity: "",
        cost_price: "",
        retail_price: "",
        sales_commission: "0",
        notify_stock_quantity: "5",
        notes: ""
    })

    const handleAddItems = (/*{ payload, response }*/) => {
        navigate(ROUTE_SYSTEM_INVENTORY)
        toast.success(t("msg_items_added"))
    }

    const handleFindProduct = ({ response }) => {
        const product = response.data
        if (product) {
            setFormikInitialValues({
                product_id: product.id,
                name: product.name,
                quantity: "",
                cost_price: product.cost_price,
                retail_price: product.retail_price,
                sales_commission: product.sales_commission,
                notify_stock_quantity: product.notify_stock_quantity,
                notes: product.notes || ""
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            quantity: yup.number().positive().required(),
            cost_price: yup.number().positive().required(),
            retail_price: yup.number().positive().required(),
            sales_commission: yup.number().min(0).required(),
            notify_stock_quantity: yup.number().positive().required(),
            notes: yup.string().max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            props.addItems(values, handleAddItems, handleValidationErrors)
        }
    })

    useEffect(() => {
        props.findProduct(params.productId, handleFindProduct, null)
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                title={t("lb_add_item")}
                data={[
                    { title: t("system"), link: ROUTE_SYSTEM },
                    { title: t("system_inventory"), link: ROUTE_SYSTEM_INVENTORY },
                    { title: t("lb_add_item") }
                ]}
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{t("lb_psi_info")}</CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <Row className="mb-1">
                                <Label sm="3" for="name">
                                    <Trans i18nKey="lb_psi_name" />
                                </Label>
                                <Label sm="9" className="font-weight-bolder">
                                    {formik.values.name}
                                </Label>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="quantity">
                                    <Trans i18nKey="lb_psi_quantity" />
                                    <HelpCircle size={17} className="ms-50" id="quantity_help" />
                                    <UncontrolledPopover placement="bottom" target="quantity_help">
                                        <PopoverHeader>
                                            <Trans i18nKey="lb_help" />
                                        </PopoverHeader>
                                        <PopoverBody>
                                            <Trans i18nKey="tt_quantity_help" />
                                        </PopoverBody>
                                    </UncontrolledPopover>
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="quantity"
                                        type="number"
                                        placeholder={t("ph_psi_quantity")}
                                        className={formik.errors && formik.errors.quantity && "is-invalid"}
                                        {...formik.getFieldProps("quantity")}
                                    />
                                    {formik.touched.quantity && formik.errors.quantity ? (
                                        <FormFeedback>{formik.errors.quantity}</FormFeedback>
                                    ) : null}
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="cost_price">
                                    <Trans i18nKey="lb_psi_cost_price" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="cost_price"
                                        type="number"
                                        placeholder={t("ph_psi_cost_price")}
                                        className={formik.errors && formik.errors.cost_price && "is-invalid"}
                                        {...formik.getFieldProps("cost_price")}
                                    />
                                    {formik.touched.cost_price && formik.errors.cost_price ? (
                                        <FormFeedback>{formik.errors.cost_price}</FormFeedback>
                                    ) : null}
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="retail_price">
                                    <Trans i18nKey="lb_psi_retail_price" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="retail_price"
                                        type="number"
                                        placeholder={t("ph_psi_retail_price")}
                                        className={formik.errors && formik.errors.retail_price && "is-invalid"}
                                        {...formik.getFieldProps("retail_price")}
                                    />
                                    {formik.touched.retail_price && formik.errors.retail_price ? (
                                        <FormFeedback>{formik.errors.retail_price}</FormFeedback>
                                    ) : null}
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="sales_commission">
                                    <Trans i18nKey="lb_psi_sales_commission" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="sales_commission"
                                        type="number"
                                        placeholder={t("ph_psi_sales_commission")}
                                        className={formik.errors && formik.errors.sales_commission && "is-invalid"}
                                        {...formik.getFieldProps("sales_commission")}
                                    />
                                    {formik.touched.sales_commission && formik.errors.sales_commission ? (
                                        <FormFeedback>{formik.errors.sales_commission}</FormFeedback>
                                    ) : null}
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="notify_stock_quantity">
                                    <Trans i18nKey="lb_psi_notify_stock_quantity" />
                                    <HelpCircle size={17} className="ms-50" id="notify_quantity_help" />
                                    <UncontrolledPopover placement="bottom" target="notify_quantity_help">
                                        <PopoverHeader>
                                            <Trans i18nKey="lb_help" />
                                        </PopoverHeader>
                                        <PopoverBody>
                                            <Trans i18nKey="tt_notify_quantity_help" />
                                        </PopoverBody>
                                    </UncontrolledPopover>
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="notify_stock_quantity"
                                        type="number"
                                        placeholder={t("ph_psi_notify_stock_quantity")}
                                        className={formik.errors && formik.errors.notify_stock_quantity && "is-invalid"}
                                        {...formik.getFieldProps("notify_stock_quantity")}
                                    />
                                    {formik.touched.notify_stock_quantity && formik.errors.notify_stock_quantity ? (
                                        <FormFeedback>{formik.errors.notify_stock_quantity}</FormFeedback>
                                    ) : null}
                                </Col>
                            </Row>

                            <Row className="mb-1">
                                <Label sm="3" for="notes">
                                    <Trans i18nKey="lb_psi_notes" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="notes"
                                        type="textarea"
                                        rows="3"
                                        placeholder={t("ph_psi_notes")}
                                        className={formik.errors && formik.errors.notes && "is-invalid"}
                                        {...formik.getFieldProps("notes")}
                                    />
                                    {formik.touched.notes && formik.errors.notes ? <FormFeedback>{formik.errors.notes}</FormFeedback> : null}
                                </Col>
                            </Row>
                            <Row className="mb-0">
                                <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                    <Button color="primary" type="submit" disabled={props.api.loading}>
                                        {props.api.loading && <SmallSpinner />}
                                        <Trans i18nKey="btn_save" />
                                    </Button>
                                </Col>
                            </Row>
                        </Form>
                    </UILoader>
                </CardBody>
            </Card>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    inventory: state.inventory,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    findProduct: (payload, successHandler, errorHandler) => dispatch(findProduct(payload, successHandler, errorHandler)),
    addItems: (payload, successHandler, errorHandler) => dispatch(addItems(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(StockItemsForm)
