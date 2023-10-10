export const COMBINED = 'combined'
export const SINGLE = 'single'
export const CONDITION_CUSTOMER = 'rule_condition_customer'
export const CONDITION_PRODUCT = 'rule_condition_product'
export const CONDITION_SERVICE = 'rule_condition_service'
export const PAYMENT_METHODS = {
    cash: { id: 'CASH', name: 'Cash', code: 'CASH' },
    creditCard: { id: 'CREDIT_CARD', name: 'Credit Card', code: 'CREDIT_CARD' },
    debitCard: { id: 'DEBIT_CARD', name: 'Debit Card', code: 'DEBIT_CARD' },
    transfer: { id: 'TRANSFER', name: 'Online Transfer', code: 'TRANSFER' }
}
export const OPERATORS = {
    is: 'is',
    isNot: 'is not',
    isOneOf: 'is one of',
    isNotOneOf: 'is not one of',
    belongsTo: 'belongs to',
    doesNotBelongTo: 'does not belong to'
}

let randomId = 1000
export const newRandomId = () => ++randomId

export const getNewCondition = type => {
    const single = { type: '', operator: '', value: null, id: newRandomId() }
    if (type === SINGLE) return single

    //return combined condition
    return { type: 'rule_condition_combine', aggregator: 'all', value: true, conditions: [single], id: newRandomId() }
}

export const getNewAction = () => ({ discount_type: '', discount_value: '', on: '', id: newRandomId() })

export const getNewRule = () => ({ conditions: [], actions: [], id: newRandomId() })

export const isMultiOp = operator => [OPERATORS.isOneOf, OPERATORS.isNotOneOf].includes(operator)

export const getOperators = ruleCondition => {
    const operators = {
        [CONDITION_CUSTOMER]: [OPERATORS.belongsTo, OPERATORS.doesNotBelongTo],
        [CONDITION_PRODUCT]: Object.values(OPERATORS),
        [CONDITION_SERVICE]: Object.values(OPERATORS)
    }
    return operators[ruleCondition]
}

export const getDataKey = condition => {
    const belongOps = [OPERATORS.belongsTo, OPERATORS.doesNotBelongTo]

    if (condition.type === CONDITION_CUSTOMER) return 'customerGroups'

    if (condition.type === CONDITION_PRODUCT) {
        return belongOps.includes(condition.operator) ? 'productGroups' : 'products'
    }

    if (condition.type === CONDITION_SERVICE) {
        return belongOps.includes(condition.operator) ? 'serviceGroups' : 'services'
    }
}

export const groupItems = items => {
    const sortedByGroupAndName = JSON.parse(JSON.stringify(items)).sort((item1, item2) => {
        if (item1.group_name === item2.group_name) {
            return item1.name < item2.name ? -1 : item1.name > item2.name ? 1 : 0
        } else {
            return item1.group_name < item2.group_name ? -1 : 1
        }
    })

    let groupId = null
    const groupedItems = [{ id: 'all', name: 'All', group: null }]
    sortedByGroupAndName.map(item => {
        if (groupId !== item.group_id) {
            groupId = item.group_id
            groupedItems.push({
                id: `all_in_${item.group_id}`,
                name: `All in ${item.group_name}`,
                group: item.group_name,
                groupId: item.group_id
            })
        }
        groupedItems.push({ id: item.id, name: item.name, group: item.group_name })
    })

    return groupedItems
}

export const transformDataForUI = (rules, data) => {
    const appendId = elements => {
        elements.map(element => {
            element['id'] = newRandomId()
            if (element.type === 'rule_condition_combine') {
                appendId(element['conditions'])
            }
        })
    }

    const transformCondition = conditions => {
        conditions.forEach(condition => {
            if (condition.type === 'rule_condition_combine') {
                transformCondition(condition.conditions)
            } else {
                const found = data[getDataKey(condition)].filter(item => condition.value.includes(item.id))
                condition.value = isMultiOp(condition.operator) ? found : found.length > 0 ? found[0] : null
            }
        })
    }

    const transformAction = action => {
        const value = []
        if ('group_ids' in action[action.on]) {
            action[action.on].group_ids.map(groupId => {
                const found = data[action.on].find(i => i.id === `all_in_${groupId}`)
                if (found) value.push(found)
            })
        }
        if ('ids' in action[action.on]) {
            action[action.on].ids.map(id => {
                const found = data[action.on].find(i => i.id === id)
                if (found) value.push(found)
            })
        }
        action[action.on] = value
    }

    // clone rules
    const transformedRules = JSON.parse(JSON.stringify(rules))

    // append Id to each element of all the rules recursively
    transformedRules.forEach(rule => {
        rule['id'] = newRandomId()
        appendId(rule['conditions'])
        appendId(rule.actions)
    })

    // transform conditions
    // transformedRules.forEach(rule => transformCondition(rule.conditions))

    // transform actions
    // transformedRules.forEach(rule => rule.actions.forEach(action => transformAction(action)))

    return transformedRules
}

export const transformDataForBE = (rules, data) => {
    if (!rules || rules.length === 0) return []

    const removeId = conditionsOrActions => {
        conditionsOrActions.forEach(item => {
            delete item['id']

            if ('type' in item && item.type === 'rule_condition_combine') {
                removeId(item.conditions)
            }
        })
    }

    const transformCondition = conditions => {
        conditions.forEach(condition => {
            if (condition.type === 'rule_condition_combine') {
                transformCondition(condition.conditions)
            } else {
                const newValue = []
                if (isMultiOp(condition.operator)) {
                    condition.value.forEach(v => newValue.push(v.id))
                } else {
                    newValue.push(condition.value.id)
                }
                condition.value = newValue
            }
        })
    }

    const transformAction = action => {
        if (!action.on) return

        const groupIds = []
        const ids = []
        action[action.on].forEach(value => ('groupId' in value ? groupIds.push(value.groupId) : ids.push(value.id)))

        action[action.on] = {}
        if (groupIds.length > 0) action[action.on]['group_ids'] = groupIds
        if (ids.length > 0) action[action.on]['ids'] = ids
    }

    // clone rules
    const transformedRules = JSON.parse(JSON.stringify(rules))

    // remove id from each element of all the rules recursively
    transformedRules.forEach(rule => {
        delete rule['id']
        removeId(rule.conditions)
        removeId(rule.actions)
    })

    //transform conditions
    transformedRules.forEach(rule => transformCondition(rule.conditions))

    //transform actions
    transformedRules.forEach(rule => rule.actions.forEach(action => transformAction(action)))

    return transformedRules
}
