// ** MUI Imports
import { Box, Backdrop, CircularProgress } from '@mui/material'

export const LoadingSm = () => <CircularProgress color='inherit' size='1.5rem' sx={{ mr: 2 }} />

export const LoadingLg = () => <CircularProgress color='inherit' size='2.5rem' />

export const LoadingWithBackdrop = props => (
    <Backdrop sx={{ color: '#fff', zIndex: theme => theme.zIndex.drawer + 1 }} {...props}>
        <CircularProgress color='inherit' size='3.5rem' />
    </Backdrop>
)

export const FullPageSpinner = ({ sx }) => (
    <Box
        sx={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            justifyContent: 'center',
            ...sx
        }}
    >
        <img src='/images/logos/full-logo.svg' height={57} width='auto' />
        <CircularProgress disableShrink sx={{ mt: 6 }} />
    </Box>
)

export default LoadingSm
