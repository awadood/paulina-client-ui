// ** Redux Imports
import createDebounce from "redux-debounced"
import { configureStore } from "@reduxjs/toolkit"
import thunk from "redux-thunk"

// ** Source Imports
import ApiMiddleware from "./middleware/ApiMiddleware"
import rootReducer from "./rootReducer"

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware({
            serializableCheck: false
        })
            .concat(thunk)
            .concat(createDebounce())
            .concat(ApiMiddleware)
    }
})

export { store }
