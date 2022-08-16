// ** React Imports
import { useState } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Info } from "react-feather"
import { Button, Col, Form, Input, Label, Modal, ModalBody, ModalHeader, Row, Table, UncontrolledTooltip } from "reactstrap"

// ** Source Import

// ** Source Import
import { createRole, updateRole } from "@store/users"
import { SmallSpinner } from "@src/views/util/spinner"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"

yup.setLocale(MESSAGES)

const rolesSample = [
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

const rolesArr = [
    "User Management",
    "Content Management",
    "Disputes Management",
    "Database Management",
    "Financial Management",
    "Reporting",
    "API Control",
    "Repository Management",
    "Payroll"
]

const RoleModalForm = (props) => {
    const { formModal, setFormModal, role, roles, api } = props
    const { t } = useTranslation()
    const [permissionOne, setPermissionOne] = useState(true)
    let formikResetForm = null

    const handleCreateOrUpdateRole = (/*{payload, response}*/) => {
        let messageId = "msg_created"
        if (role) {
            messageId = "msg_updated"
        }
        toast.success(t(messageId))
        setFormModal(!formModal)
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: role ? role : { name: "", description: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, {setErrors, resetForm}) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            const data = {permissions: [], ...values}
            if (role) {
                props.updateRole(data, handleCreateOrUpdateRole, handleValidationErrors)
            } else {
                props.createRole(data, handleCreateOrUpdateRole, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    const handleModalClosed = () => {
        console.log("I can do something here")
    }

    return (
        <Modal
            isOpen={formModal}
            onClosed={handleModalClosed}
            toggle={() => setFormModal(!formModal)}
            className="modal-dialog-centered modal-lg"
        >
            <ModalHeader toggle={() => setFormModal(!formModal)}>
                {role ? t("lb_update") : t("lb_new")} {t("lb_role")}
            </ModalHeader>
            <ModalBody className="px-5 pb-5">
                <Form onSubmit={formik.handleSubmit}>
                    <div>
                        <Label for="name">
                            <Trans i18nKey="lb_role_name" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={t("ph_role_name")}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </div>

                    <Row>
                        {rolesSample[0].groups.map((group, index) => {
                            return (
                                <Col key={`${rolesSample[0].id}_${index}`} lg="4" md="6" sm="12" className="mb-2">
                                    <h6 className="section-label mx-1 mb-1">{group.name}</h6>
                                    {group.permissions.map((permission) => {
                                        return (
                                            <Col key={`${rolesSample[0].id}_${index}_${permission.id}_`} sm="12" className="mb-25">
                                                <div className="form-check form-check-inline">
                                                    <Input
                                                        type="checkbox"
                                                        name="customSwitch"
                                                        id={`${rolesSample[0].id}_${index}_${permission.id}`}
                                                        onChange={(e) => setPermissionOne(e.target.checked)}
                                                        checked={permissionOne}
                                                    />
                                                    <Label for="basic-cb-checked" className="form-check-label">
                                                        {permission.name}
                                                    </Label>
                                                </div>
                                            </Col>
                                        )
                                    })}
                                </Col>
                            )
                        })}
                    </Row>
                    <hr />
                    <Row>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button color="primary" type="submit" disabled={api.loading}>
                                {api.loading && <SmallSpinner />}
                                <Trans i18nKey="btn_save" />
                            </Button>
                        </Col>
                    </Row>
                </Form>
                <Row tag="form">
                    <Col xs={12}>
                        <Label for="name">
                            <Trans i18nKey="lb_role_name" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={t("ph_role_name")}
                            invalid={formik.errors && formik.errors.name && true}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </Col>
                    <Col xs={12}>
                        <h4 className="mt-2 pt-50">Role Permissions</h4>
                        <Table className="table-flush-spacing" responsive>
                            <tbody>
                                <tr>
                                    <td className="text-nowrap fw-bolder">
                                        <span className="me-50"> Administrator Access</span>
                                        <Info size={14} id="info-tooltip" />
                                        <UncontrolledTooltip placement="top" target="info-tooltip">
                                            Allows a full access to the system
                                        </UncontrolledTooltip>
                                    </td>
                                    <td>
                                        <div className="form-check">
                                            <Input type="checkbox" id="select-all" />
                                            <Label className="form-check-label" for="select-all">
                                                Select All
                                            </Label>
                                        </div>
                                    </td>
                                </tr>
                                {rolesArr.map((role, index) => {
                                    return (
                                        <tr key={index}>
                                            <td className="text-nowrap fw-bolder">{role}</td>
                                            <td>
                                                <div className="d-flex">
                                                    <div className="form-check me-3 me-lg-5">
                                                        <Input type="checkbox" id={`read-${role}`} />
                                                        <Label className="form-check-label" for={`read-${role}`}>
                                                            Read
                                                        </Label>
                                                    </div>
                                                    <div className="form-check me-3 me-lg-5">
                                                        <Input type="checkbox" id={`write-${role}`} />
                                                        <Label className="form-check-label" for={`write-${role}`}>
                                                            Write
                                                        </Label>
                                                    </div>
                                                    <div className="form-check">
                                                        <Input type="checkbox" id={`create-${role}`} />
                                                        <Label className="form-check-label" for={`create-${role}`}>
                                                            Create
                                                        </Label>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </Table>
                    </Col>
                    <Col className="text-center mt-2" xs={12}>
                        <Button type="submit" color="primary" className="me-1">
                            Submit
                        </Button>
                        <Button type="reset" outline onClick={() => setFormModal(!props.formModal)}>
                            {t("btn_cancel")}
                        </Button>
                    </Col>
                </Row>
            </ModalBody>
        </Modal>
    )
}

const mapStateToProps = (state) => ({
    roles: state.roles,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    createRole: (payload, successHandler, errorHandler) => dispatch(createRole(payload, successHandler, errorHandler)),
    updateRole: (payload, successHandler, errorHandler) => dispatch(updateRole(payload, successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(RoleModalForm)
