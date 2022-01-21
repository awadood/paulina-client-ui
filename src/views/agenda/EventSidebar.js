// ** React Imports
import { useState, Fragment } from "react"

// ** Third Party Components
import classnames from "classnames"
import Flatpickr from "react-flatpickr"
import { Editor } from "react-draft-wysiwyg"
import { X, Star, Trash } from "react-feather"
import Select, { components } from "react-select"
import { EditorState, ContentState } from "draft-js"
import { Col, Modal, ModalBody, Button, Form, FormGroup, Input, Label, Media, Row } from "reactstrap"

// ** Utils
import { isObjEmpty, selectThemeColors } from "@utils"

// ** Assignee Avatars
import img1 from "@src/assets/images/portrait/small/avatar-s-3.jpg"
import img2 from "@src/assets/images/portrait/small/avatar-s-1.jpg"
import img3 from "@src/assets/images/portrait/small/avatar-s-4.jpg"
import img4 from "@src/assets/images/portrait/small/avatar-s-6.jpg"
import img5 from "@src/assets/images/portrait/small/avatar-s-2.jpg"
import img6 from "@src/assets/images/portrait/small/avatar-s-11.jpg"

// ** Styles Imports
import "@styles/react/libs/editor/editor.scss"
import "@styles/react/libs/react-select/_react-select.scss"
import "@styles/react/libs/flatpickr/flatpickr.scss"
import { Formik } from "formik"
import { date, day, hours, minutes, month, year } from "date-arithmetic"

// ** Function to capitalize the first letter of string
const capitalize = (string) => string.charAt(0).toUpperCase() + string.slice(1)

// ** Modal Header
const ModalHeader = (props) => {
    // ** Props
    const { children, handleEventSidebar, action } = props

    // ** Function to delete task
    const handleDeleteEvent = () => {
        //     setDeleted(!deleted)
        //     dispatch(deleteTask(store.selectedTask.id))
        //     handleTaskSidebar()
    }

    return (
        <div className="modal-header d-flex align-items-center justify-content-between mb-1">
            <h5 className="modal-title">{children}</h5>
            <div className="todo-item-action d-flex align-items-center">
                {action === "edit" ? <Trash className="cursor-pointer mt-25" size={16} onClick={() => handleDeleteEvent()} /> : null}
                {/* <span className="todo-item-favorite cursor-pointer mx-75">
                    <Star
                        size={16}
                        onClick={() => setImportant(!important)}
                        className={classnames({
                            "text-warning": important === true
                        })}
                    />
                </span> */}
                <X className="font-weight-normal mt-25" size={16} onClick={handleEventSidebar} />
            </div>
        </div>
    )
}

