// ** React Imports
import axios from 'axios'
import { useRouter } from 'next/router'
import { createContext, useEffect, useState } from 'react'

// ** Source Imports
import authConfig from 'src/configs/auth'
import { LOGIN, LOGOUT } from 'src/store/endpoints'
import httpClient from 'src/store/http-client'

// ** Defaults
const defaultProvider = {
    user: null,
    loading: true,
    setUser: () => null,
    setLoading: () => Boolean,
    login: () => Promise.resolve(),
    logout: () => Promise.resolve(),
    register: () => Promise.resolve()
}
const AuthContext = createContext(defaultProvider)

const AuthProvider = ({ children }) => {
    // ** States
    const [user, setUser] = useState(defaultProvider.user)
    const [loading, setLoading] = useState(defaultProvider.loading)
    // console.log(user?.role)
    // ** Hooks
    const router = useRouter()
    useEffect(() => {
        const initAuth = async () => {
            const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)
            if (storedToken) {
                // console.log(JSON.parse(window.localStorage.getItem('userData')).role)
                setUser(JSON.parse(window.localStorage.getItem('userData')))
                setLoading(false)
                // setLoading(true)
                // await axios
                //     .get(authConfig.meEndpoint, {
                //         headers: {
                //             Authorization: storedToken
                //         }
                //     })
                //     .then(async response => {
                //         setLoading(false)
                //         setUser({ ...response.data.userData })
                //     })
                //     .catch(() => {
                //         localStorage.removeItem('userData')
                //         localStorage.removeItem('refreshToken')
                //         localStorage.removeItem('accessToken')
                //         setUser(null)
                //         setLoading(false)
                //         if (authConfig.onTokenExpiration === 'logout' && !router.pathname.includes('login')) {
                //             router.replace('/login')
                //         }
                //     })
            } else {
                setLoading(false)
            }
        }
        initAuth()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleLogin = (params, errorCallback) => {
        httpClient
            .post(LOGIN, params)
            .then(async response => {
                console.log(response)
                const userData = { ...response.data, role: 'admin', accessToken: 'accessToken' }
                // params.remember_me ? window.localStorage.setItem(authConfig.storageTokenKeyName, response.data.accessToken) : null
                window.localStorage.setItem(authConfig.storageTokenKeyName, userData.accessToken)
                setUser(userData)
                // params.remember_me ? window.localStorage.setItem('userData', JSON.stringify(userData)) : null
                window.localStorage.setItem('userData', JSON.stringify(userData))
                const returnUrl = router.query.returnUrl
                const redirectURL = returnUrl && returnUrl !== '/' ? returnUrl : '/'
                router.replace(redirectURL)
            })
            .catch(error => {
                console.log('error while login')
                console.log(error)
                if (errorCallback) errorCallback(error)
            })
    }

    const handleLogout = () => {
        httpClient.post(LOGOUT).catch(error => console.log(error))
        setUser(null)
        window.localStorage.removeItem('userData')
        window.localStorage.removeItem(authConfig.storageTokenKeyName)
        router.replace('/login')
    }

    const handleRegister = (params, errorCallback) => {
        axios
            .post(authConfig.registerEndpoint, params)
            .then(res => {
                if (res.data.error) {
                    if (errorCallback) errorCallback(res.data.error)
                } else {
                    handleLogin({ email: params.email, password: params.password })
                }
            })
            .catch(err => (errorCallback ? errorCallback(err) : null))
    }

    const values = {
        user,
        loading,
        setUser,
        setLoading,
        login: handleLogin,
        logout: handleLogout,
        register: handleRegister
    }

    return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>
}

export { AuthContext, AuthProvider }
