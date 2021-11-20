// ** React Imports
import { Fragment } from "react"

// ** Dropdowns Imports
import IntlDropdown from "./IntlDropdown"
import UserDropdown from "./UserDropdown"

// ** Custom Components
import NavbarActivities from "./NavbarActivities"
import NavbarAlarms from "./NavbarAlarms"
import NavbarMessages from "./NavbarMessages"

// ** Third Party Components
import { Sun, Moon } from "react-feather"
import { NavItem, NavLink } from "reactstrap"

const ThemeNavbar = (props) => {
    // ** Props
    const { skin, setSkin, setMenuVisibility } = props

    // ** Function to toggle Theme (Light/Dark)
    const ThemeToggler = () => {
        if (skin === "dark") {
            return <Sun className="ficon" onClick={() => setSkin("light")} />
        } else {
            return <Moon className="ficon" onClick={() => setSkin("dark")} />
        }
    }

    return (
        <Fragment>
            <div className="bookmark-wrapper d-flex align-items-center">
                <ul className="nav navbar-nav align-items-center ml-auto">
                    <NavItem className="d-none d-lg-block">
                        <NavLink className="nav-link-style">
                            <ThemeToggler />
                        </NavLink>
                    </NavItem>

                    <IntlDropdown />
                </ul>
            </div>
            <ul className="nav navbar-nav align-items-center ml-auto">
                <NavbarMessages />
                <NavbarAlarms />
                <NavbarActivities />
                <UserDropdown />
            </ul>
        </Fragment>
    )
}

export default ThemeNavbar