const EventSidebar = (props) => {
    // ** Props
    const { start, end, resourceId, id, title, open, action, handleEventSidebar, addEvent, editEvent } = props

    // ** get two digit value
    const getTwoDigit = (n) => {
        return n > 9 ? `${n}` : `0${n}`
    }

    // ** To convert Date Object to "hours:minutes" string e.g. "13:10"
    const getTimeValue = (dateObj) => {
        if (!dateObj) return ""
        return `${getTwoDigit(hours(dateObj))}:${getTwoDigit(minutes(dateObj))}`
    }

    // ** Handle Time Input Change
    const handleTimeInputChange = (e, setFieldValue, fieldName, values) => {
        const {
            target: { value }
        } = e
        const [hrs, mins] = value.split(":")
        if (action === "edit") {
            const y = year(values.start)
            const m = month(values.start)
            const d = date(values.start)
            const fieldValue = new Date(y, m, d, Number(hrs), Number(mins))
            setFieldValue(fieldName, fieldValue)
            return
        }
        const currentDate = new Date()
        const y = year(currentDate)
        const m = month(currentDate)
        const d = date(currentDate)
        const fieldValue = new Date(y, m, d, Number(hrs), Number(mins))
        setFieldValue(fieldName, fieldValue)
    }

    // ** Returns sidebar title
    const handleSidebarTitle = () => {
        return action === "add" ? "Add Appointment/Walk-in" : "Edit Appointment/Walk-in"
        // if (store && !isObjEmpty(store.selectedTask)) {
        //     return (
        //         <Button.Ripple outline size="sm" onClick={() => setCompleted(!completed)} color={completed === true ? "success" : "secondary"}>
        //             {completed === true ? "Completed" : "Mark Complete"}
        //         </Button.Ripple>
        //     )
        // } else {
        //     return "Add Task"
        // }
    }

    // ** Function to run when sidebar opens
    // const handleSidebarOpened = () => {
    //     const { selectedTask } = store
    //     if (!isObjEmpty(selectedTask)) {
    //         setTitle(selectedTask.title)
    //         setCompleted(selectedTask.isCompleted)
    //         setImportant(selectedTask.isImportant)
    //         setAssignee([
    //             {
    //                 value: selectedTask.assignee.fullName,
    //                 label: selectedTask.assignee.fullName,
    //                 img: selectedTask.assignee.avatar
    //             }
    //         ])
    //         setDueDate(selectedTask.dueDate)
    //         if (typeof selectedTask.description === "string") {
    //             setDesc(EditorState.createWithContent(ContentState.createFromText(selectedTask.description)))
    //         } else {
    //             const obj = selectedTask.description._immutable.currentContent.blockMap
    //             const property = Object.keys(obj).map((val, key) => val)

    //             setDesc(EditorState.createWithContent(ContentState.createFromText(obj[property].text)))
    //         }

    //         if (selectedTask.tags.length) {
    //             const tags = []
    //             selectedTask.tags.map((tag) => {
    //                 tags.push({ value: tag, label: capitalize(tag) })
    //             })
    //             setTags(tags)
    //         }
    //     }
    // }

    // ** Function to run when sidebar closes
    // const handleSidebarClosed = () => {
    //     setTags([])
    //     setDesc("")
    //     setTitle("")
    //     setAssignee({ value: "pheobe", label: "Pheobe Buffay", img: img1 })
    //     setCompleted(false)
    //     setImportant(false)
    //     setDueDate(new Date())
    //     dispatch(selectTask({}))
    // }

    // // ** Function to reset fileds
    // const handleResetFields = () => {
    //     setTitle(store.selectedTask.title)
    //     setDesc(store.selectedTask.description)
    //     setCompleted(store.selectedTask.isCompleted)
    //     setImportant(store.selectedTask.isImportant)
    //     setDeleted(store.selectedTask.isDeleted)
    //     setDueDate(store.selectedTask.dueDate)
    //     if (store.selectedTask.assignee.fullName !== assignee.label) {
    //         setAssignee({
    //             value: store.selectedTask.assignee.fullName,
    //             label: store.selectedTask.assignee.fullName,
    //             img: store.selectedTask.assignee.avatar
    //         })
    //     }
    //     if (store.selectedTask.tags.length) {
    //         const tags = []
    //         store.selectedTask.tags.map((tag) => {
    //             tags.push({ value: tag, label: capitalize(tag) })
    //         })
    //         setTags(tags)
    //     }
    // }

    // ** Renders Footer Buttons
    const renderFooterButtons = (values) => {
        return (
            <Fragment>
                <Button color="primary" disabled={!values.title.length} className="add-todo-item mr-1" type="submit">
                    {action === "edit" ? "Edit" : "Add"}
                </Button>
                <Button color="secondary" onClick={handleEventSidebar} outline>
                    Cancel
                </Button>
            </Fragment>
        )
        // const newTaskTag = []

        // const doesInclude = !isObjEmpty(store.selectedTask) && assignee.label === store.selectedTask.assignee.fullName

        // if (tags.length) {
        //     tags.map((tag) => newTaskTag.push(tag.value))
        // }

        // const newAssignee = {
        //     fullName: assignee.label,
        //     avatar: assignee.img
        // }
        // const state = {
        //     title,
        //     dueDate,
        //     tags: newTaskTag,
        //     description: desc,
        //     isCompleted: completed,
        //     isDeleted: deleted,
        //     isImportant: important,
        //     assignee: doesInclude || assignee.label === undefined ? store.selectedTask.assignee : newAssignee
        // }

        // if (store && !isObjEmpty(store.selectedTask)) {
        //     return (
        //         <Fragment>
        //             <Button
        //                 color="primary"
        //                 disabled={!title.length}
        //                 className="update-btn update-todo-item mr-1"
        //                 onClick={() => {
        //                     dispatch(updateTask({ ...state, id: store.selectedTask.id }))
        //                     handleTaskSidebar()
        //                 }}
        //             >
        //                 Update
        //             </Button>
        //             <Button color="secondary" onClick={handleResetFields} outline>
        //                 Reset
        //             </Button>
        //         </Fragment>
        //     )
        // } else {
        //     return (
        //         <Fragment>
        //             <Button
        //                 color="primary"
        //                 disabled={!title.length}
        //                 className="add-todo-item mr-1"
        //                 onClick={() => {
        //                     dispatch(addTask(state))
        //                     handleTaskSidebar()
        //                 }}
        //             >
        //                 Add
        //             </Button>
        //             <Button color="secondary" onClick={handleTaskSidebar} outline>
        //                 Cancel
        //             </Button>
        //         </Fragment>
        //     )
        // }
    }

    return (
        <Modal
            isOpen={open}
            toggle={handleEventSidebar}
            className="modal-lg"
            contentClassName="p-0"
            modalClassName="modal-slide-in sidebar-todo-modal"
        >
            <Formik
                initialValues={{
                    title: title || "",
                    start,
                    end,
                    resourceId,
                    id
                }}
                onSubmit={(values) => {
                    if (action === "add") {
                        addEvent(values)
                    } else {
                        editEvent(values)
                    }
                }}
            >
                {({ values, handleChange, handleBlur, handleSubmit, setFieldValue }) => (
                    <Form id="form-modal-todo" className="todo-modal" onSubmit={handleSubmit}>
                        <ModalHeader handleEventSidebar={handleEventSidebar} action={action}>
                            {handleSidebarTitle()}
                        </ModalHeader>
                        <ModalBody className="flex-grow-1 pb-sm-0 pb-3">
                            <FormGroup>
                                <Label className="form-label" for="task-title">
                                    Title <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    id="title"
                                    value={values.title}
                                    placeholder="Title"
                                    className="new-todo-item-title"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                />
                            </FormGroup>
                            <Row>
                                <Col sm={6}>
                                    <FormGroup>
                                        <Label className="form-label" for="task-title">
                                            Start <span className="text-danger">*</span>
                                        </Label>
                                        <Input
                                            type="time"
                                            id="start"
                                            value={getTimeValue(values.start)}
                                            placeholder="Start Time"
                                            className="new-todo-item-title"
                                            onChange={(e) => {
                                                handleTimeInputChange(e, setFieldValue, "start", values)
                                            }}
                                            onBlur={handleBlur}
                                        />
                                    </FormGroup>
                                </Col>
                                <Col sm={6}>
                                    <FormGroup>
                                        <Label className="form-label" for="task-title">
                                            End <span className="text-danger">*</span>
                                        </Label>
                                        <Input
                                            type="time"
                                            id="end"
                                            value={getTimeValue(values.end)}
                                            placeholder="End Time"
                                            className="new-todo-item-title"
                                            onChange={(e) => {
                                                handleTimeInputChange(e, setFieldValue, "end", values)
                                            }}
                                            onBlur={handleBlur}
                                        />
                                    </FormGroup>
                                </Col>
                            </Row>

                            <FormGroup className="my-1">{renderFooterButtons(values)}</FormGroup>
                        </ModalBody>
                    </Form>
                )}
            </Formik>
        </Modal>
    )
}

export default EventSidebar
