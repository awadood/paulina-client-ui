// ** React Imports
import { useEffect } from "react"
import { Link, useHistory } from "react-router-dom"
import { connect } from "react-redux"
import { HelpCircle, Lock, Power, User } from "react-feather"
import { FormattedMessage } from "react-intl"
import { UncontrolledDropdown, DropdownMenu, DropdownToggle, DropdownItem } from "reactstrap"

// ** Source Import
import Avatar from "@components/avatar"
import { setUserData } from "@utils"
import { loadProfile, logout } from "@store/auth"

// ** Default Avatar Image
import defaultAvatar from "@src/assets/images/avatars/avatar-blank.png"
import { ROUTE_USER_PROFILE, ROUTE_USER_GUIDE } from "@src/router/routes"

const UserDropdown = (props) => {
    const userAvatar = (props.auth.user && props.auth.user.avatar) || defaultAvatar
    const history = useHistory()

    const handleProfileRecieved = ({ payload, response }) => {
        setUserData(response.data)
    }
    const handleProfileNotRecieved = ({ payload, response }) => {
        console.log("i need to handle auto login and other errors")
    }

    useEffect(() => {
        props.loadProfile(handleProfileRecieved, handleProfileNotRecieved)
    }, [])

    return (
        <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
            <DropdownToggle href="/" tag="a" className="nav-link dropdown-user-link" onClick={(e) => e.preventDefault()}>
                <div className="user-nav d-sm-flex d-none">
                    <span className="user-name font-weight-bold">{(props.auth.user && props.auth.user.name) || "-----"}</span>
                    <span className="user-status">{(props.auth.user && props.auth.user.role_name) || "---"}</span>
                </div>
                <Avatar img={userAvatar} imgHeight="40" imgWidth="40" status="online" />
            </DropdownToggle>
            <DropdownMenu right>
                <DropdownItem tag={Link} to={ROUTE_USER_PROFILE}>
                    <User size={14} className="mr-75" />
                    <span className="align-middle">
                        <FormattedMessage id="lb_profile" />
                    </span>
                </DropdownItem>
                {/* <DropdownItem tag={Link} to="#" onClick={(e) => e.preventDefault()}>
                    <Lock size={14} className="mr-75" />
                    <span className="align-middle">
                        <FormattedMessage id="lb_reset_password" />
                    </span>
                </DropdownItem> */}
                <DropdownItem tag={Link} to={ROUTE_USER_GUIDE}>
                    <HelpCircle size={14} className="mr-75" />
                    <span className="align-middle">
                        <FormattedMessage id="lb_user_guide" />
                    </span>
                </DropdownItem>
                <DropdownItem divider />
                <DropdownItem
                    tag={Link}
                    to="/"
                    onClick={() => {
                        localStorage.removeItem("userData")
                        history.push("/")
                        props.logout()
                    }}
                >
                    <Power size={14} className="mr-75" />
                    <span className="align-middle">
                        <FormattedMessage id="lb_logout" />
                    </span>
                </DropdownItem>
            </DropdownMenu>
        </UncontrolledDropdown>
    )
}

const mapStateToProps = (state) => ({
    auth: state.auth,
    api: state.api
})

const mapDispatchToProps = (dispatch) => ({
    loadProfile: (successHandler, errorHandler) => dispatch(loadProfile(successHandler, errorHandler)),
    logout: (successHandler, errorHandler) => dispatch(logout(successHandler, errorHandler)),
    createToast: (payload) => dispatch(createToast(payload))
})

export default connect(mapStateToProps, mapDispatchToProps)(UserDropdown)
