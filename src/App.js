// ** Router Import
import Router from "./router/Router"
import { useEffect, useContext } from "react"

import { AbilityContext } from "@src/utility/context/Can"
import { getUserData } from "./utility/Utils"

const App = (props) => {
    const ability = useContext(AbilityContext)

    useEffect(() => {
        const userData = getUserData()
        if (userData) {
            const permissions = []
            // userData.user.permissions.map((permission) => {
            //     permissions.push({ action: permission[0] })
            // })

            permissions.push({ action: "dashboard", resource: "dashboard" })
            permissions.push({ action: "roster", resource: "roster" })
            permissions.push({ action: "sales", resource: "sales" })
            permissions.push({ action: "attendance", resource: "attendance" })
            permissions.push({ action: "expenses", resource: "expenses" })
            permissions.push({ action: "reports", resource: "reports" })
            permissions.push({ action: "calendar", resource: "calendar" })
            permissions.push({ action: "accounts", resource: "accounts" })
            permissions.push({ action: "employees", resource: "employees" })
            permissions.push({ action: "system", resource: "system" })
            ability.update(permissions)
        }
    }, [])
    return <Router />
}

export default App
