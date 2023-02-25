// ** React Imports
import { useTranslation } from 'react-i18next'
// ** MUI Importss
import { Box, styled, Typography } from '@mui/material'

// ** Source Imports
import FooterIllustrations from 'src/views/pages/misc/FooterIllustrations'

// ** Styled Components
const BoxWrapper = styled(Box)(({ theme }) => ({
    [theme.breakpoints.down('md')]: {
        width: '90vw'
    }
}))

const Img = styled('img')(({ theme }) => ({
    [theme.breakpoints.down('lg')]: {
        height: 450,
        marginTop: theme.spacing(10)
    },
    [theme.breakpoints.down('md')]: {
        height: 400
    },
    [theme.breakpoints.up('lg')]: {
        marginTop: theme.spacing(20)
    }
}))

const Holiday = () => {
    const { t } = useTranslation()
    return (
        <Box className='content-center'>
            <Box sx={{ p: 5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <BoxWrapper>
                    <Box sx={{ mb: 6, textAlign: 'center' }}>
                        <Typography variant='h4' sx={{ mb: 1.5 }}>
                            {t('It is a holiday!')}
                        </Typography>
                        <Typography sx={{ color: 'text.secondary' }}>
                            {t('This day is scheduled to be an off day. You can configure your working days by navigating to')}{' '}
                            <strong>{t('System Settings')}</strong>
                            {t(' and then')}
                            <strong>{t('Business Hours')}</strong>.
                        </Typography>
                    </Box>
                </BoxWrapper>
            </Box>
            <FooterIllustrations />
        </Box>
    )
}

export default Holiday
