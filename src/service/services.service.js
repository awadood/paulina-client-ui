import { store } from "../redux/storeConfig/store"
import { apiCallBegan, apiCallSuccess, apiCallFailed } from "../redux/paulinaActions"

import { servicesRequested, servicesReceived } from "../redux/services"

import { LIST_SERVICE_GROUPS, LIST_SERVICES } from "./endpoints"

const loadServices = () => {
    store.dispatch(apiCallBegan({ url: LIST_SERVICES, onStart: servicesRequested.type, onSuccess: servicesReceived.type }))
}

const loadServiceGroups = () => {
    store.dispatch(apiCallBegan({ url: LIST_SERVICE_GROUPS, onSuccess: servicesReceived.type }))
}

const serviceFetchServices = async (dispatch) => {
    // try {
    //     const response = await Api.get("/services")
    //     if (response.ok) {
    //         console.log(response.data)
    //         //dispatch(promotionsFetched(params, response.data))
    //         //return response.data
    //         //setLoader(false)
    //     } else {
    //         console.log(response)
    //     }
    // } catch (err) {
    //     console.error(err)
    // }
}

const serviceFetchServiceGroups = async (dispatch) => {
    // try {
    //     const response = await Api.get("/service/groups")
    //     if (response.ok) {
    //         console.log(response.data)
    //         //dispatch(promotionsFetched(params, response.data))
    //         //return response.data
    //         //setLoader(false)
    //     } else {
    //         console.log(response)
    //     }
    // } catch (err) {
    //     console.error(err)
    // }
}

export { loadServices, loadServiceGroups, serviceFetchServices, serviceFetchServiceGroups }
