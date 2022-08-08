// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import Select from "react-select"
import { useParams } from "react-router"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { HelpCircle } from "react-feather"
import { Button, Card, CardHeader, CardTitle, CardBody, Col, Form, FormFeedback, Row, Input, Label, UncontrolledTooltip } from "reactstrap"

// ** Source Import
import Breadcrumbs from "@src/views/util/breadcrumbs"
import UILoader from "@components/ui-loader"
import { GrowSpinner, SmallSpinner } from "@src/views/util/spinner"
import { createProduct, findProduct, updateProduct, loadProductGroups } from "@store/inventory"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM } from "@src/router/routes/Modules"

yup.setLocale(MESSAGES)

const ProductForm = (props) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const params = useParams()
    const [formikInitialValues, setFormikInitialValues] = useState({
        name: "",
        size: "",
        barcode: "",
        color: "",
        company: "",
        company_contact: "",
        group_id: "",
        notes: ""
    })

    const handleCreateOrUpdateProduct = (/*{ payload, response }*/) => {
        navigate(ROUTE_SYSTEM_INVENTORY)

        let messageId = "msg_created"
        if (params.productId > 0) {
            messageId = "msg_updated"
        }
        toast.success(t(messageId))
    }

    const handleFindProduct = ({ response }) => {
        const product = response.data
        if (product) {
            setFormikInitialValues({
                id: product.id,
                name: product.name,
                size: product.size || "",
                barcode: product.barcode || "",
                color: product.color || "",
                company: product.company || "",
                company_contact: product.company_contact || "",
                group_id: product.group_id,
                active: product.active,
                notes: product.notes || ""
            })
        }
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: formikInitialValues,

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH),
            group_id: yup.number().positive().required(),
            size: yup.string().max(STR_MAX_LENGTH),
            barcode: yup.string().max(STR_MAX_LENGTH),
            color: yup.string().max(STR_MAX_LENGTH),
            company: yup.string().max(STR_MAX_LENGTH),
            company_contact: yup.string().max(STR_MAX_LENGTH),
            notes: yup.string().max(TXT_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors }) => {
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) {
                    console.log("setting errors")
                    setErrors(error.data.errors)
                    console.log(error.data.errors)
                }
            }

            if (params.productId > 0) {
                props.updateProduct(values, handleCreateOrUpdateProduct, handleValidationErrors)
            } else {
                props.createProduct(values, handleCreateOrUpdateProduct, handleValidationErrors)
            }
        }
    })

    const statusOptions = [
        { value: true, label: t("lb_active_continued") },
        { value: false, label: t("lb_active_discontinued") }
    ]
    const productGroups = []
    props.inventory.groups.data.map((group /*, index*/) => {
        productGroups.push({ value: group.id, label: group.name })
    })

    useEffect(() => {
        props.loadProductGroups()

        if (params.productId > 0) {
            props.findProduct(params.productId, handleFindProduct, null)
        }
    }, [])

    return (
        <Fragment>
            <Breadcrumbs
                title={t("system_inventory")}
                data={[
                    { title: t("system"), link: ROUTE_SYSTEM },
                    { title: t("system_inventory"), link: ROUTE_SYSTEM_INVENTORY },
                    { title: t("lb_definition") }
                ]}
            />
            <Card>
                <CardHeader>
                    <CardTitle tag="h4">
                        <Trans i18nKey="lb_p_info" />
                    </CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<GrowSpinner />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <Row className="mb-1">
                                <Label sm="3" for="name">
                                    <Trans i18nKey="lb_name" />
                                    <span className="ms-25 me-25 text-danger font-weight-bold">*</span>
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="name"
                                        placeholder={t("ph_p_name")}
                                        className={formik.errors && formik.errors.name && "is-invalid"}
                                        {...formik.getFieldProps("name")}
                                    />
                                    {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="group_id">
                                    <Trans i18nKey="lb_p_group_id" />
                                    <span className="ms-25 me-25 text-danger font-weight-bold">*</span>
                                    <HelpCircle size={17} className="ms-50" id="product_group_help" />
                                    <UncontrolledTooltip placement="top" target="product_group_help">
                                        <Trans i18nKey="tt_product_group_help" />
                                    </UncontrolledTooltip>
                                </Label>
                                <Col sm="9">
                                    <Select
                                        id="group_id"
                                        className={`react-select ${formik.errors && formik.errors.group_id && "is-invalid"}`}
                                        classNamePrefix="select"
                                        value={productGroups.find((group) => group.value === formik.values.group_id)}
                                        options={productGroups}
                                        isClearable={false}
                                        onChange={(productGroup) => {
                                            formik.setFieldValue("group_id", productGroup ? productGroup.value : null)
                                        }}
                                    />
                                    <FormFeedback>{formik.touched.group_id && formik.errors.group_id}</FormFeedback>
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="size">
                                    <Trans i18nKey="lb_p_size" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="size"
                                        type="text"
                                        placeholder={t("ph_p_size")}
                                        className={formik.errors && formik.errors.size && "is-invalid"}
                                        {...formik.getFieldProps("size")}
                                    />
                                    <FormFeedback>{formik.touched.size && formik.errors.size}</FormFeedback>
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="barcode">
                                    <Trans i18nKey="lb_p_barcode" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="barcode"
                                        type="text"
                                        placeholder={t("ph_p_barcode")}
                                        className={formik.errors && formik.errors.barcode && "is-invalid"}
                                        {...formik.getFieldProps("barcode")}
                                    />
                                    <FormFeedback>{formik.touched.barcode && formik.errors.barcode}</FormFeedback>
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="color">
                                    <Trans i18nKey="lb_p_color" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="color"
                                        type="text"
                                        placeholder={t("ph_p_color")}
                                        className={formik.errors && formik.errors.color && "is-invalid"}
                                        {...formik.getFieldProps("color")}
                                    />
                                    <FormFeedback>{formik.touched.color && formik.errors.color}</FormFeedback>
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="company">
                                    <Trans i18nKey="lb_p_company" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="company"
                                        type="text"
                                        placeholder={t("ph_p_company")}
                                        className={formik.errors && formik.errors.company && "is-invalid"}
                                        {...formik.getFieldProps("company")}
                                    />
                                    <FormFeedback>{formik.touched.company && formik.errors.company}</FormFeedback>
                                </Col>
                            </Row>
                            <Row className="mb-1">
                                <Label sm="3" for="company_contact">
                                    <Trans i18nKey="lb_p_company_contact" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="company_contact"
                                        type="text"
                                        placeholder={t("ph_p_company_contact")}
                                        className={formik.errors && formik.errors.company_contact && "is-invalid"}
                                        {...formik.getFieldProps("company_contact")}
                                    />
                                    <FormFeedback>{formik.touched.company_contact && formik.errors.company_contact}</FormFeedback>
                                </Col>
                            </Row>

                            {params.productId > 0 && (
                                <Row className="mb-1">
                                    <Label sm="3" for="active">
                                        <Trans i18nKey="lb_p_active" />
                                    </Label>
                                    <Col sm="9">
                                        <Select
                                            id="active"
                                            className="react-select"
                                            classNamePrefix="select"
                                            value={statusOptions.find((active) => active.value === formik.values.active)}
                                            options={statusOptions}
                                            isClearable={false}
                                            onChange={(active) => {
                                                formik.setFieldValue("active", active.value)
                                            }}
                                        />
                                    </Col>
                                </Row>
                            )}

                            <Row className="mb-1">
                                <Label sm="3" for="notes">
                                    <Trans i18nKey="lb_p_notes" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="notes"
                                        type="textarea"
                                        rows="3"
                                        placeholder={t("ph_p_notes")}
                                        className={formik.errors && formik.errors.notes && "is-invalid"}
                                        {...formik.getFieldProps("notes")}
                                    />
                                    <FormFeedback>{formik.touched.notes && formik.errors.notes}</FormFeedback>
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
    loadProductGroups: () => dispatch(loadProductGroups()),
    createProduct: (payload, successHandler, errorHandler) => dispatch(createProduct(payload, successHandler, errorHandler)),
    updateProduct: (payload, successHandler, errorHandler) => dispatch(updateProduct(payload, successHandler, errorHandler)),
    findProduct: (payload, successHandler, errorHandler) => dispatch(findProduct(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(ProductForm)
