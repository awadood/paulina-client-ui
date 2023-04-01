// ** Source Imports
import { ROUTE_DASHBOARD } from 'src/utility/routes'

/**
 *  Set Home URL based on User Roles
 */
const getHomeRoute = role => {
    if (role === 'client') return '/acl'
    else return ROUTE_DASHBOARD
}

export default getHomeRoute
