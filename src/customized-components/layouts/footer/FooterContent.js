// ** MUI Imports
import Box from '@mui/material/Box'
import MuiLink from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'

import { Trans } from 'react-i18next'

const FooterContent = () => {
    // ** Var
    const hidden = useMediaQuery(theme => theme.breakpoints.down('md'))

    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography sx={{ mr: 2 }}>
                <MuiLink target='_blank' href='https://paulina.care'>
                    <img src='/images/logos/paulina.svg' height={11} />
                </MuiLink>
                {` © `}
                <Trans i18nKey='lb_rights_reserved' />
            </Typography>
            {hidden ? null : (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', '& :not(:last-child)': { mr: 4 } }}>
                    <MuiLink target='_blank' href='https://paulina.care/privacy-policy'>
                        <Trans i18nKey='lb_privacy_policy' />
                    </MuiLink>
                    <MuiLink target='_blank' href='https://paulina.care/documentation'>
                        Help & Support
                    </MuiLink>
                </Box>
            )}
        </Box>
    )
}

export default FooterContent
