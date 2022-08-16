const resourceMap = [
    { id: 1, calling_name: "Amber" },
    { id: 2, calling_name: "Feroza" },
    { id: 3, calling_name: "Ghazna" },
    { id: 4, calling_name: "Hafsa" },
    { id: 5, calling_name: "Inaya" },
    { id: 6, calling_name: "Lubna" },
    { id: 7, calling_name: "Maira" },
    { id: 8, calling_name: "Nighat" },
    { id: 9, calling_name: "Rabia" }
]

export default resourceMap

export const findResourceName = (resourceId) => {
    const employee = resourceMap.find((resource) => resource.id === resourceId)
    return employee?.calling_name || ""
}
