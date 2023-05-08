// ** React Imports
import { useRouter } from 'next/router'
import { Fragment, useEffect, useState } from 'react'
import { Trans } from 'react-i18next'
import { connect } from 'react-redux'

// ** MUI Imports
import { Avatar, Badge, Box, Divider, Menu, MenuItem, styled, Typography } from '@mui/material'

// ** Source Imports
import Icon from 'src/@core/components/icon'
import { useAuth } from 'src/hooks/useAuth'
import { loadProfile } from 'src/store/app/auth'
import { isUserLoggedIn } from 'src/utility/Utils'
import { ROUTE_FAQ, ROUTE_PRICING, ROUTE_USER_PROFILE, ROUTE_USER_GUIDE } from 'src/utility/routes'

// ** Styled Components
const BadgeContentSpan = styled('span')(({ theme }) => ({
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: theme.palette.success.main,
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`
}))

const MenuItemStyled = styled(MenuItem)(({ theme }) => ({
    '&:hover .MuiBox-root, &:hover .MuiBox-root svg': {
        color: theme.palette.primary.main
    }
}))

const UserDropdown = props => {
    // ** Props
    const { settings } = props
    const [userData, setUserData] = useState(null)

    // ** States
    const [anchorEl, setAnchorEl] = useState(null)

    // ** Hooks
    const router = useRouter()
    const { logout } = useAuth()

    // ** Vars
    const { direction } = settings

    useEffect(() => {
        if (isUserLoggedIn() !== null) {
            setUserData(JSON.parse(localStorage.getItem('userData')))
            props.loadProfile()
        }

        //call APIs immediately for faster retrieval of data
        // props.loadResources()
        // props.loadServices()
        // props.loadDiscounts()
        // props.loadPromotions()
        // props.loadEvents(moment().format("YYYY-MM-DD"))
        // props.loadSchedule(moment().format("YYYY-MM-DD"))
        // props.loadSchedules()
    }, [])

    const handleDropdownOpen = event => {
        setAnchorEl(event.currentTarget)
    }

    const handleDropdownClose = url => {
        if (url) {
            router.push(url)
        }
        setAnchorEl(null)
    }

    const styles = {
        px: 4,
        py: 1.75,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        color: 'text.primary',
        textDecoration: 'none',
        '& svg': {
            mr: 2.5,
            fontSize: '1.5rem',
            color: 'text.secondary'
        }
    }

    const handleLogout = () => {
        logout()
        handleDropdownClose()
    }

    return (
        <Fragment>
            <Badge
                overlap='circular'
                onClick={handleDropdownOpen}
                sx={{ ml: 2, cursor: 'pointer' }}
                badgeContent={<BadgeContentSpan />}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right'
                }}
            >
                <Avatar alt='John Doe' src='/images/avatars/avatar-blank.png' onClick={handleDropdownOpen} sx={{ width: 38, height: 38 }} />
            </Badge>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => handleDropdownClose()}
                sx={{ '& .MuiMenu-paper': { width: 230, mt: 4.75 } }}
                anchorOrigin={{ vertical: 'bottom', horizontal: direction === 'ltr' ? 'right' : 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: direction === 'ltr' ? 'right' : 'left' }}
            >
                <Box sx={{ py: 1.75, px: 6 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Badge
                            overlap='circular'
                            badgeContent={<BadgeContentSpan />}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right'
                            }}
                        >
                            <Avatar alt='John Doe' src='/images/avatars/1.png' sx={{ width: '2.5rem', height: '2.5rem' }} />
                        </Badge>
                        <Box sx={{ display: 'flex', ml: 2.5, alignItems: 'flex-start', flexDirection: 'column' }}>
                            <Typography sx={{ fontWeight: 500 }}>{(userData && userData.name) || '----'}</Typography>
                            <Typography variant='body2'>{(userData && userData.role_name) || '--'}</Typography>
                        </Box>
                    </Box>
                </Box>
                <Divider sx={{ my: theme => `${theme.spacing(2)} !important` }} />
                <MenuItemStyled sx={{ p: 0 }} onClick={() => handleDropdownClose(ROUTE_USER_PROFILE)}>
                    <Box sx={styles}>
                        <Icon icon='tabler:settings' />
                        <Trans i18nKey='lb_profile' />
                    </Box>
                </MenuItemStyled>
                <MenuItemStyled sx={{ p: 0 }} onClick={() => handleDropdownClose(ROUTE_USER_GUIDE)}>
                    <Box sx={styles}>
                        <Icon icon='fluent:style-guide-24-regular' />
                        <Trans i18nKey='lb_user_guide' />
                    </Box>
                </MenuItemStyled>
                <MenuItemStyled sx={{ p: 0 }} onClick={() => handleDropdownClose(ROUTE_FAQ)}>
                    <Box sx={styles}>
                        <Icon icon='mdi:tooltip-help-outline' />
                        <Trans i18nKey='lb_faq' />
                    </Box>
                </MenuItemStyled>
                <MenuItemStyled sx={{ p: 0 }} onClick={() => handleDropdownClose(ROUTE_PRICING)}>
                    <Box sx={styles}>
                        <Icon icon='tabler:currency-dollar' />
                        <Trans i18nKey='lb_pricing' />
                    </Box>
                </MenuItemStyled>
                <Divider sx={{ my: theme => `${theme.spacing(2)} !important` }} />
                <MenuItemStyled sx={{ p: 0 }} onClick={handleLogout}>
                    <Box sx={styles}>
                        <Icon icon='tabler:logout' />
                        <Trans i18nKey='lb_logout' />
                    </Box>
                </MenuItemStyled>
            </Menu>
        </Fragment>
    )
}

const mapStateToProps = state => ({
    // if anything needed ever. e.g. auth: state.auth
})

const mapDispatchToProps = dispatch => ({
    loadProfile: (successHandler, errorHandler) => dispatch(loadProfile(successHandler, errorHandler))
    // logout: (successHandler, errorHandler) => dispatch(logout(successHandler, errorHandler)),
    // loadServices: () => dispatch(loadServices()),
    // loadPromotions: () => dispatch(loadPromotions()),
    // loadDiscounts: () => dispatch(loadDiscounts()),
    // loadResources: () => dispatch(loadResources()),
    // loadEvents: (agendaDate) => dispatch(loadEvents(agendaDate)),
    // loadSchedule: (agendaDate) => dispatch(loadSchedule(agendaDate)),
    // loadSchedules: () => dispatch(loadSchedules())
})

export default connect(mapStateToProps, mapDispatchToProps)(UserDropdown)
