// ** React Imports
import { useRouter } from 'next/router'
import { createContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

// ** Source Imports
import authConfig from 'src/configs/auth'
import httpClient from 'src/store/http-client'
import { isUserLoggedIn } from 'src/utility/Utils'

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
            if (isUserLoggedIn()) {
                setLoading(true)
                await httpClient
                    .get(authConfig.meEndpoint)
                    .then(async response => {
                        setLoading(false)
                        setUser({ ...response.data })
                    })
                    .catch(() => {
                        localStorage.removeItem('userData')
                        setUser(null)
                        setLoading(false)
                        if (authConfig.onTokenExpiration === 'logout' && !router.pathname.includes('login')) {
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
            .get(authConfig.csrfCookie)
            .then(() => {
                httpClient
                    .post(authConfig.loginEndpoint, params)
                    .then(() => {
                        httpClient
                            .get(authConfig.csrfCookie)
                            .then(() => {
                                httpClient
                                    .get(authConfig.meEndpoint)
                                    .then(async response => {
                                        const userData = { ...response.data }
                                        setUser(userData)
                                        //i should consider refreshing cookie on cookie expiry if
                                        //remember_me is checked. Or remove remeber me
                                        window.localStorage.setItem('userData', JSON.stringify(userData))

                                        const returnUrl = router.query.returnUrl
                                        const redirectURL = returnUrl && returnUrl !== '/' ? returnUrl : '/'
                                        router.replace(redirectURL)
                                    })
                                    .catch(error => {
                                        console.log(error)
                                        toast.error('Failed to retrieve user data')
                                    })
                            })
                            .catch(error => {
                                console.log(error)
                                toast.error('cookie not found')
                            })
                    })
                    .catch(error => {
                        if (error.code === 'ERR_NETWORK') toast.error('Server is unavailable')
                        if ([422].includes(error.response?.status)) toast.error(error.response.data.message)
                        console.log(error)
                        if (errorCallback) errorCallback(error)
                    })
            })
            .catch(error => {
                if (error.code === 'ERR_NETWORK') toast.error('Server is unavailable')
            })
    }

    const handleLogout = () => {
        httpClient.get(authConfig.csrfCookie).then(() => {
            httpClient.post(authConfig.logoutEndpoint).catch(error => console.log(error))
        })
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
