// ** Router Import
import Router from "./router/Router"
import { useDispatch } from "react-redux"
import { useEffect, useContext } from "react"

import { userLoggedIn } from "./redux/auth"
import { AbilityContext } from "@src/utility/context/Can"
import { getUserData } from "./utility/Utils"

const App = (props) => {
    const dispatch = useDispatch()
    const ability = useContext(AbilityContext)

    useEffect(() => {
        const userData = getUserData()
        if (userData) {
            const permissions = []
            userData.user.permissions.map((permission) => {
                permissions.push({ action: permission[0] })
            })

            permissions.push({ action: "dashboard", resource: "dashboard" })
            ability.update(permissions)

            dispatch(userLoggedIn(userData))
        }
    }, [])
    return <Router />
}

export default App
