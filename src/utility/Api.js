import axios from "axios"

const httpClientConfig = {
    baseURL: import.meta.env.REACT_APP_API_BASE_URL,
    timeout: 30000,
    withCredentials: true,
    // xsrfHeaderName: "X-XSRF-Token",
    /*transformResponse: [
        function (data) {
            // Do whatever you want to transform the data

            if (response.status === 422) {
                
            }
            return data
        }
    ],*/
    headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest"
    }
}

if (import.meta.env.REACT_APP_BASIC_AUTH_USERNAME) {
    httpClientConfig.auth = {
        username: import.meta.env.REACT_APP_BASIC_AUTH_USERNAME,
        password: import.meta.env.REACT_APP_BASIC_AUTH_PASSWORD
    }
}

// define the api
const httpClient = axios.create(httpClientConfig)

export default httpClient
