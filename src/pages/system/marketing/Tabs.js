import { Nav, NavItem, NavLink } from "reactstrap"
import { Trans } from "react-i18next"
import { AtSign, Award, Clock, FileText, MessageSquare, Paperclip, Percent } from "react-feather"

const Tabs = ({ activeTab, toggleTab }) => {
    return (
        <Nav className="nav-left" pills vertical>
            <NavItem>
                <NavLink active={activeTab === "1"} onClick={() => toggleTab("1")}>
                    <Paperclip size={18} className="me-1" />
                    <span className="font-weight-bold">
                        <Trans i18nKey="lb_marketing_project" />
                    </span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "2"} onClick={() => toggleTab("2")}>
                    <FileText size={18} className="me-1" />
                    <span className="font-weight-bold">
                        <Trans i18nKey="lb_marketing_document" />
                    </span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "3"} onClick={() => toggleTab("3")}>
                    <Clock size={18} className="me-1" />
                    <span className="font-weight-bold">
                        <Trans i18nKey="lb_marketing_date" />
                    </span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "4"} onClick={() => toggleTab("4")}>
                    <Award size={18} className="me-1" />
                    <span className="font-weight-bold">
                        <Trans i18nKey="lb_marketing_gift_card" />
                    </span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "5"} onClick={() => toggleTab("5")}>
                    <Percent size={18} className="me-1" />
                    <span className="font-weight-bold">
                        <Trans i18nKey="lb_marketing_coupon" />
                    </span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "6"} onClick={() => toggleTab("6")}>
                    <MessageSquare size={18} className="me-1" />
                    <span className="font-weight-bold">
                        <Trans i18nKey="lb_marketing_sms" />
                    </span>
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={activeTab === "7"} onClick={() => toggleTab("7")}>
                    <AtSign size={18} className="me-1" />
                    <span className="font-weight-bold">
                        <Trans i18nKey="lb_marketing_email" />
                    </span>
                </NavLink>
            </NavItem>
        </Nav>
    )
}

export default Tabs
