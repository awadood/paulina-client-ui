// ** React Imports
import { useRouter } from 'next/router'
import { useEffect } from 'react'

// ** Source Imports
import Spinner from 'src/@core/components/spinner'
import { useAuth } from 'src/hooks/useAuth'
import { ROUTE_DASHBOARD } from 'src/utility/routes'

/**
 *  Set Home URL based on User Roles
 */
export const getHomeRoute = role => {
    if (role === 'client') return '/acl'
    else return ROUTE_DASHBOARD
}

const Home = () => {
    // ** Hooks
    const auth = useAuth()
    const router = useRouter()
    useEffect(() => {
        if (auth.user && auth.user.role) {
            const homeRoute = getHomeRoute(auth.user.role)

            // Redirect user to Home URL
            router.replace(homeRoute)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return <Spinner sx={{ height: '100%' }} />
}

export default Home
