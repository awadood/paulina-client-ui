// ** React Imports
import { Fragment, useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import { Autocomplete, CircularProgress, TextField } from '@mui/material'

// ** Source Import
import { CUSTOMERS_SEARCH } from 'src/store/endpoints'
import httpClient from 'src/store/http-client'

const createCustomer = (customer_id, name, contact_number, conditions) => ({ customer_id, name, contact_number, conditions })

const extractContactNumber = value => value.replace('Add', '').replaceAll(' ', '').replaceAll('"', '')

const CreatableCustomer = props => {
    const { t } = useTranslation()
    const [value, setValue] = useState(null)
    const [inputValue, setInputValue] = useState('')
    const [open, setOpen] = useState(false)
    const [options, setOptions] = useState([])
    const [loading, setLoading] = useState(false)
    const [existingCustomers, setExistingCustomers] = useState()

    const onValueChanged = (event, newValue) => {
        setValue(newValue)
        if (newValue) props.handleCustomerSelected({ ...newValue, contact_number: extractContactNumber(newValue.contact_number) })
    }

    useEffect(() => {
        const added = []
        const customers = []
        props.events.forEach(e => {
            if (!added.includes(e.customer_id)) {
                customers.push(createCustomer(e.customer_id, e.customer_name, e.contact_number, e.conditions))
                added.push(e.customer_id)
            }
        })
        setExistingCustomers(customers)
        setOptions([...customers])
        if (props.customer?.customer_id > 0) setValue({ ...props.customer })
    }, [props.customer])

    const onInputValueChanged = (event, newInputValue) => {
        const contactNumber = extractContactNumber(newInputValue)

        if (contactNumber.trim() !== inputValue.trim() && newInputValue.length > 3) {
            setLoading(true)
            ;(async () => {
                await httpClient.get(CUSTOMERS_SEARCH, { params: { contact_number: contactNumber } }).then(
                    response => {
                        if (response.data.length > 0) {
                            const customers = []
                            response.data.forEach(customer => customers.push({ ...customer }))
                            setOptions(customers)
                        } else {
                            setOptions([createCustomer(0, '', `Add "${contactNumber}"`, '', 0)])
                        }
                    },
                    error => {
                        console.log(error)
                        setOptions([])
                    }
                )
                setLoading(false)
            })()
        } else {
            const options = existingCustomers.filter(customer => customer.contact_number.includes(contactNumber))
            setOptions(options)
        }
        setInputValue(newInputValue)
    }

    const isOptionEqualToValue = (option, value) => value === null || option.id === value.id || value.id === 0

    const getOptionLabel = customer => `${customer.contact_number}`

    return (
        <Autocomplete
            id='asynchronous-demo'
            fullWidth
            selectOnFocus
            clearOnBlur
            handleHomeEndKeys
            open={open}
            options={options}
            loading={loading}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            isOptionEqualToValue={isOptionEqualToValue}
            getOptionLabel={getOptionLabel}
            value={value}
            onChange={onValueChanged}
            inputValue={inputValue}
            onInputChange={onInputValueChanged}
            filterOptions={option => option}
            renderInput={params => (
                <TextField
                    {...params}
                    label={t('lb_r_type_mobile_number')}
                    InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                            <Fragment>
                                {loading ? <CircularProgress color='inherit' size={20} /> : null}
                                {params.InputProps.endAdornment}
                            </Fragment>
                        )
                    }}
                />
            )}
        />
    )
}

const mapStateToProps = state => ({
    events: state.agenda.events.data
})

const mapDispatchToProps = dispatch => ({})

export default connect(mapStateToProps, mapDispatchToProps)(CreatableCustomer)
