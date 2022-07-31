// ** Dropdowns Imports
import NavbarSearch from "@src/@core/layouts/components/navbar/NavbarSearch"

import IntlDropdown from "@src/layouts/components/navbar/IntlDropdown"
import MessageDropdown from "@src/layouts/components/navbar/MessageDropdown"
import ActivityDropdown from "@src/layouts/components/navbar/ActivityDropdown"
import AlarmDropdown from "@src/layouts/components/navbar/AlarmDropdown"
import UserDropdown from "@src/layouts/components/navbar/UserDropdown"

// ** Third Party Components
import { Sun, Moon } from "react-feather"

// ** Reactstrap Imports
import { NavItem, NavLink } from "reactstrap"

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
