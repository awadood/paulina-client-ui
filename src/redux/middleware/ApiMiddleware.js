import moment from "moment"

import { apiCallBegan, apiCallSuccess, apiCallFailed } from "../action-creators"
import { createToast } from "../toasts"
import Api from "../../utility/Api"
import { TOAST_SUCCESS } from "../../utility/toast-showcase/toast-types"

/*prettier-ignore */
const ApiMiddleware = ({ dispatch }) => (next) => async (action) => {
/*prettier-ignore-end */

    if (!action.type) return

    // if action is not apiCallBegan, skip this middleware
    if (action.type !== apiCallBegan.type) return next(action)

    const { url, method, data, onStart, onSuccess, onError, lastFetch, callback } = action.payload

    // do nothing if the data is already cached
    if (lastFetch) {
        const difference = moment().diff(moment(lastFetch), "minutes")
        if (difference < parseInt(process.env.REACT_APP_CACHE_TIMEOUT ?? 0)) return next(action)
    }

    if (onStart) dispatch({ type: onStart })

    next(action)

    try {
        let response = null
        switch (method) {
            case "delete":
                response = await Api.delete(url)
                break
            case "post":
                response = await Api.post(url, data || [])
                break
            case "put":
                response = await Api.put(url, data || [])
                break
            case "get":
                response = await Api.get(url)
                break
            default:
                //TODO I will add some kind of error here
                response = await Api.get(url)
        }

        //For general purpose for each successful api call
        dispatch(apiCallSuccess(response.data))

        //in case onSuccess action is given
        if (onSuccess) {
            onSuccess.actions.forEach(function(action) {
                dispatch({ type: action, payload: { responseData: response.data, requestPayload: data } })
            })

            if (onSuccess.toasts) {
                onSuccess.toasts.forEach(function (toast) {
                    dispatch(createToast({type: TOAST_SUCCESS, ...toast}))
                })
            }
        }

        if (typeof callback === "function") {
            callback({payload: data, response})
        }
        
    } catch (error) {
        //For general purpose for each successful api call
        dispatch(apiCallFailed(error.message))

        //in case onError is given
        if (onError) {
            for (const actionType in onError) {
                dispatch({ type: actionType, payload: { error, response: response.data } })
            }

            if (onError.toasts) {
                onError.toasts.forEach(function (toast) {
                    dispatch(createToast({ type: TOAST_SUCCESS, ...toast }))
                })
            }
        }
    }
}

export default ApiMiddleware
