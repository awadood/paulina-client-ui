import Api from "../utility/Api"
import { promotionsFetched } from "../redux/promotions"

const serviceFetchDiscounts = async (dispatch) => {
    try {
        const response = await Api.get("/discounts")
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

export { serviceFetchDiscounts }
