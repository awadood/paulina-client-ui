// ** React Imports
import { connect } from "react-redux"
import Select from "react-select"
import toast from "react-hot-toast"
import { useFormik } from "formik"
import * as yup from "yup"
import { Trans, useTranslation } from "react-i18next"
import { Plus } from "react-feather"
import { Button, Col, Form, FormFeedback, Input, Label, Modal, ModalBody, Row } from "reactstrap"

// ** Source Import
import { createServiceGroup, updateServiceGroup } from "@store/services"
import { MESSAGES, STR_MAX_LENGTH, STR_MIN_LENGTH } from "@src/utility/validation"

yup.setLocale(MESSAGES)

const ProjectModalForm = (props) => {
    const { t } = useTranslation()
    let formikResetForm = null

    const handleCreateOrUpdateProject = (/*{ payload, response }*/) => {
        let messageId = "msg_created"
        if (props.project) {
            messageId = "msg_updated"
        }
        toast.success(t(messageId))
        props.setFormModal(!props.formModal)
        props.setSearchValue("")
        if (formikResetForm) formikResetForm()
    }

    /* prettier-ignore */
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: props.project ? props.project : { name: "" },

        validationSchema: yup.object().shape({
            name: yup.string().required().min(STR_MIN_LENGTH).max(STR_MAX_LENGTH)
        }),
        onSubmit: (values, { setErrors, resetForm }) => {
            formikResetForm = resetForm
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error.status === 422) setErrors(error.data.errors)
            }

            if (props.project) {
                props.updateProject(values, handleCreateOrUpdateProject, handleValidationErrors)
            } else {
                props.createProject(values, handleCreateOrUpdateProject, handleValidationErrors)
            }
        }
    })
    /* prettier-ignore-end */

    return (
        <Modal isOpen={props.formModal} toggle={() => props.setFormModal(!props.formModal)} className="modal-dialog-centered">
            <Form onSubmit={formik.handleSubmit}>
                <ModalBody>
                    <Row className="mt-1">
                        <Label for="name">
                            <Trans i18nKey="lb_title" />
                        </Label>
                        <Input
                            id="name"
                            placeholder={t("ph_sg_name")}
                            className={formik.errors && formik.errors.name && "is-invalid"}
                            {...formik.getFieldProps("name")}
                        />
                        {formik.touched.name && formik.errors.name ? <FormFeedback>{formik.errors.name}</FormFeedback> : null}
                    </Row>

                    {props.project && (
                        <Row>
                            <Label for="active">
                                <Trans i18nKey="lb_s_active" />
                            </Label>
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
                        </Row>
                    )}

                    <Row>
                        <Col className="d-flex justify-content-center mt-2">
                            <Button color="primary" type="submit" disabled={props.api.loading}>
                                {props.api.loading && <SmallSpinner />}
                                <Trans i18nKey="btn_save" />
                            </Button>
                        </Col>
                    </Row>
                </ModalBody>
            </Form>
        </Modal>
    )

    return (
        <Fragment>
            <Button color="primary" onClick={() => setFormModal(true)}>
                <Plus size={15} />
                <span className="align-middle ms-50">New Project</span>
            </Button>
            <Modal isOpen={formModal} toggle={() => setFormModal(!formModal)} className="modal-dialog-centered">
                <ModalHeader toggle={() => setFormModal(!formModal)}>Project Form</ModalHeader>
                <ModalBody>
                    <Form onSubmit={(e) => e.preventDefault()}>
                        <Row>
                            <Label for="name">Project Name:</Label>
                            <Input type="text" name="name" id="name" placeholder="Project Name" />
                        </Row>
                        <Row>
                            <Label for="projectDate">Date:</Label>
                            <Input
                                tag={Flatpickr}
                                name="projectDate"
                                className="form-control"
                                value={projectDate}
                                onChange={(date) => setProjectDate(date)}
                                id="projectDate"
                                placeholder="Project Date"
                            />
                        </Row>
                        <Row>
                            <Label for="total_expense">Total Expense:</Label>
                            <Input type="text" name="total_expense" id="total_expense" placeholder="Total Expense" />
                        </Row>
                        <Row>
                            <Label for="notes">Notes:</Label>
                            <Input type="textarea" name="notes" id="notes" placeholder="Any Notes" />
                        </Row>
                    </Form>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={() => setFormModal(!formModal)}>
                        Save
                    </Button>
                </ModalFooter>
            </Modal>
        </Fragment>
    )
}

const mapStateToProps = (state) => ({
    projects: state.marketing,
    api: state.api
})

const mapDispatchToProps = (/*dispatch*/) => ({
    // loadMarketingProjects: () => dispatch(loadMarketingProjects())
})

export default connect(mapStateToProps, mapDispatchToProps)(ProjectModalForm)
