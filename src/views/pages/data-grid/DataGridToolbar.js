// ** React Imports
import Link from 'next/link'
import { t } from 'i18next'

// ** MUI Imports
import { Box, TextField, Button, IconButton } from '@mui/material'

// ** Source Imports
import Icon from 'src/@core/components/icon'

export const rowsPerPageOptions = [7, 10, 25, 50]

export const longTextSx = { display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }

const DataGridToolbar = ({ buttons, search, onSearchChange, clearSearch }) => {
    const renderButtons = () => {
        return buttons?.map((button, index) => {
            if (button.clickHandler) {
                return (
                    <Button
                        variant='contained'
                        startIcon={<Icon icon={button.icon} />}
                        onClick={button.clickHandler}
                        sx={{ me: 1 }}
                        key={index}
                    >
                        {button.label}
                    </Button>
                )
            } else {
                return (
                    <Button
                        variant='contained'
                        component={Link}
                        startIcon={<Icon icon={button.icon} />}
                        href={button.href}
                        sx={{ me: 1 }}
                        key={index}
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
                mt: 2,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: theme => theme.spacing(2, 5, 4, 5)
            }}
        >
            <Box sx={{ gap: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'start', justifyContent: 'start' }}>{renderButtons()}</Box>
            <TextField
                size='small'
                value={search}
                onChange={onSearchChange}
                placeholder={t('lb_search')}
                InputProps={{
                    startAdornment: (
                        <Box sx={{ mr: 2, display: 'flex' }}>
                            <Icon icon='tabler:search' fontSize={20} />
                        </Box>
                    ),
                    endAdornment: (
                        <IconButton size='small' title='Clear' aria-label='Clear' onClick={clearSearch}>
                            <Icon icon='tabler:x' color={search.length > 0 ? 'grey' : 'white'} fontSize={20} />
                        </IconButton>
                    )
                }}
                sx={{ width: { xs: 1, sm: 'auto' }, '& .MuiInputBase-root > svg': { mr: 2 } }}
            />
        </Box>
    )
}

export default DataGridToolbar
