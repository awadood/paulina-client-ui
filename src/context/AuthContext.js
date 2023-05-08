// ** React Imports
import { useRouter } from 'next/router'
import { createContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

// ** Source Imports
import authConfig from 'src/configs/auth'
import httpClient from 'src/store/http-client'

// ** Defaults
const defaultProvider = {
    user: null,
    loading: true,
    setUser: () => null,
    setLoading: () => Boolean,
    login: () => Promise.resolve(),
    logout: () => Promise.resolve()
}
const AuthContext = createContext(defaultProvider)

const AuthProvider = ({ children }) => {
    // ** States
    const [user, setUser] = useState(defaultProvider.user)
    const [loading, setLoading] = useState(defaultProvider.loading)

    // ** Hooks
    const router = useRouter()
    useEffect(() => {
        const initAuth = async () => {
            const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)
            if (storedToken) {
                setLoading(true)
                await httpClient
                    .get(authConfig.meEndpoint, {
                        headers: {
                            // it is not in use as of now
                            Authorization: storedToken
                        }
                    })
                    .then(async response => {
                        setLoading(false)
                        // role and access token should not be added here. e.g setUser({ ...response.data.userData })
                        setUser({ ...response.data, role: 'admin', accessToken: 'accessToken' })
                    })
                    .catch(() => {
                        localStorage.removeItem('userData')
                        localStorage.removeItem('refreshToken')
                        localStorage.removeItem('accessToken')
                        setUser(null)
                        setLoading(false)
                        if (authConfig.onTokenExpiration === 'logout' && !router.pathname.includes('login')) {
                            console.log('i am going to login')
                            router.replace('/login')
                        }
                    })
            } else {
                setLoading(false)
            }
        }
        initAuth()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleLogin = (params, errorCallback) => {
        httpClient
            .post(authConfig.loginEndpoint, params)
            .then(async response => {
                console.log(response)
                // i should not add role and access token, it should already be there in userData
                const userData = { ...response.data, role: 'admin', accessToken: 'accessToken' }
                setUser(userData)
                // params.remember_me ? window.localStorage.setItem(authConfig.storageTokenKeyName, response.data.accessToken) : null
                window.localStorage.setItem(authConfig.storageTokenKeyName, userData.accessToken)
                window.localStorage.setItem('userData', JSON.stringify(userData))

                // default code
                // params.rememberMe ? window.localStorage.setItem(authConfig.storageTokenKeyName, response.data.accessToken) : null
                // setUser({ ...response.data.userData })
                // params.rememberMe ? window.localStorage.setItem('userData', JSON.stringify(response.data.userData)) : null
                const returnUrl = router.query.returnUrl
                const redirectURL = returnUrl && returnUrl !== '/' ? returnUrl : '/'
                router.replace(redirectURL)
            })
            .catch(error => {
                if (error.code === 'ERR_NETWORK') toast.error('Server is unavailable')
                if ([422].includes(error.response?.status)) toast.error(error.response.data.message)
                console.log(error)
                if (errorCallback) errorCallback(error)
            })
    }

    const handleLogout = () => {
        httpClient.post(authConfig.logoutEndpoint).catch(error => console.log(error))
        setUser(null)
        window.localStorage.removeItem('userData')
        window.localStorage.removeItem(authConfig.storageTokenKeyName)
        router.push('/login')
    }

    const values = {
        user,
        loading,
        setUser,
        setLoading,
        login: handleLogin,
        logout: handleLogout
    }

    return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>
}

export { AuthContext, AuthProvider }
