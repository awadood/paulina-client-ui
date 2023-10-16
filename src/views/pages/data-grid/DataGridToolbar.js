// ** React Imports
import Link from 'next/link'
import { t } from 'i18next'

// ** MUI Imports
import { Box, Button, IconButton } from '@mui/material'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import CustomTextField from 'src/@core/components/mui/text-field'

const DataGridToolbar = props => {
    const renderButtons = () => {
        return props.buttons?.map((button, index) => {
            if (button.clickHandler) {
                return (
                    <Button
                        variant='contained'
                        startIcon={<Icon icon={button.icon} />}
                        sx={{ me: 1 }}
                        key={index}
                        onClick={button.clickHandler}
                    >
                        {button.label}
                    </Button>
                )
            } else {
                return (
                    <Button
                        variant='contained'
                        startIcon={<Icon icon={button.icon} />}
                        sx={{ me: 1 }}
                        key={index}
                        component={Link}
                        href={button.href}
                    >
                        {button.label}
                    </Button>
                )
            }
        })
    }

    return (
        <Box
            sx={{
                gap: 2,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: theme => theme.spacing(4, 5, 4, 5)
            }}
        >
            <Box sx={{ gap: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'start', justifyContent: 'start' }}>{renderButtons()}</Box>

            {props.onChange && (
                <CustomTextField
                    value={props.value}
                    placeholder={t('lb_search')}
                    onChange={props.onChange}
                    InputProps={{
                        startAdornment: (
                            <Box sx={{ mr: 2, display: 'flex' }}>
                                <Icon fontSize='1.25rem' icon='tabler:search' />
                            </Box>
                        ),
                        endAdornment: (
                            <IconButton size='small' title='Clear' aria-label='Clear' onClick={props.clearSearch}>
                                <Icon fontSize='1.25rem' icon='tabler:x' />
                            </IconButton>
                        )
                    }}
                    sx={{
                        width: {
                            xs: 1,
                            sm: 'auto'
                        },
                        '& .MuiInputBase-root > svg': {
                            mr: 2
                        }
                    }}
                />
            )}
        </Box>
    )
}

export default DataGridToolbar
