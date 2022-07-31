import axios from "axios"

const httpClientConfig = {
    baseURL: process.env.REACT_APP_API_BASE_URL,
    timeout: 10000,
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

if (process.env.REACT_APP_BASIC_AUTH_USERNAME) {
    httpClientConfig.auth = {
        username: process.env.REACT_APP_BASIC_AUTH_USERNAME,
        password: process.env.REACT_APP_BASIC_AUTH_PASSWORD
    }
}

// define the api
const httpClient = axios.create(httpClientConfig)

export default httpClient
