// ** Next Import
import Link from 'next/link'
import MuiLink from '@mui/material/Link'
import { Trans } from 'react-i18next'

// ** MUI Imports
import Box from '@mui/material/Box'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'

const StyledCompanyName = styled(Link)(({ theme }) => ({
    fontWeight: 500,
    textDecoration: 'none',
    color: `${theme.palette.primary.main} !important`
}))

const LinkStyled = styled(Link)(({ theme }) => ({
    textDecoration: 'none',
    color: `${theme.palette.text.secondary} !important`,
    '&:hover': {
        color: `${theme.palette.primary.main} !important`
    }
}))

const FooterContent = () => {
    // ** Var
    const hidden = useMediaQuery(theme => theme.breakpoints.down('md'))

    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography sx={{ mr: 2 }}>
                <Typography target='_blank' component={LinkStyled} href='https://paulina.care'>
                    <img src='/images/logos/paulina.svg' height={11} alt='Paulina' />
                </Typography>
                {` © `}
                <Trans i18nKey='lb_rights_reserved' />
            </Typography>
            {hidden ? null : (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', '& :not(:last-child)': { mr: 4 } }}>
                    <Typography target='_blank' component={LinkStyled} href='https://paulina.care/privacy-policy'>
                        <Trans i18nKey='lb_privacy_policy' />
                    </Typography>
                    <Typography target='_blank' component={LinkStyled} href='https://paulina.care/documentation'>
                        Help & Support
                    </Typography>
                </Box>
            )}
        </Box>
    )
}

export default FooterContent
