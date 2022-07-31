import { createSlice } from "@reduxjs/toolkit"

import { apiCallBegan } from "./api"
import { DOCUMENT_TYPES } from "./endpoints"

const documentTypeSlice = createSlice({
    name: "documentTypes",

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        documentTypesReceived: (documentTypes, action) => {
            documentTypes.data = action.payload.responseData
            documentTypes.lastFetch = Date.now()
        },

        documentTypeCreated: (documentTypes, action) => {
            documentTypes.data.splice(0, 0, action.payload.responseData)
        },

        documentTypeUpdated: (documentTypes, action) => {
            const index = documentTypes.data.findIndex((documentType) => {
                return documentType.id === action.payload.responseData.id
            })

            documentTypes.data[index] = { ...action.payload.responseData }
        },

        documentTypeDeleted: (documentTypes, action) => {
            const index = documentTypes.data.findIndex((documentType) => {
                return documentType.id === action.payload.requestPayload
            })

            documentTypes.data.splice(index, 1)
        }
    }
})

export default documentTypeSlice.reducer

export const { documentTypesReceived, documentTypeCreated, documentTypeFound, documentTypeUpdated, documentTypeDeleted } =
    documentTypeSlice.actions

//-- Action Creators

export const loadDocumentTypes = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: DOCUMENT_TYPES,
            onSuccess: { actions: [documentTypesReceived.type] },
            lastFetch: getState().documentTypes.lastFetch
        })
    )
}

export const createDocumentType = (documentType, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DOCUMENT_TYPES,
            method: "post",
            data: documentType,
            onSuccess: { actions: [documentTypeCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findDocumentType = (documentTypeId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DOCUMENT_TYPES + "/" + documentTypeId, //eslint-disable-line
            method: "get",
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateDocumentType = (documentType, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DOCUMENT_TYPES + "/" + documentType.id, //eslint-disable-line
            method: "put",
            data: documentType,
            onSuccess: { actions: [documentTypeUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteDocumentType = (documentTypeId, successHandler, errorHandler) => (dispatch /*, getState*/) => {
    dispatch(
        apiCallBegan({
            url: DOCUMENT_TYPES + "/" + documentTypeId, //eslint-disable-line
            method: "delete",
            data: documentTypeId,
            onSuccess: { actions: [documentTypeDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
