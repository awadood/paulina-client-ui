import { Nav, NavItem, NavLink } from "reactstrap"

const Tabs = ({ activeTab, toggleTab }) => {
    return (
        <Nav className="nav-left" pills vertical>
            <NavItem>
                <NavLink active={activeTab === "1"} onClick={() => toggleTab("1")}>
                    <span className="font-weight-bold">General</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "2"} onClick={() => toggleTab("2")}>
                    <span className="font-weight-bold">Change Password</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "3"} onClick={() => toggleTab("3")}>
                    <span className="font-weight-bold">Information</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "4"} onClick={() => toggleTab("4")}>
                    <span className="font-weight-bold">Subscription</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "5"} onClick={() => toggleTab("5")}>
                    <span className="font-weight-bold">Notification</span>
                </NavLink>
            </NavItem>
        </Nav>
    )
}

export default Tabs
