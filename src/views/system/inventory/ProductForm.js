// ** React Imports
import { Fragment, useEffect, useState } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import { useParams } from "react-router"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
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
    FormGroup,
    Input,
    Label,
    Spinner,
    UncontrolledTooltip
} from "reactstrap"

// ** Source Import
import Breadcrumbs from "@components/breadcrumbs"
import UILoader from "@components/ui-loader"
import { createProduct, findProduct, updateProduct, loadProductGroups } from "@store/inventory"
import { createToast } from "@store/toasts"
import ToastShowcase from "@src/utility/toast-showcase"
import { overlayColor } from "@utils"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH, TXT_MAX_LENGTH } from "@src/utility/validation"
import { ROUTE_SYSTEM_INVENTORY, ROUTE_SYSTEM } from "@src/router/routes"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

const ProductForm = (props) => {
    const intl = useIntl()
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

    const handleCreateOrUpdateProduct = ({ payload, response }) => {
        props.history.push(ROUTE_SYSTEM_INVENTORY)

        let messageId = "msg_created"
        if (params.productId > 0) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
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
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            if (params.productId > 0) {
                props.updateProduct(values, handleCreateOrUpdateProduct, handleValidationErrors)
            } else {
                props.createProduct(values, handleCreateOrUpdateProduct, handleValidationErrors)
            }
        }
    })

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_active_continued" }) },
        { value: false, label: intl.formatMessage({ id: "lb_active_discontinued" }) }
    ]
    const productGroups = []
    props.inventory.groups.data.map((group, index) => {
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
                breadCrumbTitle={intl.formatMessage({ id: "system_inventory" })}
                breadCrumbParentTitle={intl.formatMessage({ id: "system" })}
                breadCrumbParentLink={ROUTE_SYSTEM}
                breadCrumbParent2Title={intl.formatMessage({ id: "system_inventory" })}
                breadCrumbParent2Link={ROUTE_SYSTEM_INVENTORY}
                breadCrumbActive={intl.formatMessage({ id: "lb_definition" })}
            />

            <ToastShowcase />

            <Card>
                <CardHeader>
                    <CardTitle tag="h4">{intl.formatMessage({ id: "lb_p_info" })}</CardTitle>
                </CardHeader>

                <CardBody>
                    <UILoader blocking={props.api.loading} overlayColor={overlayColor} loader={<Spinner type="grow" color="primary" />}>
                        <Form onSubmit={formik.handleSubmit}>
                            <FormGroup row>
                                <Label sm="3" for="name">
                                    <FormattedMessage id="lb_name" />
                                    <span className="ml-25 mr-25 text-danger">*</span>
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="name"
                                        placeholder={intl.formatMessage({ id: "ph_p_name" })}
                                        className={formik.errors && formik.errors.name && "is-invalid"}
                                        {...formik.getFieldProps("name")}
                                    />
                                    {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="group_id">
                                    <FormattedMessage id="lb_p_group_id" />
                                    <span className="ml-25 mr-25 text-danger">*</span>
                                    <HelpCircle size={17} className="ml-50" id="product_group_help" />
                                    <UncontrolledTooltip placement="top" target="product_group_help">
                                        <FormattedMessage id="tt_product_group_help" />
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
                                    {formik.touched.group_id && formik.errors.group_id ? (
                                        <FormFeedback>{formik.errors.group_id}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="size">
                                    <FormattedMessage id="lb_p_size" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="size"
                                        type="text"
                                        placeholder={intl.formatMessage({ id: "ph_p_size" })}
                                        className={formik.errors && formik.errors.size && "is-invalid"}
                                        {...formik.getFieldProps("size")}
                                    />
                                    {formik.touched.size && formik.errors.size ? <FormFeedback>{formik.errors.size}</FormFeedback> : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="barcode">
                                    <FormattedMessage id="lb_p_barcode" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="barcode"
                                        type="text"
                                        placeholder={intl.formatMessage({ id: "ph_p_barcode" })}
                                        className={formik.errors && formik.errors.barcode && "is-invalid"}
                                        {...formik.getFieldProps("barcode")}
                                    />
                                    {formik.touched.barcode && formik.errors.barcode ? (
                                        <FormFeedback>{formik.errors.barcode}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="color">
                                    <FormattedMessage id="lb_p_color" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="color"
                                        type="text"
                                        placeholder={intl.formatMessage({ id: "ph_p_color" })}
                                        className={formik.errors && formik.errors.color && "is-invalid"}
                                        {...formik.getFieldProps("color")}
                                    />
                                    {formik.touched.color && formik.errors.color ? (
                                        <FormFeedback>{formik.errors.color}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="company">
                                    <FormattedMessage id="lb_p_company" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="company"
                                        type="text"
                                        placeholder={intl.formatMessage({ id: "ph_p_company" })}
                                        className={formik.errors && formik.errors.company && "is-invalid"}
                                        {...formik.getFieldProps("company")}
                                    />
                                    {formik.touched.company && formik.errors.company ? (
                                        <FormFeedback>{formik.errors.company}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup row>
                                <Label sm="3" for="company_contact">
                                    <FormattedMessage id="lb_p_company_contact" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="company_contact"
                                        type="text"
                                        placeholder={intl.formatMessage({ id: "ph_p_company_contact" })}
                                        className={formik.errors && formik.errors.company_contact && "is-invalid"}
                                        {...formik.getFieldProps("company_contact")}
                                    />
                                    {formik.touched.company_contact && formik.errors.company_contact ? (
                                        <FormFeedback>{formik.errors.company_contact}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>

                            {params.productId > 0 && (
                                <FormGroup row>
                                    <Label sm="3" for="active">
                                        <FormattedMessage id="lb_p_active" />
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
                                </FormGroup>
                            )}

                            <FormGroup row>
                                <Label sm="3" for="notes">
                                    <FormattedMessage id="lb_p_notes" />
                                </Label>
                                <Col sm="9">
                                    <Input
                                        id="notes"
                                        type="textarea"
                                        rows="3"
                                        placeholder={intl.formatMessage({ id: "ph_p_notes" })}
                                        className={formik.errors && formik.errors.notes && "is-invalid"}
                                        {...formik.getFieldProps("notes")}
                                    />
                                    {formik.touched.notes && formik.errors.notes ? (
                                        <FormFeedback>{formik.errors.notes}</FormFeedback>
                                    ) : null}
                                </Col>
                            </FormGroup>
                            <FormGroup className="mb-0" row>
                                <Col className="d-flex" md={{ size: 9, offset: 3 }}>
                                    <Button.Ripple color="primary" type="submit" disabled={props.api.loading}>
                                        {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                        <FormattedMessage id="btn_save" />
                                    </Button.Ripple>
                                </Col>
                            </FormGroup>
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
