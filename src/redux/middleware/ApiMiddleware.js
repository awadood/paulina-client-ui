import moment from "moment"

import { apiCallBegan, apiCallSuccess, apiCallFailed } from "../api"
import { createToast } from "../toasts"
import { logout } from "../auth"
import httpClient from "@src/utility/Api"
import { TOAST_ERROR } from "@src/views/util/toast-showcase"

/*prettier-ignore */
const ApiMiddleware = ({ dispatch }) => (next) => async (action) => {
/*prettier-ignore-end */

    if (!action.type) return

    // if action is not apiCallBegan, skip this middleware
    if (action.type !== apiCallBegan.type) return next(action)

    const { url, method, data, onStart, onSuccess, onError, lastFetch } = action.payload

    // do nothing if the data is already cached
    if (lastFetch) {
        const difference = moment().diff(moment(lastFetch), "minutes")
        if (difference < parseInt(process.env.REACT_APP_CACHE_TIMEOUT ?? 0)) {
            next(action)
            dispatch(apiCallSuccess([]))
            return
        }
    }

    if (onStart) dispatch({ type: onStart })

    next(action)

    try {
        let response = null
        switch (method) {
            case "delete":
                response = await httpClient.delete(url)
                break
            case "post":
                response = await httpClient.post(url, data || [])
                break
            case "put":
                response = await httpClient.put(url, data || [])
                break
            case "get":
                response = await httpClient.get(url)
                break
            default:
                //TODO I will add some kind of error here
                response = await httpClient.get(url)
        }

        //For general purpose for each successful api call
        dispatch(apiCallSuccess(response?.data))

        //in case onSuccess action is given
        if (onSuccess) {
            if (onSuccess.actions) {
                onSuccess.actions.forEach(function (action) {
                    dispatch({ type: action, payload: { responseData: response.data, requestPayload: data } })
                })
            }

            if (onSuccess.callback && typeof onSuccess.callback === "function") {
                onSuccess.callback({ payload: data, response })
            }
        }
    } catch (error) {
        console.error(error)
        //TODO handle error when code is null or type is NETWORK_ERROR)

        //For general purpose for each successful api call
        dispatch(apiCallFailed(error.response.data?.message))

        if (error.response.status === 422 || error.response.status === 423) {
            dispatch(createToast({ type: TOAST_ERROR, message: error.response.data.message, id: "msg_validation" }))
        }

        //logout and redirect to login. No need to display unauthorized page.
        if (error.response.status === 401) {
            localStorage.removeItem("userData")
            window.location = "/"
            dispatch(logout())
        }

        //in case onError is given
        if (onError) {
            if (onError.actions) {
                onError.actions.forEach(function (action) {
                    dispatch({ type: action, payload: error.response })
                })
            }

            if (onError.callback && typeof onError.callback === "function") {
                onError.callback({ payload: data, error: error.response })
            }
        }
    }
}

export default ApiMiddleware
