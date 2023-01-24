// ** React Imports
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useFormik } from 'formik'
import { useContext, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import * as yup from 'yup'

// ** MUI Components
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import InputLabel from '@mui/material/InputLabel'
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import useMediaQuery from '@mui/material/useMediaQuery'
import OutlinedInput from '@mui/material/OutlinedInput'
import { styled, useTheme } from '@mui/material/styles'
import FormHelperText from '@mui/material/FormHelperText'
import InputAdornment from '@mui/material/InputAdornment'
import MuiFormControlLabel from '@mui/material/FormControlLabel'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import useBgColor from 'src/@core/hooks/useBgColor'
import { useSettings } from 'src/@core/hooks/useSettings'
import BlankLayout from 'src/@core/layouts/BlankLayout'
import { useAuth } from 'src/hooks/useAuth'
import { MESSAGES } from 'src/utility/validation'
import { setUserData } from 'src/utility/Utils'
import { AbilityContext } from 'src/layouts/components/acl/Can'

yup.setLocale(MESSAGES)

// ** Styled Components
const LoginIllustration = styled('img')(({ theme }) => ({
    zIndex: 2,
    maxHeight: 680,
    marginTop: theme.spacing(12),
    marginBottom: theme.spacing(12),
    [theme.breakpoints.down(1540)]: {
        maxHeight: 550
    },
    [theme.breakpoints.down('lg')]: {
        maxHeight: 500
    }
}))

const RightWrapper = styled(Box)(({ theme }) => ({
    width: '100%',
    [theme.breakpoints.up('md')]: {
        maxWidth: 450
    },
    [theme.breakpoints.up('lg')]: {
        maxWidth: 600
    },
    [theme.breakpoints.up('xl')]: {
        maxWidth: 750
    }
}))

const LinkStyled = styled(Link)(({ theme }) => ({
    fontSize: '0.875rem',
    textDecoration: 'none',
    color: theme.palette.primary.main
}))

const FormControlLabel = styled(MuiFormControlLabel)(({ theme }) => ({
    '& .MuiFormControlLabel-label': {
        fontSize: '0.875rem',
        color: theme.palette.text.secondary
    }
}))

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false)

    // ** Hooks
    const auth = useAuth()
    const ability = useContext(AbilityContext)
    const theme = useTheme()
    const bgColors = useBgColor()
    const { settings } = useSettings()
    const hidden = useMediaQuery(theme.breakpoints.down('md'))
    const router = useRouter()
    const { t } = useTranslation()
    const { skin } = settings

    // ** Vars

    const handleLogin = ({ /*payload, */ response }) => {
        setUserData(response.data)

        ability?.update(response.data.ability)

        // router.replace(ROUTE_DASHBOARD)
        // router.replace('/')
        router.replace('/dashboards/analytics')
    }

    const formik = useFormik({
        initialValues: {
            username: '',
            password: '',
            remember_me: false
        },
        validateOnBlur: true,
        validateOnChange: false,
        validationSchema: yup.object().shape({
            username: yup.string().required().email(),
            password: yup.string().required().min(4),
            remember_me: yup.boolean().required()
        }),
        onSubmit: (values, { setErrors }) => {
            console.log(values)
            const handleValidationErrors = ({ /*payload,*/ error }) => {
                if (error && error.status === 422) setErrors(error.data.errors)
            }

            //make use of rememberMe here
            // props.login(values, handleLogin, handleValidationErrors)
            console.log('invoking auth context')
            auth.login({ ...values }, handleValidationErrors)
        }
    })

    const imageSource = skin === 'bordered' ? 'auth-v2-login-illustration-bordered' : 'auth-v2-login-illustration'

    return (
        <Box className='content-right' sx={{ backgroundColor: 'background.paper' }}>
            {!hidden ? (
                <Box
                    sx={{
                        flex: 1,
                        display: 'flex',
                        position: 'relative',
                        alignItems: 'center',
                        borderRadius: '20px',
                        justifyContent: 'center',
                        backgroundColor: 'customColors.bodyBg',
                        margin: theme => theme.spacing(8, 0, 8, 8)
                    }}
                >
                    <LoginIllustration alt='login-illustration' src={`/images/pages/${imageSource}-${theme.palette.mode}.png`} />
                </Box>
            ) : null}
            <RightWrapper>
                <Box
                    sx={{
                        p: [6, 12],
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <Box sx={{ width: '100%', maxWidth: 400 }}>
                        <img src='/images/logos/full-logo.svg' height={35} />
                        <Box sx={{ my: 6 }}>
                            <Typography sx={{ mb: 1.5, fontWeight: 500, fontSize: '1.625rem', lineHeight: 1.385 }}>
                                <Trans i18nKey={'lb_welcome'} />
                            </Typography>
                            <Typography sx={{ color: 'text.secondary' }}>
                                <Trans i18nKey={'lb_welcome_desc'} />
                            </Typography>
                        </Box>
                        <Alert icon={false} sx={{ py: 3, mb: 6, ...bgColors.primaryLight, '& .MuiAlert-message': { p: 0 } }}>
                            <Typography variant='body2' sx={{ mb: 2, color: 'primary.main' }}>
                                I will use this alert in future for alerts and announcements.
                            </Typography>
                        </Alert>
                        <form noValidate autoComplete='off' onSubmit={formik.handleSubmit}>
                            <FormControl fullWidth sx={{ mb: 4 }}>
                                <TextField
                                    autoFocus
                                    id='username'
                                    label={t('lb_email')}
                                    value={formik.values.username}
                                    placeholder={t('ph_email')}
                                    error={Boolean(formik.errors?.username)}
                                    {...formik.getFieldProps('username')}
                                />
                                {formik.errors && <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.username}</FormHelperText>}
                            </FormControl>
                            <FormControl fullWidth sx={{ mb: 1.5 }}>
                                <InputLabel htmlFor='password' error={Boolean(formik.errors?.password)}>
                                    <Trans i18nKey='lb_password' />
                                </InputLabel>
                                <OutlinedInput
                                    id='password'
                                    label={t('lb_password')}
                                    value={formik.values.password}
                                    error={Boolean(formik.errors?.password)}
                                    type={showPassword ? 'text' : 'password'}
                                    endAdornment={
                                        <InputAdornment position='end'>
                                            <IconButton
                                                edge='end'
                                                onMouseDown={e => e.preventDefault()}
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                <Icon icon={showPassword ? 'tabler:eye' : 'tabler:eye-off'} fontSize={20} />
                                            </IconButton>
                                        </InputAdornment>
                                    }
                                    {...formik.getFieldProps('password')}
                                />
                                {formik.errors && <FormHelperText sx={{ color: 'error.main' }}>{formik.errors.password}</FormHelperText>}
                            </FormControl>
                            <Box
                                sx={{
                                    mb: 1.75,
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <FormControlLabel
                                    id='remember_me'
                                    label={t('lb_remember_me')}
                                    control={
                                        <Checkbox
                                            checked={formik.values.remember_me}
                                            onChange={e => formik.setFieldValue('remember_me', e.target.checked)}
                                        />
                                    }
                                />
                                <LinkStyled href='/forgot-password'>{t('lb_forgot_password')}</LinkStyled>
                            </Box>
                            <Button fullWidth size='large' type='submit' variant='contained' sx={{ mb: 4 }} disabled={false}>
                                {/* {props.api.loading && <SmallSpinner />} */}
                                <Trans i18nKey='lb_sign_in' />
                            </Button>
                            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                                <Typography sx={{ color: 'text.secondary', mr: 2 }}>
                                    <Trans i18nKey='lb_new_on_platform' />
                                </Typography>
                                <Typography variant='body2'>
                                    <LinkStyled href='/register' sx={{ fontSize: '1rem' }}>
                                        <Trans i18nKey='lb_sign_up' />
                                    </LinkStyled>
                                </Typography>
                            </Box>
                        </form>
                    </Box>
                </Box>
            </RightWrapper>
        </Box>
    )
}
LoginPage.getLayout = page => <BlankLayout>{page}</BlankLayout>
LoginPage.guestGuard = true

export default LoginPage
