import Api from "../utility/Api"

const serviceFetchProducts = async (dispatch) => {
    try {
        const response = await Api.get("/promotions")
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

const serviceFetchProductGroups = async (dispatch) => {
    try {
        const response = await Api.get("/promotions")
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

const serviceFetchStocks = async (dispatch) => {
    try {
        const response = await Api.get("/promotions")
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

const serviceFetchStockItems = async (dispatch) => {
    try {
        const response = await Api.get("/promotions")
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

export { serviceFetchProducts, serviceFetchProductGroups, serviceFetchStocks, serviceFetchStockItems }
