// ** React Imports
import { Fragment, useEffect, useState } from "react"

// ** Third Party Components
import { Button, Col, CustomInput, Row } from "reactstrap"
import { useDispatch } from "react-redux"

const UserModalForm = (props) => {
    const { role } = props
    const [followMe, setFollowMe] = useState("")
    const [blogDigest, setBlogDigest] = useState("")
    const [answerOnForm, setAnswerOnForm] = useState("")
    const [productUpdates, setProductUpdates] = useState("")
    const [newAnnouncements, setNewAnnouncements] = useState("")
    const [commentOnArticle, setCommentOnArticle] = useState("")
    console.log(role)

    return (
        <Fragment>
            <Row>
                {role.groups.map((group, index) => {
                    return (
                        <Col key={`${role.id}_${index}`} lg="3" md="4" sm="12" className="mb-2">
                            <h6 className="section-label mx-1 mb-1">{group.name}</h6>
                            {group.permissions.map((permission) => {
                                return (
                                    <Col sm="12" className="mb-1">
                                        <CustomInput
                                            type="switch"
                                            id={`${role.id}_${index}_${permission.id}`}
                                            checked={commentOnArticle}
                                            onChange={(e) => setCommentOnArticle(e.target.checked)}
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
            <Row>
                <Col className="mt-1 mb-1 d-flex justify-content-center" sm="12">
                    <Button.Ripple color="primary" outline>
                        Save changes
                    </Button.Ripple>
                </Col>
            </Row>
        </Fragment>
    )
}

export default UserModalForm
