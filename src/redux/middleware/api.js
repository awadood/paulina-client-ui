import moment from "moment"

import { apiCallBegan, apiCallSuccess, apiCallFailed } from "../action-creators"
import Api from "../../utility/Api"

/*prettier-ignore */
const api = ({ dispatch }) => (next) => async (action) => {
/*prettier-ignore-end */

    if (!action.type) return

    // if action is not apiCallBegan, skip this middleware
    if (action.type !== apiCallBegan.type) return next(action)

    const { url, method, data, onStart, onSuccess, onError, lastFetch } = action.payload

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
                response = await Api.put(url)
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
        if (onSuccess) dispatch({ type: onSuccess, payload: response.data })
    } catch (error) {
        //For general purpose for each successful api call
        dispatch(apiCallFailed(error.message))

        //in case onError is given
        if (onError) dispatch({ type: onError, payload: error })
    }
}

export default api
