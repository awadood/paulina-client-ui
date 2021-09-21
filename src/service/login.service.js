import Api from "../utility/Api"
import { userLoggedIn, userLoggedOut } from "../redux/auth"

const serviceLogin = async (values, dispatch, history) => {
    try {
        const response = await Api.post("/login", values)
        if (response.ok) {
            dispatch(userLoggedIn(response.data.user))

            // ** Add to user, accessToken & refreshToken to localStorage
            localStorage.setItem("userData", JSON.stringify(response.data))
            //localStorage.setItem(config.storageTokenKeyName, JSON.stringify(response.data.accessToken))
            //localStorage.setItem(config.storageRefreshTokenKeyName, JSON.stringify(response.data.refreshToken))

            history.push("/home")
            // console.log(history)

            // setLoader(false)
        } else {
            //TODO do something
        }
    } catch (err) {
        console.error(err)
    }
}

const serviceLogout = async (values, dispatch) => {
    try {
        const response = await Api.post("/login", values)
        console.log(response)
        if (response.ok) {
            dispatch(userLoggedOut)

            // ** Remove user, accessToken & refreshToken from localStorage
            localStorage.removeItem("userData")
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
