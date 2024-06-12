import toast from 'react-hot-toast'
import { differenceInMinutes } from 'date-fns'

import authConfig from 'src/configs/auth'
import { apiCallBegan, apiCallSuccess, apiCallFailed } from 'src/store/app/api'
import { logout } from 'src/store/app/auth'
import httpClient from 'src/store/http-client'

const knownErrors = [422, 423, 430, 431, 432, 433, 434, 435, 436, 437, 438, 439, 440, 441, 442, 443, 444, 445]

/*prettier-ignore */
const ApiMiddleware = ({ dispatch }) => (next) => async (action) => {
/*prettier-ignore-end */

    if (!action.type) return

    // if action is not apiCallBegan, skip this middleware
    if (action.type !== apiCallBegan.type) return next(action)

    const { url, method, data, onStart, onSuccess, onError, lastFetch } = action.payload
    
    // do nothing if the data is already cached
    if (lastFetch) {
        const difference = differenceInMinutes(Date.now(), lastFetch)
        if (difference < parseInt(process.env.CACHE_TIMEOUT ?? 0)) {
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
            case "patch":
            case "post":
            case "put":
                await httpClient.get(authConfig.csrfCookie)
                response = await httpClient[method](url, data || {})
                break
            default:
                response = await httpClient.get(url, data || {})
                break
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
        if (error.code === 'ERR_NETWORK') toast.error('Server is unavailable')
        if (knownErrors.includes(error.response?.status)) toast.error(error.response.data.message)

        //For general purpose for each successful api call
        dispatch(apiCallFailed(error.response?.data?.message))

        //logout and redirect to login. No need to display unauthorized page.
        if ([401, 403].includes(error.response?.status)) {
            console.log('unauthorized error occurred. it should go to /')
            localStorage.removeItem('userData')
            window.location = '/'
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
