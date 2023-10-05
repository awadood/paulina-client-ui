import axios from 'axios'

const httpClientConfig = {
    baseURL: process.env.API_BASE_URL,
    timeout: 30000,
    withCredentials: true
    // transformResponse: [
    //     function (data) {
    //         // Do whatever you want to transform the data
    //         console.log(data)
    //         // if (response.data.status === 404) {
    //         //     console.log('not found')
    //         // }
    //         return data
    //     }
    // ]
    // xsrfHeaderName: "X-XSRF-Token",
    // headers: {
    //     'Content-Type': 'application/json',
    //     'X-Requested-With': 'XMLHttpRequest'
    // }
}

// define the api
const httpClient = axios.create(httpClientConfig)

export default httpClient
