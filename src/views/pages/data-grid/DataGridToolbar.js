// ** React Imports
import Link from 'next/link'

// ** MUI Imports
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'

// ** Source Imports
import Icon from 'src/@core/components/icon'

const DataGridToolbar = ({ buttons, search, onSearchChange, clearSearch }) => {
    const renderButtons = () => {
        return buttons?.map((button, index) => {
            if (button.clickHandler) {
                return (
                    <Button variant='contained' startIcon={<Icon icon={button.icon} />} onClick={button.clickHandler} key={index}>
                        {button.label}
                    </Button>
                )
            } else {
                return (
                    <Button variant='contained' component={Link} startIcon={<Icon icon={button.icon} />} href={button.href} key={index}>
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
            <div className='demo-space-x'>{renderButtons()}</div>
            <TextField
                size='small'
                value={search}
                onChange={onSearchChange}
                placeholder='Search…'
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
