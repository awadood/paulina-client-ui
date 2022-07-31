// ** React Import
import React, { Suspense, useContext, useEffect } from "react"

// ** Source Import
import { AbilityContext } from "@src/utility/context/Can"
import Router from "./router/Router"
import { getUserData } from "./utility/Utils"

const App = () => {
    const ability = useContext(AbilityContext)

    // TODO I should fetch the permissions or user profile from the server
    useEffect(() => {
        const userData = getUserData()
        if (userData) {
            const permissions = []
            userData.user.ability.map((permission) => permissions.push(permission))
            ability.update(permissions)
        }
    }, [])

    return (
        <Suspense fallback={null}>
            <Router />
        </Suspense>
    )
}

export default App
