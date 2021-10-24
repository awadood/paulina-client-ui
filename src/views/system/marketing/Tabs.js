import { Nav, NavItem, NavLink } from "reactstrap"
import { AtSign, Award, Clock, FileText, MessageSquare, Paperclip, Percent } from "react-feather"

const Tabs = ({ activeTab, toggleTab }) => {
    return (
        <Nav className="nav-left" pills vertical>
            <NavItem>
                <NavLink active={activeTab === "1"} onClick={() => toggleTab("1")}>
                    <Paperclip size={18} className="mr-1" />
                    <span className="font-weight-bold">Projects</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "2"} onClick={() => toggleTab("2")}>
                    <FileText size={18} className="mr-1" />
                    <span className="font-weight-bold">Documents</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "3"} onClick={() => toggleTab("3")}>
                    <Clock size={18} className="mr-1" />
                    <span className="font-weight-bold">Dates</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "4"} onClick={() => toggleTab("4")}>
                    <Award size={18} className="mr-1" />
                    <span className="font-weight-bold">Gift Cards</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "5"} onClick={() => toggleTab("5")}>
                    <Percent size={18} className="mr-1" />
                    <span className="font-weight-bold">Coupons</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "6"} onClick={() => toggleTab("6")}>
                    <MessageSquare size={18} className="mr-1" />
                    <span className="font-weight-bold">SMS Campaigns</span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "7"} onClick={() => toggleTab("7")}>
                    <AtSign size={18} className="mr-1" />
                    <span className="font-weight-bold">Email Campaigns</span>
                </NavLink>
            </NavItem>
        </Nav>
    )
}

export default Tabs
