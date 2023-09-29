export const COMBINED = 'combined'

export const SINGLE = 'single'

export const OPERATORS = {
    is: 'is',
    isNot: 'is not',
    isOneOf: 'is one of',
    isNotOneOf: 'is not one of',
    belongsTo: 'belongs to',
    doesNotBelongTo: 'does not belong to'
}

export const PAYMENT_METHODS = {
    cash: { id: 'CASH', name: 'Cash', code: 'CASH' },
    creditCard: { id: 'CREDIT_CARD', name: 'Credit Card', code: 'CREDIT_CARD' },
    debitCard: { id: 'DEBIT_CARD', name: 'Debit Card', code: 'DEBIT_CARD' },
    transfer: { id: 'TRANSFER', name: 'Online Transfer', code: 'TRANSFER' }
}

export const getNewCondition = (type, id) => {
    const single = { type: '', operator: '', value: [], id }
    if (type === SINGLE) return single

    //return combined condition
    return { type: 'rule_condition_combine', aggregator: 'all', value: true, conditions: [single], id }
}

export const getNewAction = id => ({ discount_type: '', discount_value: '', id })

export const getNewRule = id => ({ conditions: [], actions: [], id })

export const filterItems = (items, itemIds) => {
    if (!items || items.length === 0 || !itemIds || itemIds.length === 0) return null

    const filtered = items.filter(item => itemIds.includes(item.id))
    return filtered.length === 0 ? null : filtered
}

// append randdom id to each rule, condition, action recursively
export const getRulesWithId = randomId => {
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
                        { type: 'rule_condition_customer', operator: 'is one of', value: [72, 42] }
                    ]
                }
            ],
            actions: [{ discount_type: 'percentage', discount_value: 30, services: { groups: [1] } }]
        }
    ]
    const appendId = elements => {
        elements.map(element => {
            element['id'] = ++randomId
            if (element.type === 'rule_condition_combine') {
                appendId(element['conditions'])
            }
        })
    }

    rules.map(rule => {
        rule['id'] = ++randomId
        appendId(rule['conditions'])
        appendId(rule.actions)
    })

    return rules
}
