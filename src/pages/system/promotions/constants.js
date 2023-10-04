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

export const getNewCondition = (type, id) => {
    const single = { type: '', operator: '', value: [], id }
    if (type === SINGLE) return single

    //return combined condition
    return { type: 'rule_condition_combine', aggregator: 'all', value: true, conditions: [single], id }
}

export const getNewAction = id => ({ discount_type: '', discount_value: '', id })

export const getNewRule = id => ({ conditions: [], actions: [], id })

export const isMultiOp = operator => [OPERATORS.isOneOf, OPERATORS.isNotOneOf].includes(operator)

export const filterItems = (items, itemIds) => {
    if (!items || items.length === 0 || !itemIds || itemIds.length === 0) return null

    const filtered = items.filter(item => itemIds.includes(item.id))
    return filtered.length === 0 ? null : filtered
}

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

export const toItemValue = (valueArray, items) => {
    const itemValue = []
    Object.values(valueArray).map(value => {
        let found = undefined
        if (typeof value === 'object' && 'groups' in value) {
            value.groups.map(v => (found = items.find(i => i.id === `all_in_${v}`)))
        } else {
            found = items.find(i => i.id === value)
        }

        if (found !== undefined) itemValue.push(found)
    })

    return itemValue
}

export const removeUnnecessaryData = rules => {
    if (!rules || rules.length === 0) return

    const removeId = conditionsOrActions => {
        conditionsOrActions.forEach(item => {
            delete item['id']

            if ('type' in item && item.type === 'rule_condition_combine') {
                removeId(item.conditions)
            }
        })
    }

    const newRules = JSON.parse(JSON.stringify(rules))
    newRules.forEach(rule => {
        delete rule['id']
        removeId(rule.conditions)
        removeId(rule.actions)

        rule.actions.forEach(action => {
            const key = 'services' in action ? 'services' : 'products'
            const servicesOrProducts = []
            const groups = []
            action[key].forEach(value => {
                'groupId' in value ? groups.push(value.groupId) : servicesOrProducts.push(value.id)
            })

            servicesOrProducts['groups'] = [...groups]
            action[key] = servicesOrProducts
        })
    })

    return newRules
}

// append randdom id to each rule, condition, action recursively
export const getRulesWithId = () => {
    const rules = [
        {
            conditions: [
                {
                    type: 'rule_condition_combine',
                    aggregator: 'all',
                    value: true,
                    conditions: [
                        { type: 'rule_condition_service', operator: 'belongs to', value: [1] },
                        { type: 'rule_condition_product', operator: 'belongs to', value: [2] },
                        {
                            type: 'rule_condition_combine',
                            aggregator: 'any',
                            value: true,
                            conditions: [{ type: 'rule_condition_customer', operator: 'does not belong to', value: [1] }]
                        }
                    ]
                }
            ],
            actions: [
                { discount_type: 'fixed', discount_value: 100, products: [1, 2, 3] },
                { discount_type: 'percentage', discount_value: 100, services: [1, 2, 3] }
            ]
        },
        {
            conditions: [
                {
                    type: 'rule_condition_combine',
                    value: true,
                    aggregator: 'all',
                    conditions: [{ type: 'rule_condition_service', operator: 'belongs to', value: [1] }]
                }
            ],
            actions: [{ discount_type: 'percentage', discount_value: 50, services: ['all'] }]
        },
        {
            conditions: [
                {
                    type: 'rule_condition_combine',
                    value: true,
                    aggregator: 'any',
                    conditions: [
                        { type: 'rule_condition_service', operator: 'belongs to', value: [1] },
                        { type: 'rule_condition_product', operator: 'belongs to', value: [1] },
                        { type: 'rule_condition_customer', operator: 'belongs to', value: [1] }
                    ]
                }
            ],
            actions: [{ discount_type: 'percentage', discount_value: 25, services: [{ groups: [1] }, 11, 21] }]
        }
    ]
    const appendId = elements => {
        elements.map(element => {
            element['id'] = newRandomId()
            if (element.type === 'rule_condition_combine') {
                appendId(element['conditions'])
            }
        })
    }

    rules.map(rule => {
        rule['id'] = newRandomId()
        appendId(rule['conditions'])
        appendId(rule.actions)
    })

    return rules
}
