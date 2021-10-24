import { Nav, NavItem, NavLink } from "reactstrap"

const Tabs = ({ activeTab, toggleTab }) => {
    return (
        <Nav className="nav-left" pills vertical>
            <NavItem>
                <NavLink active={activeTab === "1"} onClick={() => toggleTab("1")}>
                    <span className="font-weight-bold">Latest Transactions</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "2"} onClick={() => toggleTab("2")}>
                    <span className="font-weight-bold">Journal</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "3"} onClick={() => toggleTab("3")}>
                    <span className="font-weight-bold">Ledger</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "4"} onClick={() => toggleTab("4")}>
                    <span className="font-weight-bold">Trial Balance</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "5"} onClick={() => toggleTab("5")}>
                    <span className="font-weight-bold">Balacesheet</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "6"} onClick={() => toggleTab("6")}>
                    <span className="font-weight-bold">Income Statement</span>
                </NavLink>
            </NavItem>
        </Nav>
    )
}

export default Tabs
