// ** React Imports
import { useRouter } from 'next/router'
import { Fragment, useState } from 'react'
import { useTranslation } from 'react-i18next'

// ** MUI Imports
import {
    Card,
    Grid,
    Button,
    Checkbox,
    TextField,
    CardHeader,
    Typography,
    InputLabel,
    IconButton,
    CardContent,
    FormControl,
    OutlinedInput,
    InputAdornment,
    FormControlLabel
} from '@mui/material'
import { styled } from '@mui/material/styles'

import { ROUTE_SYSTEM, ROUTE_SYSTEM_PROMOTIONS } from 'src/utility/routes'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import Breadcrumbs from 'src/views/pages/breadcrumbs'

// Styled component for the form
const Form = styled('form')(({ theme }) => ({
    maxWidth: 400,
    padding: theme.spacing(12),
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`
}))

const FormLayoutsAlignment = () => {
    // ** State
    const router = useRouter()
    const { t } = useTranslation()
    const [values, setValues] = useState({
        password: '',
        showPassword: false
    })

    // Handle Password
    const handleChange = prop => event => {
        setValues({ ...values, [prop]: event.target.value })
    }

    const handleClickShowPassword = () => {
        setValues({ ...values, showPassword: !values.showPassword })
    }

    return (
        <Fragment>
            <Breadcrumbs
                title={t(router.query.promotion > 0 ? 'lb_update_promotion' : 'lb_new_promotion')}
                links={[
                    { title: t('system'), href: ROUTE_SYSTEM },
                    { title: t('system_promotions'), href: ROUTE_SYSTEM_PROMOTIONS }
                ]}
            />
            <Card>
                <CardHeader title='Form Alignment' />
                <CardContent sx={{ minHeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Form onSubmit={e => e.preventDefault()}>
                        <Grid container spacing={5}>
                            <Grid item xs={12}>
                                <Typography variant='h5'>Sign In</Typography>
                            </Grid>
                            <Grid item xs={12}>
                                <TextField fullWidth label='Username' placeholder='carterLeonard' />
                            </Grid>
                            <Grid item xs={12}>
                                <FormControl fullWidth>
                                    <InputLabel htmlFor='form-layouts-alignment-password'>Password</InputLabel>
                                    <OutlinedInput
                                        label='Password'
                                        value={values.password}
                                        onChange={handleChange('password')}
                                        id='form-layouts-alignment-password'
                                        type={values.showPassword ? 'text' : 'password'}
                                        endAdornment={
                                            <InputAdornment position='end'>
                                                <IconButton
                                                    edge='end'
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={e => e.preventDefault()}
                                                    aria-label='toggle password visibility'
                                                >
                                                    <Icon icon={values.showPassword ? 'tabler:eye' : 'tabler:eye-off'} />
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                    />
                                </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                                <FormControlLabel
                                    label='Remember me'
                                    control={<Checkbox name='form-layouts-alignment-checkbox' />}
                                    sx={{ '& .MuiButtonBase-root': { pt: 0, pb: 0 } }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Button size='large' type='submit' variant='contained' sx={{ width: '100%' }}>
                                    Login
                                </Button>
                            </Grid>
                        </Grid>
                    </Form>
                </CardContent>
            </Card>
        </Fragment>
    )
}

export default FormLayoutsAlignment
