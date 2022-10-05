// ** React Imports
import { Sun, Moon } from "react-feather"
import { NavItem, NavLink } from "reactstrap"

// ** Source Imports
import NavbarSearch from "./NavbarSearch"
import IntlDropdown from "./IntlDropdown"
import MessageDropdown from "./MessageDropdown"
import ActivityDropdown from "./ActivityDropdown"
import AlarmDropdown from "./AlarmDropdown"
import UserDropdown from "./UserDropdown"

const NavbarUser = (props) => {
    // ** Props
    const { skin, setSkin } = props

    // ** Function to toggle Theme (Light/Dark)
    const ThemeToggler = () => {
        if (skin === "dark") {
            return <Sun className="ficon" onClick={() => setSkin("light")} />
        } else {
            return <Moon className="ficon" onClick={() => setSkin("dark")} />
        }
    }

    return (
        <ul className="nav navbar-nav align-items-center ms-auto">
            <IntlDropdown />
            <NavItem className="d-none d-lg-block">
                <NavLink className="nav-link-style">
                    <ThemeToggler />
                </NavLink>
            </NavItem>
            <NavbarSearch />
            <MessageDropdown /> {/** CartDropdown */}
            <ActivityDropdown /> {/** NotificationDropdown */}
            <AlarmDropdown /> {/** NotificationDropdown */}
            <UserDropdown />
        </ul>
    )
}
export default NavbarUser
