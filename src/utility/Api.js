/*
 * @see https://www.npmjs.com/package/apisauce
 */

import { create } from "apisauce"
//import { toast } from "react-toastify"

const RedirectHandler = (response) => {
    const history = window.rfgHistory
    try {
        if (response.data?.data?.redirectPath) {
            console.log("redirecting...")
            // window.location = response.data.data.redirectPath
            document.location = response.data?.data?.redirectPath
            // history.push(response.data.data.redirectPath);
        }
    } catch (err) {
        console.log("Whats going on?")
        console.error(err)
    }
}

// const SidebarMenuHandler = (response) => {
//   try {
//     if (response.data?.data?.sidebar?.menu) {
//       window.appStore.dispatch(
//         setSidebarMenu(response.data?.data?.sidebar?.menu)
//       )
//     }
//   } catch (err) {
//     console.error(err)
//   }
// }

const AuthenticationHandler = (response) => {
    // Check if the user is not authenticated then display
    // a Modal which will redirect use  to the login page.
    if (response.status === 401) {
        // Renegade.staticModal(
        //   "Your Session has expired click Ok to Re-Login",
        //   () => (window.location = "/user/login")
        // )
    }
}

const ServerErrorHandler = (response) => {
    if (response.status === 500) {
        // Renegade.staticModal(
        //   "Internal Server Occured, incident has breen reported to the developers."
        // )
    }
}

const MessagesHandler = (response) => {
    try {
        const messages = response.data
        messages?.success?.forEach((message) => {
            //toast.success(message)
        })
        messages?.info?.forEach((message) => {
            //toast.info(message)
        })
        messages?.errors?.username.forEach((message) => {
            //toast.error(message)
        })
        messages?.warning?.forEach((message) => {
            //toast.warn(message)
        })
    } catch (error) {
        console.error(error)
    }
}

const httpClientConfig = {
    baseURL: process.env.REACT_APP_API_BASE_URL,
    timeout: 100000,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        Referer: process.env.REACT_APP_API_DOMAIN,
        "X-Requested-With": "XMLHttpRequest"
    }
}

if (process.env.REACT_APP_BASIC_AUTH_USERNAME) {
    httpClientConfig.auth = {
        username: process.env.REACT_APP_BASIC_AUTH_USERNAME,
        password: process.env.REACT_APP_BASIC_AUTH_PASSWORD
    }
}

// define the api
const Api = create(httpClientConfig)
Api.addResponseTransform(AuthenticationHandler)
Api.addResponseTransform(RedirectHandler)
Api.addResponseTransform(MessagesHandler)
Api.addResponseTransform(ServerErrorHandler)

Api.addResponseTransform((response) => {
    if (response.ok === false) {
        throw {
            code: response.status,
            type: response.problem,
            data: response.data
        }
    }
})

export default Api
