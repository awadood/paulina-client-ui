const PROMOTIONS_FETCHED = "promotionsFetched"

// **  Initial State
const initialState = {
    data: [],
    total: 1,
    params: {},
    allData: []
}

// -- ACTIONS

export const promotionsFetched = (params, data) => {
    console.log(params)
    return async (dispatch) => {
        dispatch({
            type: PROMOTIONS_FETCHED,
            allData: data,
            data: data.slice((params.page - 1) * params.perPage, params.page * params.perPage),
            totalPages: data.length,
            params
        })
    }
}

// -- Reducers

const promotionReducer = (state = initialState, action) => {
    switch (action.type) {
        case PROMOTIONS_FETCHED:
            return {
                ...state,
                allData: action.allData,
                data: action.data,
                total: action.totalPages,
                params: action.params
            }
        default:
            return { ...state }
    }
}
export default promotionReducer
