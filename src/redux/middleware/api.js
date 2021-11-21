import { apiCallBegan, apiCallSuccess, apiCallFailed } from "../action-creators"
import Api from "../../utility/Api"

const api =
    ({ dispatch }) =>
    (next) =>
    async (action) => {
        if (!action.type) return

        if (action.type !== apiCallBegan.type) return next(action)

        const { url, method, data, onStart, onSuccess, onError } = action.payload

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
