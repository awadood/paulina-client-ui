import { Fragment, useState } from "react"
import Repeater from "@components/repeater"
import { X, Plus } from "react-feather"
import { SlideDown } from "react-slidedown"
import { Row, Col, Card, CardHeader, CardBody, CardText, Form, FormGroup, Label, Input, Button } from "reactstrap"

const Hours = () => {
    const [count, setCount] = useState(1)

    const increaseCount = () => {
        setCount(count + 1)
    }

    const deleteForm = (e) => {
        e.preventDefault()
        const slideDownWrapper = e.target.closest(".react-slidedown"),
            form = e.target.closest("form")
        if (slideDownWrapper) {
            slideDownWrapper.remove()
        } else {
            form.remove()
        }
    }

    return (
        <Fragment>
            <Repeater count={count}>
                {(i) => {
                    const Tag = i === 0 ? "div" : SlideDown
                    return (
                        <Tag key={i}>
                            <Form>
                                <Row className="justify-content-between align-items-center">
                                    <Col md={4}>
                                        <FormGroup>
                                            <Label for="{`animation-item-name-${i}`}">From</Label>
                                            <Input type="text" id={`animation-item-name-${i}`} placeholder="from" />
                                        </FormGroup>
                                    </Col>
                                    <Col md={2}>
                                        <FormGroup>
                                            <div className="d-flex justify-content-center">
                                                <Label for={`animation-to-${i}`}>To</Label>
                                            </div>
                                        </FormGroup>
                                    </Col>
                                    <Col md={4}>
                                        <FormGroup>
                                            <Label for="{`animation-item-name-${i}`}">To</Label>
                                            <Input type="number" id={`animation-quantity-${i}`} placeholder="To" />
                                        </FormGroup>
                                    </Col>
                                    <Col md={2}>
                                        <Button.Ripple color="flat-danger" className="text-nowrap px-1" onClick={deleteForm}>
                                            <X size={14} className="mr-50" />
                                            <span>Delete</span>
                                        </Button.Ripple>
                                    </Col>
                                    <Col sm={12}>
                                        <hr />
                                    </Col>
                                </Row>
                            </Form>
                        </Tag>
                    )
                }}
            </Repeater>
            <div className="d-flex flex-row-reverse">
                <Button.Ripple className="btn-icon" color="primary" onClick={increaseCount}>
                    <Plus size={14} />
                    <span className="align-middle ml-25">Add New</span>
                </Button.Ripple>
            </div>
        </Fragment>
    )
}

export default Hours
