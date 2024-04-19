import { CSRF_COOKIE, LOGIN, LOGOUT, AUTH_USER } from 'src/store/endpoints'

export default {
    meEndpoint: AUTH_USER,
    loginEndpoint: LOGIN,
    logoutEndpoint: LOGOUT,
    csrfCookie: CSRF_COOKIE,
    registerEndpoint: '/jwt/register',
    storageTokenKeyName: 'accessToken',
    onTokenExpiration: 'logout' // logout | refreshToken
}
