import { createSlice } from '@reduxjs/toolkit'

import { apiCallBegan } from 'src/store/app/api'
import { EXPENSES } from 'src/store/endpoints'

const questionnaireSlice = createSlice({
    name: 'questionnaires',

    initialState: {
        data: [],
        lastFetch: null
    },

    reducers: {
        questionnairesReceived: (questionnaires, action) => {
            questionnaires.data = action.payload.responseData
            questionnaires.lastFetch = Date.now()
        },

        questionnaireCreated: (questionnaires, action) => {
            questionnaires.data.splice(0, 0, action.payload.responseData)
        },

        questionnaireUpdated: (questionnaires, action) => {
            const index = questionnaires.data.findIndex(questionnaire => {
                return questionnaire.id === action.payload.responseData.id
            })

            questionnaires.data[index] = { ...action.payload.responseData }
        },

        questionnaireDeleted: (questionnaires, action) => {
            const index = questionnaires.data.findIndex(questionnaire => {
                return questionnaire.id === action.payload.requestPayload
            })

            questionnaires.data.splice(index, 1)
        }
    }
})

export default questionnaireSlice.reducer

export const { questionnairesReceived, questionnaireCreated, questionnaireFound, questionnaireUpdated, questionnaireDeleted } =
    questionnaireSlice.actions

//-- Action Creators

export const loadQuestionnaires = () => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EXPENSES,
            onSuccess: { actions: [questionnairesReceived.type] },
            lastFetch: getState().questionnaires.lastFetch
        })
    )
}

export const createQuestionnaire = (questionnaire, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: EXPENSES,
            method: 'post',
            data: questionnaire,
            onSuccess: { actions: [questionnaireCreated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const findQuestionnaire = (questionnaireId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${EXPENSES}/${questionnaireId}`,
            method: 'get',
            onSuccess: { callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const updateQuestionnaire = (questionnaire, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${EXPENSES}/${questionnaire.id}`,
            method: 'put',
            data: questionnaire,
            onSuccess: { actions: [questionnaireUpdated.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}

export const deleteQuestionnaire = (questionnaireId, successHandler, errorHandler) => (dispatch, getState) => {
    dispatch(
        apiCallBegan({
            url: `${EXPENSES}/${questionnaireId}`,
            method: 'delete',
            data: questionnaireId,
            onSuccess: { actions: [questionnaireDeleted.type], callback: successHandler },
            onError: { callback: errorHandler }
        })
    )
}
