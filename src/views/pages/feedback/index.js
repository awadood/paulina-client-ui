// ** MUI Imports
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'

export const LoadingSm = () => <CircularProgress color='inherit' size='1.5rem' sx={{ mr: 2 }} />

export const LoadingLg = () => <CircularProgress color='inherit' size='2.5rem' />

export const LoadingWithBackdrop = props => (
    <Backdrop sx={{ color: '#fff', zIndex: theme => theme.zIndex.drawer + 1 }} {...props}>
        <CircularProgress color='inherit' size='3.5rem' />
    </Backdrop>
)

export default LoadingSm
