import { CSRF_COOKIE, LOGIN, LOGOUT, USER_PROFILE } from 'src/store/endpoints'

export default {
    meEndpoint: USER_PROFILE,
    loginEndpoint: LOGIN,
    logoutEndpoint: LOGOUT,
    csrfCookie: CSRF_COOKIE,
    registerEndpoint: '/jwt/register',
    storageTokenKeyName: 'accessToken',
    onTokenExpiration: 'refreshToken' // logout | refreshToken
}
