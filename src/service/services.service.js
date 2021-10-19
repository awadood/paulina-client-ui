import Api from "../utility/Api"
import { promotionsFetched } from "../redux/promotion"

const serviceFetchServices = async (dispatch) => {
    try {
        const response = await Api.get("/services")
        if (response.ok) {
            console.log(response.data)
            //dispatch(promotionsFetched(params, response.data))
            //return response.data

            //setLoader(false)
        } else {
            console.log(response)
        }
    } catch (err) {
        console.error(err)
    }
}

const serviceFetchServiceGroups = async (dispatch) => {
    try {
        const response = await Api.get("/service/groups")
        if (response.ok) {
            console.log(response.data)
            //dispatch(promotionsFetched(params, response.data))
            //return response.data

            //setLoader(false)
        } else {
            console.log(response)
        }
    } catch (err) {
        console.error(err)
    }
}

export { serviceFetchServices, serviceFetchServiceGroups }
