// ** React Imports
import { useEffect, useState } from "react"
import { Trans } from "react-i18next"
import { connect, useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { BookOpen, CreditCard, HelpCircle, Power, Settings } from "react-feather"
import { UncontrolledDropdown, DropdownMenu, DropdownToggle, DropdownItem } from "reactstrap"

// ** Source Import
import Avatar from "@components/avatar"
import defaultAvatar from "@src/assets/images/avatars/avatar-blank.png"
import { ROUTE_FAQ, ROUTE_LOGIN, ROUTE_PRICING, ROUTE_USER_PROFILE, ROUTE_USER_GUIDE } from "@src/router/routes/Modules"
import { userLoggedOut } from "@store/auth"
import { isUserLoggedIn } from "@utils"

// ** Styles
import "@styles/react/pages/page-authentication.scss"

const UserDropdown = () => {
    // ** Store Vars
    const dispatch = useDispatch()

    // ** State
    const [userData, setUserData] = useState(null)

    useEffect(() => {
        if (isUserLoggedIn() !== null) {
            setUserData(JSON.parse(localStorage.getItem("userData")))
        }
    }, [])

    //** Vars
    const userAvatar = (userData && userData.avatar) || defaultAvatar

    return (
        <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
            <DropdownToggle href="/" tag="a" className="nav-link dropdown-user-link" onClick={(e) => e.preventDefault()}>
                <div className="user-nav d-sm-flex d-none">
                    <span className="user-name fw-bold">{(userData && userData.user.name) || "----"}</span>
                    <span className="user-status">{(userData && userData.user.role_name) || "--"}</span>
                </div>
                <Avatar img={userAvatar} imgHeight="40" imgWidth="40" status="online" />
            </DropdownToggle>
            <DropdownMenu end>
                <DropdownItem tag={Link} to={ROUTE_USER_PROFILE}>
                    <Settings size={14} className="me-75" />
                    <span className="align-middle">
                        <Trans i18nKey="lb_profile" />
                    </span>
                </DropdownItem>
                <DropdownItem tag={Link} to={ROUTE_USER_GUIDE}>
                    <BookOpen size={14} className="me-75" />
                    <span className="align-middle">
                        <Trans i18nKey="lb_user_guide" />
                    </span>
                </DropdownItem>
                <DropdownItem tag={Link} to={ROUTE_FAQ}>
                    <HelpCircle size={14} className="me-75" />
                    <span className="align-middle">
                        <Trans i18nKey="lb_faq" />
                    </span>
                </DropdownItem>
                <DropdownItem tag={Link} to={ROUTE_PRICING}>
                    <CreditCard size={14} className="me-75" />
                    <span className="align-middle">
                        <Trans i18nKey="lb_pricing" />
                    </span>
                </DropdownItem>
                <DropdownItem divider />
                <DropdownItem
                    tag={Link}
                    to={ROUTE_LOGIN}
                    onClick={() => {
                        localStorage.removeItem("userData")
                        dispatch(userLoggedOut())
                    }}
                >
                    <Power size={14} className="me-75" />
                    <span className="align-middle">
                        <Trans i18nKey="lb_logout" />
                    </span>
                </DropdownItem>
            </DropdownMenu>
        </UncontrolledDropdown>
    )
}

const mapStateToProps = (state) => ({
    auth: state.auth
})

const mapDispatchToProps = (dispatch) => ({
    logout: (successHandler, errorHandler) => dispatch(logout(successHandler, errorHandler))
})

export default connect(mapStateToProps, mapDispatchToProps)(UserDropdown)
