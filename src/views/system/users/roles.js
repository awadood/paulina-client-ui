import { Fragment } from "react"
import { Card, CardBody, Col, Row } from "reactstrap"

import Breadcrumbs from "@components/breadcrumbs"
import AppCollapse from "@components/app-collapse"

import RoleCollapseItem from "./RoleCollapseItem"
import RoleModalForm from "./RoleModalForm"
import { Link } from "react-router-dom"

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

const data = [
    {
        title: <h4>{roles[0].name}</h4>,
        content: <RoleCollapseItem role={roles[0]} />
    },
    {
        title: <h4>{roles[1].name}</h4>,
        content: <RoleCollapseItem role={roles[1]} />
    },
    {
        title: <h4>{roles[2].name}</h4>,
        content: <RoleCollapseItem role={roles[2]} />
    },
    {
        title: <h4>{roles[3].name}</h4>,
        content: <RoleCollapseItem role={roles[3]} />
    }
]

const openCollapse = () => {
    const accordions = []
    data.map((item, index) => {
        //accordions.push(index)
    })
    return accordions
}

const Questionnaires = () => {
    return (
        <Fragment>
            <Breadcrumbs
                breadCrumbTitle="User Roles"
                breadCrumbParentTitle="System"
                breadCrumbParentLink="/system"
                breadCrumbParent2Title="Users"
                breadCrumbParent2Link="/system/users"
                breadCrumbActive="User Roles"
            />
            <Card className="mb-0 surveys-card">
                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-start mt-2 mb-2" sm="12">
                        <RoleModalForm />
                    </Col>
                </Row>
            </Card>
            <AppCollapse data={data} active={openCollapse()} />

            <Row className="mt-3">
                <Col xl="4" lg="6" md="6">
                    <Card>
                        <CardBody className="justify-content-end mx-0">
                            <span>Total 4 users</span>
                            <h4 className="mt-1 pt-25">Owner</h4>
                            <Link href="">
                                <small className="font-weight-bolder">Edit Role</small>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>
                <Col xl="4" lg="6" md="6">
                    <Card>
                        <CardBody className="justify-content-end mx-0">
                            <span>Total 4 users</span>
                            <h4 className="mt-1 pt-25">Manager</h4>
                            <Link href="">
                                <small className="font-weight-bolder">Edit Role</small>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>
                <Col xl="4" lg="6" md="6">
                    <Card>
                        <CardBody className="justify-content-end mx-0">
                            <span>Total 4 users</span>
                            <h4 className="mt-1 pt-25">Supervisor</h4>
                            <Link href="">
                                <small className="font-weight-bolder">Edit Role</small>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>
                <Col xl="4" lg="6" md="6">
                    <Card>
                        <CardBody className="justify-content-end mx-0">
                            <span>Total 4 users</span>
                            <h4 className="mt-1 pt-25">Consultant</h4>
                            <Link href="">
                                <small className="font-weight-bolder">Edit Role</small>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>
                <Col xl="4" lg="6" md="6">
                    <Card>
                        <CardBody className="justify-content-end mx-0 pb-0">
                            <Row>
                                <Col sm="5">
                                    <div class="d-flex align-items-end justify-content-center h-100">
                                        <img src={require("@src/assets/images/illustration/faq-illustrations.svg").default} width="85" />
                                    </div>
                                </Col>
                                <Col sm="7">
                                    <div className="d-flex flex-column align-items-end justify-content-end">
                                        <div>
                                            <Link href="#" className="stretched-link text-nowrap add-new-role">
                                                <span class="btn btn-primary mb-1">Add New Role</span>
                                            </Link>
                                        </div>
                                        <div>
                                            <p className="mb-0">Add role, if it does not exist</p>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Fragment>
    )
}

export default Questionnaires
