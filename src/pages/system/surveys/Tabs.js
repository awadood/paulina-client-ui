import { Nav, NavItem, NavLink } from "reactstrap"

const Tabs = ({ activeTab, toggleTab }) => {
    return (
        <Nav className="nav-left" pills vertical>
            <NavItem>
                <NavLink active={activeTab === "1"} onClick={() => toggleTab("1")}>
                    <span className="font-weight-bold">My Questionnaires</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "2"} onClick={() => toggleTab("2")}>
                    <span className="font-weight-bold">Third Party and Manual Surveys</span>
                </NavLink>
            </NavItem>
        </Nav>
    )
}

export default Tabs
