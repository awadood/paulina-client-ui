export const STR_MAX_LENGTH = 150
export const STR_MIN_LENGTH = 3
export const TXT_MAX_LENGTH = 250

export const MESSAGES = {
    mixed: {
        default: "Invalid",
        required: "Required",
        oneOf: "Must be one of the following values: ${values}",
        notOneOf: "Must not be one of the following values: ${values}",
        notType: "Must be one of the given options",
        defined: "Must be defined"
    },
    string: {
        length: "Must be exactly ${length} characters",
        min: "Must be at least ${min} characters",
        max: "Must be at most ${max} characters",
        matches: 'Must match the following: "${regex}"',
        email: "Must be a valid email",
        url: "Must be a valid URL",
        uuid: "Must be a valid UUID",
        trim: "Must be a trimmed string",
        lowercase: "Must be a lower case string",
        uppercase: "Must be a upper case string"
    },
    number: {
        min: "Must be greater than or equal to ${min}",
        max: "Must be less than or equal to ${max}",
        lessThan: "Must be less than ${less}",
        moreThan: "Must be greater than ${more}",
        positive: "Must be a positive number",
        negative: "Must be a negative number",
        integer: "Must be an integer"
    },
    date: {
        min: "Must be later than ${min}",
        max: "Must be at earlier than ${max}"
    },
    boolean: {
        isValue: "Must be ${value}"
    },
    object: {
        noUnknown: "Field has unspecified keys: ${unknown}"
    },
    array: {
        min: "Must have at least ${min} items",
        max: "Must have less than or equal to ${max} items",
        length: "Must have ${length} items"
    }
}
