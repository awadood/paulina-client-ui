import axios from 'axios'

const httpClientConfig = {
    baseURL: process.env.API_BASE_URL,
    timeout: 30000,
    withCredentials: true
    // xsrfHeaderName: "X-XSRF-Token",
    /*transformResponse: [
        function (data) {
            // Do whatever you want to transform the data

            if (response.status === 422) {
                
            }
            return data
        }
    ],*/
    // headers: {
    //     'Content-Type': 'application/json',
    //     'X-Requested-With': 'XMLHttpRequest'
    // }
}

// define the api
const httpClient = axios.create(httpClientConfig)

export default httpClient
