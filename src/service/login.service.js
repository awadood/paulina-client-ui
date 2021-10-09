import Api from "../utility/Api"
import { userLoggedIn, userLoggedOut } from "../redux/auth"

const serviceLogin = async (values, dispatch, history, ability) => {
    try {
        const response = await Api.post("/login", values)
        if (response.ok) {
            console.log(response.headers["set-cookie"])
            dispatch(userLoggedIn(response.data.user))

            // ** Add to user, accessToken & refreshToken to localStorage
            localStorage.setItem("userData", JSON.stringify(response.data))
            //localStorage.setItem(config.storageTokenKeyName, JSON.stringify(response.data.accessToken))
            //localStorage.setItem(config.storageRefreshTokenKeyName, JSON.stringify(response.data.refreshToken))

            const permissions = []
            // response.data.user.permissions.map((permission) => {
            //     permissions.push({ action: permission[0] })
            // })

            //TODO finalize the way of adding permissions
            permissions.push({ action: "dashboard", resource: "dashboard" })
            permissions.push({ action: "agenda", resource: "agenda" })
            permissions.push({ action: "sales", resource: "sales" })
            permissions.push({ action: "attendance", resource: "attendance" })
            permissions.push({ action: "expenses", resource: "expenses" })
            permissions.push({ action: "reports", resource: "reports" })
            permissions.push({ action: "calendar", resource: "calendar" })
            permissions.push({ action: "accounts", resource: "accounts" })
            permissions.push({ action: "employees", resource: "employees" })
            permissions.push({ action: "system", resource: "system" })

            ability.update(permissions)
            history.push("/dashboard")

            // setLoader(false)
        } else {
            //TODO do something
        }
    } catch (err) {
        console.error(err)
    }
}

const serviceLogout = async (dispatch) => {
    localStorage.removeItem("userData")
    dispatch(userLoggedOut())
    try {
        const response = await Api.post("/logout", [])
        console.log(response)
        if (response.ok) {
            dispatch(userLoggedOut)

            // ** Remove user, accessToken & refreshToken from localStorage
            //localStorage.removeItem(config.storageTokenKeyName)
            //localStorage.removeItem(config.storageRefreshTokenKeyName)
        } else {
            //TODO do something
        }
    } catch (err) {
        console.error(err)
    }
}

export { serviceLogin, serviceLogout }
