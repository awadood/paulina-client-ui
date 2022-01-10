// ** React Imports
import { useState } from "react"
import { connect } from "react-redux"
import Select from "react-select"
import { useFormik } from "formik"
import * as yup from "yup"
import { FormattedMessage, useIntl } from "react-intl"
import { Button, Col, CustomInput, Form, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, Row, Spinner } from "reactstrap"

// ** Source Import
import { createToast } from "@store/toasts"
import { createRole, updateRole } from "@store/users"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"
import { TOAST_SUCCESS } from "@src/utility/toast-showcase/toast-types"

yup.setLocale(MESSAGES)

const roles = [
    {
        id: 1,
        name: "Owner",
        groups: [
            {
                name: "Dashboard",
                permissions: [
                    {
                        id: 1,
                        name: "View Sales Statistics"
                    },
                    {
                        id: 2,
                        name: "View Ongoing Promotions"
                    },
                    {
                        id: 3,
                        name: "View Absentees"
                    },
                    {
                        id: 4,
                        name: "View Sales"
                    }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Sales",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Accounts",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            },
            {
                name: "Agenda",
                permissions: [
                    { id: 1, name: "View Agenda" },
                    { id: 2, name: "Change Appointment Status" },
                    { id: 3, name: "Generate Bills" },
                    { id: 4, name: "Refund Bills" }
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Manager",
        groups: [
            {
                name: "Dashboard",
                permissions: ["View Sales Statistics", "View Ongoing Promotions", "View Absentees", "View Sales"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            }
        ]
    },
    {
        id: 3,
        name: "Supervisor",
        groups: [
            {
                name: "Dashboard",
                permissions: ["View Sales Statistics", "View Ongoing Promotions", "View Absentees", "View Sales"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            }
        ]
    },
    {
        id: 4,
        name: "Consultant",
        groups: [
            {
                name: "Dashboard",
                permissions: ["View Sales Statistics", "View Ongoing Promotions", "View Absentees", "View Sales"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            },
            {
                name: "Agenda",
                permissions: ["View Agenda", "Change Appointment Status", "Generate Bills", "Refund Bills"]
            }
        ]
    }
]

//{ formModal, setFormModal, createToast, role, roles, createRole, updateRole, setSearchValue } = props
const RoleModalForm = (props) => {
    const intl = useIntl()
    const [permissionOne, setPermissionOne] = useState(true)
    let formikResetForm = null

    const handleCreateOrUpdateRole = ({ payload, response }) => {
        let messageId = "msg_created"
        if (props.role) {
            messageId = "msg_updated"
        }
        props.createToast({ title: intl.formatMessage({ id: messageId }), type: TOAST_SUCCESS, id: "msg_created" })
        props.setFormModal(!props.formModal)
        props.setSearchValue("")
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.role ? props.role : { name: "", description: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, {setErrors, resetForm}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ payload, error }) => {
                if (error.code === 422) setErrors(error.data.errors)
            }

            const data = {permissions: [], ...values}
            if (props.role) {
                props.updateRole(data, handleCreateOrUpdateRole, handleValidationErrors)
            } else {
                props.createRole(data, handleCreateOrUpdateRole, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const statusOptions = [
        { value: true, label: intl.formatMessage({ id: "lb_active_continued" }) },
        { value: false, label: intl.formatMessage({ id: "lb_active_discontinued" }) }
    ]

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered modal-lg">
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <FormGroup className="mt-1">
                        <Label for="name">
                            <FormattedMessage id="lb_role_name" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={intl.formatMessage({ id: "ph_role_name" })}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </FormGroup>

                    <Row>
                        {roles[0].groups.map((group, index) => {
                            return (
                                <Col key={`${roles[0].id}_${index}`} lg="4" md="6" sm="12" className="mb-2">
                                    <h6 className="section-label mx-1 mb-1">{group.name}</h6>
                                    {group.permissions.map((permission) => {
                                        return (
                                            <Col key={`${roles[0].id}_${index}_${permission.id}_`} sm="12" className="mb-25">
                                                <CustomInput
                                                    type="switch"
                                                    id={`${roles[0].id}_${index}_${permission.id}`}
                                                    checked={permissionOne}
                                                    onChange={(e) => setPermissionOne(e.target.checked)}
                                                    name="customSwitch"
                                                    label={permission.name}
                                                />
                                            </Col>
                                        )
                                    })}
                                </Col>
                            )
                        })}
                    </Row>
                    <hr />
                    <FormGroup>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button.Ripple color="primary" type="submit" disabled={props.api.loading}>
                                {props.api.loading && <Spinner color="white" size="sm" className="mr-50" />}
                                <FormattedMessage id="btn_save" />
                            </Button.Ripple>
                        </Col>
                    </FormGroup>
                </ModalBody>
            </Form>
        </Modal>
    )
}

const mapStateToProps = (state) => ({
    roles: state.roles,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createRole: (payload, successHandler, errorHandler) => dispatch(createRole(payload, successHandler, errorHandler)),
    updateRole: (payload, successHandler, errorHandler) => dispatch(updateRole(payload, successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(RoleModalForm)
